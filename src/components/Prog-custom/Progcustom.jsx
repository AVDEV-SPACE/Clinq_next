// src/components/Prog-custom/Progcustom.jsx
'use client'

import React, { useState, useRef, useEffect, useMemo } from "react";
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import "./prog-custom.css";
import Navbar from "../Navbar";
import Footer from "../Footer";

const AnimatedH1 = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  return (
    <div ref={ref}>
      <h1 className="page-title">
        <motion.div
          className="h1 gradient-text"
          initial={{ top: "7rem" }}
          animate={isInView ? { top: 0 } : { top: "7rem" }}
          transition={{ duration: 1.5, ease: [0.83, 0, 0.17, 1], delay }}
        >
          {children}
        </motion.div>
        <div className="h1-revealer"></div>
      </h1>
    </div>
  );
};

const AnimatedH3 = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  return (
    <motion.h3
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1.2, ease: [0.83, 0, 0.17, 1], delay }}
    >
      {children}
    </motion.h3>
  );
};

const Progcustom = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [selectedServices, setSelectedServices] = useState([]);
  const [loadingTimes, setLoadingTimes] = useState(false);
  const [bookedTimes, setBookedTimes] = useState([]);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [error, setError] = useState("");

  const dateInputRef = useRef(null);
  const formRef = useRef(null);

  const todayStr = new Date().toISOString().split('T')[0];

  const SCHEDULE = {
    0: null,
    1: { start: "14:00", end: "19:00" },
    2: { start: "09:00", end: "13:00" },
    3: { start: "14:00", end: "19:00" },
    4: { start: "09:00", end: "21:00" },
    5: { start: "09:00", end: "13:00" },
    6: null,
  };

  useEffect(() => {
    if (!selectedDate) { setBookedTimes([]); setLoadingTimes(false); return; }
    setLoadingTimes(true);
    const fetchBookedTimes = async () => {
      try {
        const response = await fetch(`/api/get-booked-times?date=${selectedDate}`);
        const result = await response.json();
        if (result.data) {
          const times = (result.data || [])
            .map((record) => {
              const timeStr = (record.time || '').trim();
              const parts = timeStr.split(':');
              if (parts.length >= 2) return `${parts[0].padStart(2, '0')}:${parts[1].padStart(2, '0')}`;
              return timeStr;
            })
            .filter(Boolean)
            .filter((time, index, self) => self.indexOf(time) === index);
          setBookedTimes(times);
        } else {
          setBookedTimes([]);
        }
      } catch (err) {
        console.error('❌ Eroare fetch booked times:', err);
        setBookedTimes([]);
      } finally {
        setLoadingTimes(false);
      }
    };
    fetchBookedTimes();
  }, [selectedDate]);

  const availableTimeSlots = useMemo(() => {
    if (!selectedDate) return [];
    const day = new Date(selectedDate).getDay();
    const schedule = SCHEDULE[day];
    if (!schedule) return [];
    const slots = [];
    let [h, m] = schedule.start.split(":").map(Number);
    const [endH, endM] = schedule.end.split(":").map(Number);
    while (h < endH || (h === endH && m < endM)) {
      slots.push(`${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`);
      m += 30; if (m >= 60) { m = 0; h++; }
    }
    let filtered = slots.filter(slot => !bookedTimes.includes(slot));
    if (selectedDate === todayStr) {
      const now = new Date();
      const bufferTime = new Date(now.getTime() + 30 * 60 * 1000);
      filtered = filtered.filter(slot => {
        const [slotH, slotM] = slot.split(':').map(Number);
        const slotDate = new Date(); slotDate.setHours(slotH, slotM, 0, 0);
        return slotDate > bufferTime;
      });
    }
    return filtered;
  }, [selectedDate, bookedTimes, todayStr]);

  const handleDateWrapperClick = () => { dateInputRef.current?.showPicker?.(); };

  const handleSubmit = async (e) => {
    e.preventDefault(); e.stopPropagation();
    setLoading(true); setError(""); setSuccess(false);
    const form = e.currentTarget;
    const formattedTime = selectedTime;
    const formData = {
      name: form.elements.namedItem('name').value.trim(),
      phone: form.elements.namedItem('phone').value.trim(),
      email: form.elements.namedItem('email').value.trim(),
      service: selectedServices.length > 0 ? selectedServices.join(", ") : "Consultație generală",
      date: selectedDate,
      time: formattedTime,
      created_at: new Date().toISOString(),
    };
    try {
      const response = await fetch('/api/submit-booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);

      const emailResponse = await fetch('/api/send-booking-emails', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(formData),
      });
      const emailResult = await emailResponse.json();
      if (!emailResult.success) console.warn('⚠️ Emailurile nu au fost trimise:', emailResult.message);
      const smsResponse = await fetch('/api/send-sms-confirmation', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: formData.phone, name: formData.name, date: selectedDate, time: selectedTime, service: formData.service }),
      });
      const smsResult = await smsResponse.json();
      if (!smsResult.success) console.warn('⚠️ SMS nu a fost trimis:', smsResult.error);

      setSuccess(true); form.reset(); setSelectedServices([]);
      setSelectedDate(""); setSelectedTime("");
      setBookedTimes(prev => [...prev, selectedTime]);
      setTimeout(() => { formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }); }, 100);
    } catch (err) {
      console.error('❌ Error:', err);
      setError("Eroare la salvare. Te rog încearcă din nou.");
    } finally { setLoading(false); }
  };

  const getDayName = (dateString) => {
    const days = ['Duminică', 'Luni', 'Marți', 'Miercuri', 'Joi', 'Vineri', 'Sâmbătă'];
    return days[new Date(dateString).getDay()];
  };

  return (
    <>
      <Navbar />

      {/* ── HERO ── */}
      <section className="section-hero-contact">
        <AnimatedH1 delay={0.1}>Programează-te acum</AnimatedH1>
        <AnimatedH3 delay={0.8}>
          <span className="h3-hero">Programare online simplă · Răspuns în mai puțin de 2 ore</span>
        </AnimatedH3>
      </section>

      {/* ── LAYOUT DOUĂ COLOANE ── */}
      <div className="calendly-wrapper" ref={formRef}>

        {/* ── SIDEBAR STÂNGA ── */}
        <aside className="booking-sidebar">
          <div className="booking-sidebar-visual" aria-hidden="true">
            <Image
              src="/assets/happy-patient.webp"
              alt=""
              fill
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>

          <div className="booking-sidebar-content">
            <div>
              <h3 className="booking-sidebar-title">
                Zâmbetul tău<br />
                merită <em>îngrijire</em>
              </h3>
            </div>

            <p className="booking-sidebar-desc">
              Completează formularul si vom confirma în secunde programrea.
              Sigur, Eficient — 24/7 online.
            </p>

            <div className="booking-sidebar-features">
              {[
                ["Programare online simplă", "→"],
                ["Confirmare prin email & SMS", "→"],
                ["Anulare cu 24h în avans", "→"],
                ["Echipă de 8 specialiști", "→"],
              ].map(([text, icon]) => (
                <div className="booking-feature" key={text}>
                  <span>{text}</span>
                  <span className="booking-feature-icon">{icon}</span>
                </div>
              ))}
            </div>

            <div className="booking-schedule">
              <p className="booking-schedule-title">Program cabinet</p>
              {[
                ["Luni & Miercuri", "14:00 – 19:00"],
                ["Marți / Joi / Vineri", "09:00 – 13:00"],
                ["Sâmbătă & Duminică", "Închis"],
              ].map(([day, hours]) => (
                <div className="booking-schedule-row" key={day}>
                  <span>{day}</span>
                  <span>{hours}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* ── FORM DREAPTA ── */}
        {success ? (
          <div className="booking-success">
            <h1>Programarea ta a fost confirmată!</h1>
            <div>
            <p>Verifică-ți emailul pentru detalii complete.</p>
            <p>Te așteptăm la clinică!</p>              
            </div>
            <button onClick={() => setSuccess(false)} className="submit-btn">
              Programare nouă
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="custom-booking-form">
            {error && <div className="error-message">{error}</div>}

            {/* Date personale */}
            <div className="form-section-label">Date personale</div>
            <div className="form-fields">
              <input name="name" type="text" placeholder="Nume complet *" required />
              <input name="phone" type="tel" placeholder="07xxxxxxxx *" required pattern="07[0-9]{8}" />
              <input name="email" type="email" placeholder="email@exemplu.com *" required />
            </div>

            {/* Servicii */}
            <div className="form-section-label">Selectează serviciul</div>
            <div className="services-grid">
              {["Programare inițială", "Implant dentar", "Fațete E-max", "Ortodonție invizibilă", "Albire dentară", "Urgență dentară"].map((serviciu) => (
                <label key={serviciu} className="checkbox-label">
                  <input
                    type="checkbox" name="clinic-service" value={serviciu}
                    checked={selectedServices.includes(serviciu)}
                    onChange={(e) => {
                      if (e.target.checked) setSelectedServices(prev => [...prev, serviciu]);
                      else setSelectedServices(prev => prev.filter(s => s !== serviciu));
                    }}
                    className="custom-checkbox"
                  />
                  <span className="checkmark"></span>
                  {serviciu}
                </label>
              ))}
            </div>
            {selectedServices.length === 0 && (
              <p className="text-sm">* Selectează cel puțin un serviciu</p>
            )}

            {/* Dată */}
            <div className="form-section-label">Alege data</div>
            <div className="date-picker-wrapper" onClick={handleDateWrapperClick}>
              <input
                ref={dateInputRef} type="date" value={selectedDate}
                onChange={(e) => { setSelectedDate(e.target.value); setSelectedTime(""); }}
                required min={todayStr} className="date-input"
              />
            </div>

            {/* Oră */}
            <div className="form-section-label">Alege ora</div>
            <div className="time-picker-wrapper">
              {!selectedDate ? (
                <div className="no-slots">Selectează mai întâi o dată</div>
              ) : loadingTimes ? (
                <div className="no-slots">Se încarcă orele disponibile...</div>
              ) : availableTimeSlots.length === 0 ? (
                <div className="no-slots">
                  {selectedDate === todayStr
                    ? "Nu mai sunt sloturi disponibile azi."
                    : `Toate sloturile sunt ocupate în ${getDayName(selectedDate)}.`}
                </div>
              ) : (
                <div className="time-slots-grid">
                  {availableTimeSlots.map((slot) => (
                    <label key={slot} className={`time-slot ${selectedTime === slot ? 'selected' : 'available'}`}>
                      <input
                        type="radio" name="time" value={slot}
                        checked={selectedTime === slot}
                        onChange={(e) => setSelectedTime(e.target.value)}
                        required style={{ display: 'none' }}
                      />
                      <span>{slot}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={loading || selectedServices.length === 0 || !selectedDate || !selectedTime}
              className="submit-btn"
            >
              {loading ? "Se confirmă..." : "Confirmă programarea →"}
            </button>
          </form>
        )}
      </div>


      <section className="hero-locations"></section>

      <Footer />
    </>
  );
};

export default Progcustom;