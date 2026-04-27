"use client"

import { motion } from "framer-motion"
import { CONFIG } from "@/lib/config"

const evaluationItems = [
  {
    label: "Histórico clínico completo",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12h6M9 16h6M17 21H7a2 2 0 01-2-2V5a2 2 0 012-2h5l5 5v11a2 2 0 01-2 2z"/>
        <path d="M14 3v5h5"/>
      </svg>
    ),
  },
  {
    label: "Exames laboratoriais",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18"/>
      </svg>
    ),
  },
  {
    label: "Sintomas gastrointestinais",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 12.5c0-4.14 3.36-7.5 7.5-7.5s7.5 3.36 7.5 7.5c0 2.76-1.49 5.17-3.7 6.48"/>
        <path d="M12 5v2M8.5 7.5l1.5 1.5M15.5 7.5L14 9M7 12H5M17 12h2"/>
        <circle cx="9" cy="16" r="2.5"/>
      </svg>
    ),
  },
  {
    label: "Comportamento alimentar",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a10 10 0 100 20A10 10 0 0012 2z"/>
        <path d="M12 6v6l4 2"/>
      </svg>
    ),
  },
  {
    label: "Rotina da família",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
      </svg>
    ),
  },
  {
    label: "Sensibilidades sensoriais",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6L12 2z"/>
      </svg>
    ),
  },
  {
    label: "Sono e comportamento",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
      </svg>
    ),
  },
  {
    label: "Necessidade de suplementação",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19.5 8.5L14 3l-9 9 5.5 5.5 9-9z"/>
        <path d="M14 3l3.5 3.5-9 9L5 12"/>
        <path d="M5 19l-2 2"/>
      </svg>
    ),
  },
]

export function Conexao() {
  return (
    <section className="relative overflow-hidden" style={{ background: '#565455', paddingTop: 'clamp(48px, 6vw, 120px)', paddingBottom: 'clamp(48px, 6vw, 120px)' }}>
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `repeating-linear-gradient(-45deg, transparent, transparent 40px, rgba(255,255,255,0.5) 40px, rgba(255,255,255,0.5) 41px)`,
        }}
      />
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(237,216,150,0.08) 0%, transparent 70%)' }} />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(148,110,61,0.1) 0%, transparent 70%)' }} />

      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-px" style={{ background: '#edd896' }} />
            <span className="text-[11px] font-bold tracking-[0.3em] uppercase" style={{ color: '#edd896', fontFamily: 'var(--font-sans)' }}>Como funciona</span>
            <div className="w-10 h-px" style={{ background: '#edd896' }} />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl uppercase leading-[0.92] mb-3" style={{ color: '#f4efec' }}>
            CONSULTA<br />
            <span style={{ color: '#edd896' }}>INDIVIDUALIZADA</span>
          </h2>
          <p className="text-sm max-w-xs mx-auto" style={{ color: 'rgba(244,239,236,0.5)', fontFamily: 'var(--font-sans)', lineHeight: 1.7 }}>
            Cada criança é única. Por isso, o plano também precisa ser.
          </p>
        </motion.div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">

          {/* Left: items grid */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-bold tracking-[0.28em] uppercase mb-5" style={{ color: '#edd896', fontFamily: 'var(--font-sans)' }}>
              O que avaliamos:
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {evaluationItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  className="flex items-center gap-3 py-3 px-3.5 rounded-xl transition-all duration-300"
                  style={{ background: 'rgba(244,239,236,0.06)', border: '1px solid rgba(237,216,150,0.1)' }}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.05 * i }}
                  whileHover={{ background: 'rgba(244,239,236,0.1)', borderColor: 'rgba(237,216,150,0.22)' }}
                >
                  {/* Icon container */}
                  <span
                    className="flex items-center justify-center flex-shrink-0 rounded-lg w-8 h-8"
                    style={{
                      background: 'rgba(237,216,150,0.12)',
                      color: '#edd896',
                    }}
                  >
                    {item.icon}
                  </span>
                  <span className="text-xs leading-snug" style={{ color: 'rgba(244,239,236,0.75)', fontFamily: 'var(--font-sans)' }}>{item.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: image + quote + CTA */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="flex flex-col gap-5"
          >
            {/* Image — hide on mobile */}
            <div className="hidden sm:block rounded-2xl overflow-hidden relative" style={{ aspectRatio: '16/10', boxShadow: '0 20px 50px rgba(0,0,0,0.3)' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={CONFIG.imgDecor2}
                alt="Consulta individualizada"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(86,84,85,0.5) 0%, transparent 60%)' }} />
            </div>

            {/* Quote card */}
            <div className="rounded-2xl p-5" style={{ background: 'rgba(237,216,150,0.08)', border: '1px solid rgba(237,216,150,0.14)' }}>
              <div className="flex gap-3 items-start">
                <span className="font-serif text-3xl leading-none" style={{ color: 'rgba(237,216,150,0.35)', marginTop: -4 }}>&ldquo;</span>
                <div>
                  <p className="font-serif text-base italic leading-relaxed mb-1.5" style={{ color: '#edd896' }}>
                    Atendimento além da planilha alimentar.
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: 'rgba(244,239,236,0.55)', fontFamily: 'var(--font-sans)' }}>
                    Cada consulta considera o contexto da família, as particularidades do paciente e metas realistas para sua realidade.
                  </p>
                </div>
              </div>
            </div>

            <a
              href={CONFIG.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden inline-flex w-full items-center justify-center px-8 py-4 font-bold text-sm tracking-widest uppercase rounded-full text-white transition-all duration-300"
              style={{ background: '#946e3d', boxShadow: '0 6px 24px rgba(148,110,61,0.35)', fontFamily: 'var(--font-sans)' }}
            >
              Agendar Minha Consulta
              <span className="absolute inset-0 bg-white translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300 ease-out opacity-10" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
