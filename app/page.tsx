'use client'

import { useState } from 'react'

export default function Home() {
  const [opened, setOpened] = useState(false)

  return (
    <main className="scene" aria-live="polite">
      <section className={`intro ${opened ? 'gone' : ''}`}>
        <button className="heart-button" onClick={() => setOpened(true)} aria-label="Abrir o coração">
          <svg className="heart-svg" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id="heart-gradient" x1="15%" y1="5%" x2="85%" y2="100%">
                <stop offset="0" stopColor="#ff7899" />
                <stop offset="0.58" stopColor="#f34f79" />
                <stop offset="1" stopColor="#d93662" />
              </linearGradient>
            </defs>
            <path d="M50 91 C45 86 9 64 9 34 C9 16 31 8 44 22 L50 29 L56 22 C69 8 91 16 91 34 C91 64 55 86 50 91 Z" />
          </svg>
          <span className="names"><strong>Elisa</strong><span>&amp;</span><strong>Natan</strong></span>
        </button>
        <p className="hint">Clique no coração</p>
      </section>

      <section className={`love-message ${opened ? 'visible' : ''}`} aria-hidden={!opened}>
        <div className="bear" role="img" aria-label="Ursinho segurando uma faixa escrita Te amo">
          <div className="ear left" /><div className="ear right" />
          <div className="head"><div className="eye left" /><div className="eye right" /><div className="muzzle"><div className="nose" /><div className="smile" /></div></div>
          <div className="body"><div className="belly" /></div>
          <div className="arm left" /><div className="arm right" />
          <div className="ribbon">Te amo</div>
        </div>
      </section>
    </main>
  )
}
