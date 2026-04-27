"use client"

import { motion } from "framer-motion"
import { CONFIG } from "@/lib/config"

const credenciais = [
  { label: "13 anos de experiência em nutrição clínica funcional", icon: "◆" },
  { label: "Mãe atípica — mãe do Frederico (TEA)", icon: "◆" },
  { label: "Pós-graduada em TEA, TDAH e Seletividade Alimentar", icon: "◆" },
  { label: "Formada na 1ª turma da 1ª pós do Brasil na área", icon: "◆" },
  { label: "Mentoria internacional — Portugal", icon: "◆" },
  { label: "Academia Nutrição e Autismo", icon: "◆" },
]

export function Sobre() {
  return (
    <section id="sobre" className="relative overflow-hidden" style={{ background: 'white', paddingTop: 'clamp(48px, 6vw, 120px)', paddingBottom: 'clamp(48px, 6vw, 120px)' }}>

      {/* Watermark */}
      <div className="absolute inset-0 flex items-center justify-end pointer-events-none overflow-hidden pr-4 lg:pr-8">
        <span className="font-serif font-bold select-none" style={{ fontSize: 'clamp(4.5rem,15vw,13rem)', color: 'rgba(148,110,61,0.04)', lineHeight: 1 }}>
          JOICE
        </span>
      </div>

      {/* Top border accent */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(148,110,61,0.2), transparent)' }} />

      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">

        {/* Section label */}
        <motion.div
          className="flex items-center gap-3 mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="w-10 h-px" style={{ background: '#946e3d' }} />
          <span className="text-[11px] font-bold tracking-[0.3em] uppercase" style={{ color: '#946e3d', fontFamily: 'var(--font-sans)' }}>
            Quem está por trás
          </span>
        </motion.div>

        {/* Mobile layout: stacked, elegant */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">

          {/* Photo column */}
          <motion.div
            className="w-full lg:w-auto flex-shrink-0"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Mobile: horizontal photo + name side by side */}
            <div className="flex items-end gap-5 lg:block">

              {/* Photo with refined frame */}
              <div className="relative flex-shrink-0">
                <div
                  className="relative overflow-hidden"
                  style={{
                    width: 'clamp(110px, 28vw, 200px)',
                    aspectRatio: '3/4',
                    borderRadius: '2px 20px 2px 20px',
                    boxShadow: '6px 10px 30px rgba(148,110,61,0.18), 0 2px 10px rgba(0,0,0,0.07)',
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={CONFIG.fotoPessoal}
                    alt={CONFIG.nome}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center', display: 'block' }}
                  />
                  {/* Subtle overlay gradient */}
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(148,110,61,0.15) 0%, transparent 50%)' }} />
                </div>

                {/* Gold corner accent — desktop only */}
                <div
                  className="hidden lg:block absolute -bottom-2 -right-2 w-12 h-12"
                  style={{
                    border: '2px solid rgba(148,110,61,0.25)',
                    borderRadius: '0 0 12px 0',
                    borderTop: 'none',
                    borderLeft: 'none',
                  }}
                />

                {/* Experience badge */}
                <motion.div
                  className="absolute -bottom-3 -right-3 rounded-xl px-3 py-2"
                  style={{
                    background: 'white',
                    boxShadow: '0 6px 20px rgba(148,110,61,0.18)',
                    border: '1px solid rgba(148,110,61,0.12)',
                  }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.45 }}
                >
                  <p className="text-xs font-bold leading-none mb-0.5" style={{ color: '#946e3d', fontFamily: 'var(--font-sans)' }}>13+</p>
                  <p className="text-[10px] leading-none whitespace-nowrap" style={{ color: '#565455', opacity: 0.55, fontFamily: 'var(--font-sans)' }}>anos</p>
                </motion.div>
              </div>

              {/* Mobile: name displayed beside photo */}
              <div className="lg:hidden pb-4">
                <h2 className="font-serif text-3xl uppercase leading-[0.95] mb-1" style={{ color: '#565455' }}>
                  {CONFIG.nome.split(' ')[0]}<br />
                  <span style={{ color: '#946e3d' }}>{CONFIG.nome.split(' ').slice(1).join(' ')}</span>
                </h2>
                <p className="text-[10px] font-bold tracking-widest uppercase" style={{ color: '#565455', opacity: 0.4, fontFamily: 'var(--font-sans)' }}>
                  {CONFIG.profissao}
                </p>
              </div>
            </div>

            {/* CRN below photo */}
            <div className="mt-5 hidden lg:block">
              <span className="text-[10px] font-medium tracking-widest uppercase" style={{ color: '#946e3d', opacity: 0.55, fontFamily: 'var(--font-sans)' }}>{CONFIG.crn}</span>
            </div>
          </motion.div>

          {/* Text column */}
          <motion.div
            className="flex-1"
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            {/* Name — desktop only */}
            <div className="hidden lg:block mb-6">
              <h2 className="font-serif text-5xl md:text-6xl uppercase leading-[0.95] mb-2" style={{ color: '#565455' }}>
                {CONFIG.nome.split(' ')[0]}<br />
                <span style={{ color: '#946e3d' }}>{CONFIG.nome.split(' ').slice(1).join(' ')}</span>
              </h2>
              <p className="text-xs font-bold tracking-widest uppercase" style={{ color: '#565455', opacity: 0.4, fontFamily: 'var(--font-sans)' }}>
                {CONFIG.profissao}
              </p>
            </div>

            {/* Bio */}
            <div className="space-y-3 mb-8">
              <p className="text-base leading-relaxed" style={{ color: '#565455', fontFamily: 'var(--font-sans)' }}>
                Sou nutricionista clínica funcional com 13 anos de experiência e especialização em crianças, adolescentes e adultos com TEA e TDAH. Mas mais do que especialista, sou mãe atípica — mãe do Frederico.
              </p>
              <p className="text-base leading-relaxed" style={{ color: '#565455', fontFamily: 'var(--font-sans)' }}>
                Foi ao viver na pele os desafios de uma família atípica que minha prática foi completamente transformada. Hoje, ofereço um atendimento que vai além da ciência: é acolhedor, humano e profundamente empático.
              </p>
            </div>

            {/* Credentials — refined list style */}
            <div className="mb-8">
              <p className="text-[10px] font-bold tracking-[0.28em] uppercase mb-4" style={{ color: '#946e3d', opacity: 0.7, fontFamily: 'var(--font-sans)' }}>
                Formação & Experiência
              </p>
              <div className="space-y-0">
                {credenciais.map((c, i) => (
                  <motion.div
                    key={i}
                    className="flex items-start gap-3 py-3"
                    style={{
                      borderBottom: i < credenciais.length - 1 ? '1px solid rgba(148,110,61,0.08)' : 'none',
                    }}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.05 * i }}
                  >
                    <span className="text-[8px] mt-[5px] flex-shrink-0" style={{ color: '#edd896' }}>◆</span>
                    <span className="text-sm leading-snug" style={{ color: '#565455', fontFamily: 'var(--font-sans)', opacity: 0.8 }}>{c.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Instagram link */}
            <a
              href={CONFIG.instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 text-sm font-semibold transition-all duration-200 hover:gap-4"
              style={{ color: '#946e3d', fontFamily: 'var(--font-sans)' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
              </svg>
              <span>{CONFIG.instagram}</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
