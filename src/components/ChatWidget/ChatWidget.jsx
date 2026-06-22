"use client"

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, MessageCircle, Loader2 } from 'lucide-react';
import styles from './ChatWidget.module.css';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Bună! 👋 Sunt Ana, asistentul virtual al Clinicii Dentaal.\n\nTe pot ajuta să afli mai multe despre serviciile noastre dentare și să programezi o consultație.\n\nCe întrebări ai despre sănătatea dentară sau serviciile noastre?', timestamp: new Date().toISOString() }
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const messagesEndRef = useRef(null);

  // Generează session ID și inițializează sesiunea
  useEffect(() => {
    const newSessionId = `chat_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    setSessionId(newSessionId);

    fetch('/api/chat/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId: newSessionId, action: 'start' })
    }).catch(err => console.error('Error starting chat session:', err));
  }, []);

  // Scroll la ultimul mesaj
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput('');
    setLoading(true);

    // Extract email and phone from user message
    const emailMatch = userMsg.match(/[\w.-]+@[\w.-]+\.\w+/);
    const phoneMatch = userMsg.match(/(\+4|0)[0-9]{9,}/);

    if (emailMatch && !clientEmail) {
      setClientEmail(emailMatch[0]);
    }
    if (phoneMatch && !clientPhone) {
      setClientPhone(phoneMatch[0].replace(/^0/, '+40'));
    }

    const userMessage = { role: 'user', content: userMsg, timestamp: new Date().toISOString() };
    setMessages(prev => [...prev, userMessage]);

    if (sessionId) {
      fetch('/api/chat/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, role: 'user', content: userMsg })
      }).catch(err => console.error('Error saving message:', err));
    }

    const orderLookupPatterns = ['verificare comandă', 'statusul comenzii', 'unde e comanda', 'comanda mea', 'check order', 'order status'];
    const isOrderLookup = orderLookupPatterns.some(pattern =>
      userMsg.toLowerCase().includes(pattern.toLowerCase())
    );

    let response;

    if (isOrderLookup) {
      response = 'Pentru a verifica statusul comenzii tale, am nevoie de una dintre următoarele informații:\n\n📧 Adresa de email folosită la checkout\n sau\n📱 Numărul de telefon\n\nLe poți trimite aici și verific imediat!';
    } else if (clientEmail || clientPhone) {
      const emailMatch = userMsg.match(/[\w.-]+@[\w.-]+\.\w+/);
      const phoneMatch = userMsg.match(/(\+4|0)[0-9]{9,}/);
      const lookupEmail = emailMatch ? emailMatch[0] : (clientEmail || null);
      const lookupPhone = phoneMatch ? phoneMatch[0].replace(/^0/, '+40') : (clientPhone || null);

      if (lookupEmail || lookupPhone) {
        try {
          const params = new URLSearchParams();
          if (lookupEmail) params.append('email', lookupEmail);
          if (lookupPhone) params.append('phone', lookupPhone);

          const orderRes = await fetch(`/api/orders/lookup?${params.toString()}`);
          const orderData = await orderRes.json();

          if (orderData.success && orderData.orders?.length > 0) {
            const latestOrder = orderData.orders[0];
            response = `Am găsit comanda ta! 📦\n\n**Număr:** ${latestOrder.order_number || latestOrder.id}\n**Status:** ${latestOrder.status || 'În procesare'}\n**Data:** ${new Date(latestOrder.created_at).toLocaleDateString('ro-RO')}\n\nDacă ai întrebări despre această comandă, sunt aici să te ajut!`;
          } else {
            response = 'Nu am găsit nicio comandă cu aceste date. Verifică te rog email-ul și telefonul corecte, sau contactează-ne direct la support@happglass.ro';
          }
        } catch (err) {
          console.error('Order lookup error:', err);
          response = 'Nu am putut verifica comenzile. Te rog să ne contactezi direct la support@happglass.ro';
        }
      } else {
        response = await getLLMResponse(userMsg);
      }
    } else {
      response = await getLLMResponse(userMsg);
    }

    const assistantMessage = { role: 'assistant', content: response, timestamp: new Date().toISOString() };
    setMessages(prev => [...prev, assistantMessage]);
    setLoading(false);

    if (sessionId) {
      fetch('/api/chat/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, role: 'assistant', content: response })
      }).catch(err => console.error('Error saving assistant message:', err));

      if (process.env.NEXT_PUBLIC_ENABLE_CRM_SYNC === 'true') {
        syncWithCRM(sessionId, 'assistant', response).catch(err =>
          console.error('Error syncing with CRM:', err)
        );
      }
    }
  };

  const getLLMResponse = async (userMsg) => {
    try {
      const response = await fetch('/api/chat/llm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg,
          history: messages,
          clientEmail,
          clientPhone
        })
      });
      const data = await response.json();
      if (data.response) return data.response;
      console.error('LLM Error:', data.error);
      return 'Îmi pare rău, am întâmpinat o eroare. Te rog să încerci din nou!';
    } catch (err) {
      console.error('Error calling LLM:', err);
      return 'Nu am putut genera un răspuns. Te rog să încerci din nou!';
    }
  };

  const handleClose = async () => {
    setIsOpen(false);
    if (sessionId) {
      fetch('/api/chat/sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, action: 'end', clientEmail, clientPhone })
      }).catch(err => console.error('Error ending chat session:', err));
    }
  };

  const syncWithCRM = async (sessionId) => {
    try {
      await fetch('/api/crm/sync/chat-sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionIds: [sessionId] })
      });
      await fetch('/api/crm/sync/chat-messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionIds: [sessionId] })
      });
    } catch (error) {
      console.error('CRM sync failed:', error);
    }
  };

  return (
    <div className={styles.container}>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className={styles.panel}
          >
            {/* Header */}
            <div className={styles.header}>
              <div className={styles.headerInfo}>
                <p className={styles.headerTitle}>Andreea - Asistent</p>
                <p className={styles.headerSubtitle}>Online acum</p>
              </div>
              <button onClick={handleClose} className={styles.closeButton}>
                <X size={16} />
              </button>
            </div>

            {/* Messages */}
            <div className={styles.messagesArea}>
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`${styles.messageRow} ${msg.role === 'user' ? styles.messageRowUser : styles.messageRowAssistant}`}
                >
                  <div
                    className={`${styles.messageBubble} ${msg.role === 'user' ? styles.messageBubbleUser : styles.messageBubbleAssistant}`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className={styles.loadingRow}>
                  <div className={styles.loadingBubble}>
                    <span className={styles.dot} />
                    <span className={styles.dot} />
                    <span className={styles.dot} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className={styles.inputArea}>
              <input
                className={styles.input}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Scrie un mesaj..."
              />
              <button
                onClick={sendMessage}
                disabled={!input.trim() || loading}
                className={styles.sendButton}
              >
                {loading ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={styles.fab}
      >
        {isOpen ? <X size={20} /> : <MessageCircle size={20} />}
      </motion.button>
    </div>
  );
}