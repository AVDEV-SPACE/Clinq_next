'use client'

import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';
import styles from './ChatWidget.module.css';
import {
  extractDateFromText, extractTimeFromText, detectService,
} from '@/lib/chatBooking';

const GREETING =
  'Bună! 👋 Sunt Ana, asistenta virtuală Dentaal.\n\nTe pot ajuta să afli mai multe despre tratamente sau să te programez direct aici, în chat.\n\nCu ce te pot ajuta?';

/* ── Iconițe SVG inline — evită o dependență nouă (lucide-react nu e instalat
   în acest proiect) și țin stilul restului codebase-ului, care folosește deja
   SVG-uri inline pentru iconițe (vezi About.tsx). ── */
const IconChat = (p) => (
  <svg viewBox="0 0 24 24" fill="none" width={p.size} height={p.size}>
    <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const IconClose = (p) => (
  <svg viewBox="0 0 24 24" fill="none" width={p.size} height={p.size}>
    <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);
const IconSend = (p) => (
  <svg viewBox="0 0 24 24" fill="none" width={p.size} height={p.size}>
    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const IconCalendar = (p) => (
  <svg viewBox="0 0 24 24" fill="none" width={p.size} height={p.size}>
    <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.8"/>
    <path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
  </svg>
);
const IconTooth = (p) => (
  <svg viewBox="0 0 24 24" fill="none" width={p.size} height={p.size}>
    <path d="M12 3c-2.5 0-3.5 1.3-5 1.3S4 3.3 3 4.5c-1.2 1.5-1 4 0 6.5.7 1.8.9 3 1 5.5.1 2 .6 4.5 2 4.5s1.3-3 1.7-4.7c.3-1.4.7-2.3 1.3-2.3s1 .9 1.3 2.3c.4 1.7.6 4.7 1.7 4.7s1.9-2.5 2-4.5c.1-2.5.3-3.7 1-5.5 1-2.5 1.2-5 0-6.5-1-1.2-2.9.2-4-1.3-.7-.5-1.4-.8-2-.8z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
  </svg>
);

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: GREETING, timestamp: new Date().toISOString() },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [bookingDone, setBookingDone] = useState(false);
  const [pendingSlots, setPendingSlots] = useState(null);

  const router = useRouter();
  const messagesEndRef = useRef(null);
  const isOpenRef = useRef(false);

  /* bookingState și transcriptul stau în ref-uri, nu în state: sunt citite în
     mijlocul unor fluxuri async (detectare zi → verificare sloturi → apel LLM)
     care se înlănțuie în același tick, unde o valoare din closure ar fi deja
     învechită. Nu sunt folosite direct la randare, deci nu au nevoie de re-render. */
  const bookingStateRef = useRef({});
  const messagesRef = useRef([{ role: 'assistant', content: GREETING, timestamp: new Date().toISOString() }]);
  const greetingSavedRef = useRef(false);
  // Salvările în DB sunt fire-and-forget; le serializăm ca mesajele să ajungă în ordine.
  const saveQueueRef = useRef(Promise.resolve());

  // Portalul are nevoie de document.body, deci doar după montarea pe client.
  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const id = `chat_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
    setSessionId(id);
    fetch('/api/chat/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId: id, action: 'start' }),
    }).catch(() => {});
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, pendingSlots]);

  // Tooltip apare după 4 secunde, dacă widgetul nu a fost deja deschis între timp.
  useEffect(() => {
    const timer = setTimeout(() => {
      if (isOpenRef.current) return;
      setShowTooltip(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const open = () => setIsOpen(true);
    window.addEventListener('openChat', open);
    return () => window.removeEventListener('openChat', open);
  }, []);

  useEffect(() => {
    isOpenRef.current = isOpen;
    if (isOpen) setShowTooltip(false);
  }, [isOpen]);

  const saveMessage = (sId, role, content) => {
    saveQueueRef.current = saveQueueRef.current
      .catch(() => {})
      .then(() => fetch('/api/chat/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId: sId, role, content }),
      }))
      .catch(() => {});
  };

  // Mesajul de întâmpinare e local; îl scriem în DB o singură dată, chiar înainte
  // de primul mesaj al pacientului, ca transcriptul să înceapă de la început.
  const saveGreetingOnce = (sId) => {
    if (greetingSavedRef.current) return;
    greetingSavedRef.current = true;
    saveMessage(sId, 'assistant', GREETING);
  };

  const addMessage = (role, content) => {
    const msg = { role, content, timestamp: new Date().toISOString() };
    messagesRef.current = [...messagesRef.current, msg];
    setMessages(messagesRef.current);
    return msg;
  };

  const addAssistantMessage = (content) => {
    addMessage('assistant', content);
    if (sessionId) saveMessage(sessionId, 'assistant', content);
  };

  const markBooked = () => {
    setBookingDone(true);
    if (sessionId) {
      fetch('/api/chat/sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, action: 'booked' }),
      }).catch(() => {});
    }
  };

  /** Trimite o tură către LLM și aplică starea de programare returnată de server. */
  const askLLM = async (message) => {
    setLoading(true);
    try {
      const res = await fetch('/api/chat/llm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          history: messagesRef.current.slice(-14),
          bookingState: bookingStateRef.current,
          sessionId,
        }),
      });
      const data = await res.json();
      setLoading(false);

      // Serverul e sursa de adevăr pentru datele colectate — le păstrăm de la o tură
      // la alta, altfel modelul rămâne singurul care „ține minte" și reia întrebările.
      if (data.bookingState) bookingStateRef.current = data.bookingState;

      addAssistantMessage(data.response || 'Îmi pare rău, poți reformula? 😊');
      if (data.bookingConfirmed) markBooked();
    } catch {
      setLoading(false);
      addAssistantMessage('Nu am putut genera un răspuns. Încearcă din nou sau sună-ne direct! 😊');
    }
  };

  /** Ora e stabilită (aleasă din butoane sau spusă direct în mesaj) → continuăm fluxul. */
  const confirmSlot = async (date, slot, announce) => {
    setPendingSlots(null);
    bookingStateRef.current = { ...bookingStateRef.current, meeting_date: date, meeting_time: slot };
    if (announce) addAssistantMessage(announce);
    await askLLM(`[USER_SELECTED_TIME:${slot} date:${date}]`);
  };

  const fetchAndShowSlots = async (date, preferredTime) => {
    try {
      const res = await fetch(`/api/available-slots?date=${date}`);
      const data = await res.json();

      if (data.success && data.slots?.length > 0) {
        const friendlyDate = data.formattedDate || date;

        // Pacientul a spus deja și ora („joi la 14:00") — dacă e liberă, o luăm ca atare
        // în loc să-l punem să apese încă un buton pentru ceva ce ne-a comunicat.
        if (preferredTime && data.slots.includes(preferredTime)) {
          await confirmSlot(date, preferredTime, `Perfect, am reținut **${friendlyDate}, ora ${preferredTime}**. ✅`);
          return;
        }

        bookingStateRef.current = { ...bookingStateRef.current, meeting_date: date };
        setPendingSlots({ date, slots: data.slots });
        addAssistantMessage(preferredTime
          ? `Ora ${preferredTime} nu mai e liberă pe ${friendlyDate}. Alege te rog altă oră 👇`
          : `Am verificat programul pentru **${friendlyDate}**. Alege o oră care îți convine 👇`);
      } else if (data.isClosed) {
        addAssistantMessage(data.message || 'În ziua aceea cabinetul este închis. Ce altă zi ți-ar conveni? 🗓️');
      } else if (data.isPast) {
        addAssistantMessage('Nu pot programa în trecut. Îmi spui o zi din viitor? 😊');
      } else {
        const suggestions = data.nextSuggestions?.length
          ? ' Îți sugerez: ' + data.nextSuggestions.map((s) => s.formatted).join(', ')
          : ' Alege altă zi!';
        addAssistantMessage(`${data.message || 'Ziua respectivă nu are ore disponibile.'}${data.nextSuggestions?.length ? suggestions : ''} 🗓️`);
      }
    } catch {
      addAssistantMessage('Nu am putut verifica disponibilitatea. Încearcă din nou! 😊');
    }
  };

  const handleSlotSelect = async (slot) => {
    if (!pendingSlots) return;
    const date = pendingSlots.date;
    addMessage('user', `Am ales ora ${slot}`);
    if (sessionId) saveMessage(sessionId, 'user', `Am ales ora ${slot}`);
    await confirmSlot(date, slot);
  };

  const sendMessage = async (overrideMsg) => {
    const userMsg = (overrideMsg ?? input).trim();
    if (!userMsg || loading) return;

    setInput('');
    setPendingSlots(null);

    if (sessionId) { saveGreetingOnce(sessionId); saveMessage(sessionId, 'user', userMsg); }
    addMessage('user', userMsg);

    /* Ziua menționată în mesaj se rezolvă local, ca să putem verifica disponibilitatea
       reală înainte de orice răspuns — dar doar dacă nu avem deja o oră stabilită,
       altfel un „mulțumesc" cu un număr în el ar redeschide alegerea zilei. */
    const detectedDate = extractDateFromText(userMsg);
    if (detectedDate && !bookingStateRef.current.meeting_time) {
      await fetchAndShowSlots(detectedDate, extractTimeFromText(userMsg));
      return;
    }

    await askLLM(userMsg);
  };

  const handleClose = () => {
    setIsAnimating(true);
    setTimeout(() => { setIsOpen(false); setIsAnimating(false); }, 200);
    if (sessionId) {
      fetch('/api/chat/sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, action: 'end' }),
      }).catch(() => {});
    }
  };

  const handleWidgetClick = () => {
    setShowTooltip(false);
    setIsOpen((v) => !v);
  };

  const handleTooltipClose = (e) => {
    e.stopPropagation();
    setShowTooltip(false);
  };

  const handleQuickService = (label, phrase) => {
    // Deducem serviciul din start, ca modelul să nu mai întrebe ce tratament dorește.
    const service = detectService(phrase);
    if (service) bookingStateRef.current = { ...bookingStateRef.current, service_desired: service };
    sendMessage(phrase);
  };

  const goToBookingPage = () => {
    handleClose();
    router.push('/Prog-custom');
  };

  /* Widget-ul e randat prin portal DIRECT în <body>, la fel ca implementarea de
     referință: în layout, conținutul paginii stă în containere cu propriul context
     de stivuire (secțiuni cu z-index: 1), iar navbar-ul are z-index: 10000. Orice
     z-index din widget rămas „captiv" într-un asemenea context ar putea desena sub
     navbar. Prin portal, comparăm z-index-ul direct cu al lui <body>. */
  if (!mounted) return null;

  return createPortal(
    <div className={styles.container}>
      {isOpen && (
        <div
          className={styles.panel}
          style={{
            opacity: isAnimating ? 0 : 1,
            transform: isAnimating ? 'translateY(20px) scale(0.95)' : 'translateY(0) scale(1)',
          }}
        >
          {/* Header */}
          <div className={styles.header}>
            <div className={styles.headerInfo}>
              <p className={styles.headerTitle}>Ana · Asistent Dentaal</p>
              <div className={styles.headerStatus}>
                <span className={styles.statusDot} />
                <span className={styles.headerSubtitle}>Online acum</span>
              </div>
            </div>
            <button onClick={handleClose} className={styles.closeButton} aria-label="Închide chat">
              <IconClose size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className={styles.messagesArea} onWheel={(e) => e.stopPropagation()}>
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`${styles.messageRow} ${msg.role === 'user' ? styles.messageRowUser : styles.messageRowAssistant}`}
              >
                <div className={`${styles.messageBubble} ${msg.role === 'user' ? styles.messageBubbleUser : styles.messageBubbleAssistant}`}>
                  {msg.content}
                </div>
              </div>
            ))}

            {pendingSlots && !bookingDone && (
              <div className={styles.slotsBlock}>
                <div className={styles.slotsLabel}>📅 Ore disponibile — alege una:</div>
                <div className={styles.slotsGrid}>
                  {pendingSlots.slots.map((slot) => (
                    <button key={slot} onClick={() => handleSlotSelect(slot)} className={styles.slotButton}>
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {loading && (
              <div className={styles.loadingRow}>
                <div className={styles.loadingBubble}>
                  <span className={styles.dot} />
                  <span className={styles.dot} />
                  <span className={styles.dot} />
                </div>
              </div>
            )}

            {bookingDone && (
              <div className={styles.successBanner}>
                <span>✅</span>
                <span>Programare confirmată! Verifică emailul și SMS-ul pentru detalii.</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          {!bookingDone && messages.length <= 2 && (
            <div className={styles.quickActions}>
              <div className={styles.quickRow}>
                {[
                  { label: 'Implant dentar', msg: 'Vreau o programare pentru implant dentar' },
                  { label: 'Fațete E-max', msg: 'Mă interesează fațetele E-max' },
                ].map(({ label, msg }) => (
                  <button key={label} onClick={() => handleQuickService(label, msg)} className={styles.quickButton}>
                    <IconTooth size={13} /><span>{label}</span>
                  </button>
                ))}
              </div>
              <div className={styles.quickRow}>
                <button onClick={() => handleQuickService('Albire dentară', 'Vreau informații despre albirea dentară')} className={styles.quickButton}>
                  <IconTooth size={13} /><span>Albire dentară</span>
                </button>
                <button onClick={goToBookingPage} className={styles.quickButtonPrimary}>
                  <IconCalendar size={13} /><span>Programare directă</span>
                </button>
              </div>
            </div>
          )}

          {/* Input */}
          <div className={styles.inputArea}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder={bookingDone ? 'Programare confirmată ✓' : pendingSlots ? 'Sau scrie direct o oră...' : 'Scrie un mesaj...'}
              disabled={bookingDone}
              className={styles.input}
            />
            <button
              onClick={() => sendMessage()}
              disabled={!input.trim() || loading || bookingDone}
              className={styles.sendButton}
              aria-label="Trimite mesaj"
            >
              {loading ? <span className={styles.spinner} /> : <IconSend size={17} />}
            </button>
          </div>
        </div>
      )}

      {/* Toggle + Tooltip */}
      <div className={styles.fabWrapper}>
        {showTooltip && (
          <div onClick={handleWidgetClick} className={styles.tooltip}>
            <button onClick={handleTooltipClose} aria-label="Închide" className={styles.tooltipClose}>
              <IconClose size={11} />
            </button>
            <div className={styles.tooltipContent}>
              <span className={styles.tooltipTitle}>Bună! 👋</span>
              <span className={styles.tooltipText}>Programează-te în câteva secunde, direct din chat</span>
            </div>
          </div>
        )}

        <button onClick={handleWidgetClick} className={styles.fab} aria-label={isOpen ? 'Închide chat' : 'Deschide chat'}>
          {isOpen ? <IconClose size={22} /> : <IconChat size={22} />}
        </button>
      </div>
    </div>,
    document.body
  );
}
