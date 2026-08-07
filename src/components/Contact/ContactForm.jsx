// src/components/Contact/ContactForm.jsx
'use client'

import React, { useState, useRef } from "react";
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import "../Prog-custom/prog-custom.css";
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

const ContactForm = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [selectedServices, setSelectedServices] = useState([]);
  const [error, setError] = useState("");

  const formRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault(); e.stopPropagation();
    setLoading(true); setError(""); setSuccess(false);
    const form = e.currentTarget;
    const formData = {
      name: form.elements.namedItem('name').value.trim(),
      phone: form.elements.namedItem('phone').value.trim(),
      email: form.elements.namedItem('email').value.trim(),
      service: selectedServices.length > 0 ? selectedServices.join(", ") : "Consultație generală",
      created_at: new Date().toISOString(),
    };

    try {
      const emailResponse = await fetch('/api/send-contact-emails', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(formData),
      });
      const emailResult = await emailResponse.json();
      if (!emailResult.success) throw new Error(emailResult.message || 'Eroare la trimiterea cererii');

      const smsResponse = await fetch('/api/send-contact-sms', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: formData.phone, name: formData.name }),
      });
      const smsResult = await smsResponse.json();
      if (!smsResult.success) console.warn('⚠️ SMS de follow-up nu a fost trimis:', smsResult.error);

      setSuccess(true); form.reset(); setSelectedServices([]);
      setTimeout(() => { formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }); }, 100);
    } catch (err) {
      console.error('❌ Error:', err);
      setError("Eroare la trimitere. Te rog încearcă din nou.");
    } finally { setLoading(false); }
  };

  return (
    <>
      <Navbar />

      {/* ── HERO ── */}
      <section className="section-hero-contact">
        <AnimatedH1 delay={0.1}>Contactează-ne</AnimatedH1>
        <AnimatedH3 delay={0.8}>
          <span className="h3-hero">Lasă-ne datele tale · Te sunăm noi în mai puțin de 2 ore</span>
        </AnimatedH3>
      </section>

      {/* ── LAYOUT DOUĂ COLOANE ── */}
      <div className="calendly-wrapper" ref={formRef}>

        {/* ── SIDEBAR STÂNGA ── */}
        <aside className="booking-sidebar">
          <div className="booking-sidebar-visual" aria-hidden="true">
            <Image
              src="/assets/salon2.webp"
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
              Completează formularul și echipa noastră te va contacta pentru a stabili
              împreună cea mai bună programare.
            </p>

            <div className="booking-sidebar-features">
              {[
                ["Te contactăm noi telefonic", "→"],
                ["Confirmare prin email & SMS", "→"],
                ["Fără nicio obligație", "→"],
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
            <h1>Mesajul tău a fost trimis!</h1>
            <div>
              <p>Te vom contacta în cel mai scurt timp pentru a stabili o programare.</p>
              <p>Verifică-ți emailul și telefonul pentru confirmare.</p>
            </div>
            <button onClick={() => setSuccess(false)} className="submit-btn">
              Trimite o nouă cerere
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

            <button
              type="submit"
              disabled={loading || selectedServices.length === 0}
              className="submit-btn"
            >
              {loading ? "Se trimite..." : "Trimite cererea →"}
            </button>
          </form>
        )}
      </div>

      <section className="hero-locations"></section>

      <Footer />
    </>
  );
};

export default ContactForm;
