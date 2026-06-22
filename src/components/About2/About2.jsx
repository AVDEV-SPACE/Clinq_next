"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import './about2.css';


// ─────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────

const WHY_CHOOSE_US = [
  {
    icon: "👨‍👩‍👧‍👦",
    title: "Family-Friendly Care",
    desc: "O atmosferă prietenoasă pentru întreaga familie, cu tratamente adaptate fiecărei vârste.",
  },
  {
    icon: "🦷",
    title: "Expertiză Dentară",
    desc: "Peste 15 ani de experiență în stomatologie modernă și estetică dentară.",
  },
  {
    icon: "🏆",
    title: "Tehnologie Premium",
    desc: "Echipamente de ultimă generație pentru diagnostice precise și tratamente eficiente.",
  },
  {
    icon: "⭐",
    title: "Pacienți Mulțumiți",
    desc: "Peste 5.000 de pacienți tratați cu succes și o rată de satisfacție de 99%.",
  },
];

// ─────────────────────────────────────────────
// MAIN COMPONENT
// ─────────────────────────────────────────────

export default function About2() {
  return (
    <main className="bg-white min-h-screen">
      {/* ══════════════════════════════════════════
          HERO - Dentora + Family-Friendly Dental Care
      ══════════════════════════════════════════ */}
      <section className="relative px-5 md:px-[5%] py-12 md:py-16 bg-gradient-to-br from-[#f0faf7] via-white to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* LEFT */}
            <div>
              {/* Dentora Logo - mare */}
              <h1 className="text-5xl md:text-6xl font-bold text-[#0d1117] mb-2 tracking-tight">
                Dentora
              </h1>
              
              <h2 className="text-[clamp(32px,4vw,48px)] font-extrabold text-[#0d1117] leading-[1.08] mb-3">
                Family-Friendly
                <br />
                <span className="text-[#1a9b7b]">Dental Care</span>
              </h2>

              <p className="text-[16px] text-gray-500 leading-relaxed max-w-[480px] mb-6">
                Îngrijire dentară de calitate pentru întreaga familie, într-un mediu prietenos și relaxant.
              </p>

              {/* Stats */}
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
                  <span className="text-yellow-400 text-lg">⭐</span>
                  <span className="text-sm font-semibold text-gray-700">4.9 / 5</span>
                </div>
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
                  <span className="text-xl">👨‍👩‍👧‍👦</span>
                  <span className="text-sm font-semibold text-gray-700">5.000+ Pacienți</span>
                </div>
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
                  <span className="text-xl">🏆</span>
                  <span className="text-sm font-semibold text-gray-700">15+ Ani</span>
                </div>
              </div>

              <Link 
                href="/Prog-custom" 
                className="inline-flex items-center gap-2 rounded-full bg-[#1a9b7b] px-8 py-4 text-sm font-semibold text-white hover:bg-[#0f6e56] transition-colors shadow-lg shadow-[#1a9b7b]/25"
              >
                Book a Appointment
                <span aria-hidden>→</span>
              </Link>
            </div>

            {/* RIGHT - Image */}
            <div className="relative">
              <div className="relative h-[380px] md:h-[420px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#e8f7f3] to-[#d4f0e8] flex items-center justify-center shadow-xl">
                <div className="text-center">
                  <span className="text-9xl block mb-4 opacity-60">👨‍👩‍👧‍👦</span>
                  <p className="text-gray-400 font-medium text-sm">Family photo</p>
                </div>
                {/* Badge */}
                <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg">
                  <p className="text-sm font-bold text-[#0d1117]">Peste 5.000 de pacienți</p>
                  <p className="text-xs text-gray-500">mulțumiți</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          STATS + TEXT - 98% + 2k+
      ══════════════════════════════════════════ */}
      <section className="px-5 md:px-[5%] py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* LEFT - Stats Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#f8fafb] rounded-2xl p-8 text-center border border-gray-100">
                <p className="text-5xl font-extrabold text-[#1a9b7b]">98%</p>
                <p className="text-sm text-gray-500 mt-2">Rata de succes</p>
              </div>
              <div className="bg-[#f8fafb] rounded-2xl p-8 text-center border border-gray-100">
                <p className="text-5xl font-extrabold text-[#1a9b7b]">2k+</p>
                <p className="text-sm text-gray-500 mt-2">Pacienți fericiți</p>
              </div>
              <div className="bg-[#f8fafb] rounded-2xl p-8 text-center border border-gray-100 col-span-2">
                <p className="text-2xl font-extrabold text-[#0d1117] mb-2">Advanced Dental Care</p>
                <p className="text-sm text-gray-500">for a Healthier Smile</p>
              </div>
            </div>

            {/* RIGHT - Text */}
            <div>
              <p className="text-[15px] text-gray-500 leading-relaxed mb-4">
                We deliver personalized dental treatments with modern technology and gentle care ensuring healthy confident smiles for every patient.
              </p>
              <p className="text-[15px] text-gray-500 leading-relaxed">
                We deliver personalized dental treatments modern technology and gentle care ensuring healthy confident smiles for every patient.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          DR. DANIEL CARTER
      ══════════════════════════════════════════ */}
      <section className="px-5 md:px-[5%] py-16 md:py-20 bg-[#f8fafb]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* LEFT */}
            <div className="relative">
              <div className="relative h-[380px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#e8f7f3] to-[#d4f0e8] flex items-center justify-center shadow-xl">
                <div className="text-center">
                  <span className="text-9xl block mb-4 opacity-60">👨‍⚕️</span>
                  <p className="text-gray-400 font-medium text-sm">Dr. Daniel Carter</p>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div>
              <h2 className="text-4xl font-extrabold text-[#0d1117] mb-2">
                Dr. Daniel Carter
              </h2>
              <p className="text-[#1a9b7b] font-semibold text-xl mb-4">
                Your Smile Matters
              </p>
              <p className="text-gray-500 leading-relaxed">
                Cu peste 15 ani de experiență în stomatologie, Dr. Daniel Carter și echipa sa sunt dedicați să ofere cele mai bune tratamente dentare pentru întreaga familie.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          WHY CHOOSE PRECISION DENTAL?
      ══════════════════════════════════════════ */}
      <section className="px-5 md:px-[5%] py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[clamp(32px,4vw,44px)] font-extrabold text-center text-[#0d1117] mb-14">
            Why Choose{" "}
            <span className="text-[#1a9b7b]">Precision Dental</span>
            <span className="text-[#1a9b7b]">?</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_US.map((item, i) => (
              <div key={i} className="bg-[#f8fafb] rounded-2xl p-8 text-center border border-gray-100 hover:border-[#1a9b7b]/30 hover:shadow-xl transition-all">
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-bold text-[#0d1117] mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Butoane Book a Appointment */}
          <div className="flex flex-wrap justify-center gap-4 mt-12">
            <Link 
              href="/Prog-custom" 
              className="inline-flex items-center gap-2 rounded-full bg-[#1a9b7b] px-8 py-4 text-sm font-semibold text-white hover:bg-[#0f6e56] transition-colors shadow-lg shadow-[#1a9b7b]/25"
            >
              Book a Appointment
            </Link>
            <Link 
              href="/Prog-custom" 
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#1a9b7b] px-8 py-4 text-sm font-semibold text-[#1a9b7b] hover:bg-[#1a9b7b] hover:text-white transition-colors"
            >
              Book a Appointment
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          FOOTER - WELCOME TO HELP. POU WITH EASE
      ══════════════════════════════════════════ */}
      <section className="px-5 md:px-[5%] py-16 md:py-20 bg-[#0d1117]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-[clamp(28px,3.5vw,40px)] font-extrabold text-white mb-4 leading-[1.2]">
            WELCOME TO HELP. <br />
            <span className="text-[#1a9b7b]">POU WITH EASE</span>
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            hello dentora@gmail.com
          </p>

          <Link 
            href="/Prog-custom" 
            className="inline-flex items-center gap-2 rounded-full bg-[#1a9b7b] px-10 py-4 text-base font-semibold text-white hover:bg-[#0f6e56] transition-colors shadow-lg shadow-[#1a9b7b]/30"
          >
            Book a Appointment Now
            <span aria-hidden>→</span>
          </Link>

          <div className="mt-8">
            <p className="text-sm text-gray-500 mb-3">Follow Us</p>
            <div className="flex justify-center gap-6 text-3xl">
              <span className="hover:text-[#1a9b7b] cursor-pointer transition-colors">📱</span>
              <span className="hover:text-[#1a9b7b] cursor-pointer transition-colors">📸</span>
              <span className="hover:text-[#1a9b7b] cursor-pointer transition-colors">📘</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}