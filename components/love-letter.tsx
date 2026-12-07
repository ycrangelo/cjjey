'use client'

import Image from 'next/image'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'

const letter = `To My Baby ❤️

My sweetest baby,

If I could give you one thing in this world, it would be the ability to see yourself through my eyes, even just for a moment, so you could finally understand how precious, beautiful, and special you truly are to me.

You're more than just my girlfriend. You're my happiness, my comfort, my safe place, and my favorite person. You're the one I want to share every little moment with, whether it's the happiest or hardest days of my life. Even when everything feels heavy, just knowing that I have you makes everything a little easier.

I know I'm not perfect, and I know there will be times when I make mistakes or fall short of what you deserve. But I hope you never, ever doubt how much I love you. I promise to keep choosing you, understanding you, supporting you, and loving you, even on the days when things aren't easy. I don't promise to be perfect, but I promise to always try my best for us.

I want to be there for your smiles, your tears, your dreams, and even your silliest little moments. I want to celebrate every achievement, no matter how big or small, comfort you whenever you're tired, hold you when things get overwhelming, and remind you every single day that you don't have to face life alone. As long as I'm here, you'll always have someone who will listen, understand, and stand by your side.

Baby, thank you for coming into my life. Thank you for making my world brighter just by being in it. Thank you for being yourself and for giving me a kind of happiness I never knew I needed. I don't need a perfect love story because, with you, even the simplest moments become something beautiful. Having you in my life is already more than I could ever ask for.

And if I were given the chance to choose all over again, in every lifetime, in every universe, and in every possible version of this world, I would still choose you. I would still find my way to you, fall in love with you, and make you my favorite person all over again.

I love you more than words could ever explain, my baby. Not just today, but tomorrow, in all the days that follow, and for as long as life allows me to love you.

Today, tomorrow, and always. ♡

Forever yours,

Your loving boyfriend,
Cj POGI ❤️`;

const memories = [
  { src: '/cjey.jpg', alt: 'A couple walking hand in hand through a garden', caption: 'Somewhere in our little world' },
  { src: '/cjeyy.jpg', alt: 'A couple sharing a laugh at an outdoor cafe', caption: 'The kind of day I keep' },
  { src: '/cjeyyy.jpg', alt: 'Two hands held together in the sunlight', caption: 'Right where I belong' },
]

function HeartMark({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="none"><path d="M20.8 8.9c0 4.6-8.8 10.2-8.8 10.2S3.2 13.5 3.2 8.9a4.2 4.2 0 0 1 8.8-1.4 4.2 4.2 0 0 1 8.8 1.4Z" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

function FlowerMark({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true" fill="none">
      <path d="M24 24C12 20 15 9 21 12c2 1 3 5 3 12Zm0 0c-2-12 9-15 10-8 0 3-4 6-10 8Zm0 0c12-2 15 9 8 10-3 0-6-4-8-10Zm0 0c2 12-9 15-10 8 0-3 4-6 10-8Zm0 0c-12 2-15-9-8-10 3 0 6 4 8 10Z" fill="currentColor" opacity=".78" />
      <circle cx="24" cy="24" r="2.2" fill="currentColor" />
      <path d="M24 28c-1 6-4 10-8 13m8-9c2 2 4 3 7 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}

function PetalCurtain({ onComplete, reducedMotion }: { onComplete: () => void; reducedMotion: boolean | null }) {
  const petals = Array.from({ length: reducedMotion ? 1 : 84 }, (_, index) => ({
    left: `${(index * 37 + 7) % 100}%`,
    delay: reducedMotion ? 0 : (index % 17) * 0.025,
    duration: 1.8 + (index % 9) * 0.16,
    drift: ((index * 29) % 240) - 120,
    rotation: ((index * 47) % 460) - 230,
    scale: 0.55 + (index % 7) * 0.12,
    tone: index % 4,
  }))

  return (
    <motion.div
      className="petal-curtain"
      aria-hidden="true"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: reducedMotion ? 0 : 0.8 } }}
    >
      {petals.map((petal, index) => (
        <motion.span
          className={`petal petal-${petal.tone}`}
          key={index}
          style={{ left: petal.left, scale: petal.scale }}
          initial={{ y: '48vh', x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: ['48vh', `${-35 - (index % 25)}vh`],
            x: [0, petal.drift * 0.45, petal.drift],
            rotate: [0, petal.rotation * 0.45, petal.rotation],
            opacity: [0, 0.94, 0.82, 0],
          }}
          transition={{ duration: reducedMotion ? 0 : petal.duration, delay: petal.delay, ease: 'easeInOut' }}
        />
      ))}
      <motion.p className="transition-whisper" initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0] }} transition={{ duration: reducedMotion ? 0 : 2.3 }}>
        a little love, just for you
      </motion.p>
    </motion.div>
  )
}

function OpeningScene({ onOpen, reducedMotion, isOpening }: { onOpen: () => void; reducedMotion: boolean | null; isOpening: boolean }) {
  return (
    <motion.section className="opening-scene" exit={{ opacity: 0, transition: { duration: reducedMotion ? 0 : 0.7 } }} aria-label="A letter for you">
      <div className="corner-bloom corner-bloom-left" aria-hidden="true"><FlowerMark /></div>
      <div className="corner-bloom corner-bloom-right" aria-hidden="true"><FlowerMark /></div>
      <div className="opening-copy">
        <span className="eyebrow">A NOTE FROM MY HEART</span>
        <h1>A little something<br />for you<span className="rose-dot">.</span></h1>
        <p>For the one who makes everything feel a little more beautiful.</p>
      </div>
      <motion.button className="envelope-button" onClick={onOpen} disabled={isOpening} whileHover={reducedMotion ? undefined : { y: -5 }} whileTap={reducedMotion ? undefined : { scale: 0.98 }} aria-label="Open your letter">
        <span className={`envelope-scene${isOpening ? ' is-opening' : ''}`} aria-hidden="true">
          <span className="envelope-glow" />
          <span className="letter-peek"><span>for my love</span><HeartMark className="letter-heart" /></span>
          <span className="envelope-body"><span className="envelope-fold" /><span className="seal"><HeartMark /></span></span>
        </span>
        <span className="open-label">Open your letter <HeartMark className="button-heart" /></span>
      </motion.button>
      <p className="opening-footnote">TAKE A MOMENT · THIS IS JUST FOR YOU</p>
      <div className="floating-petals" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <span key={i} className={`ambient-petal ambient-${i % 4}`} style={{ left: `${(i * 19 + 4) % 97}%`, animationDelay: `${i * -1.7}s`, animationDuration: `${11 + (i % 5) * 2}s` }} />)}</div>
    </motion.section>
  )
}

function LetterContent() {
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="A letter for you, home">little love <HeartMark className="wordmark-heart" /></a>
        <a className="header-link" href="#memories">our moments <span aria-hidden="true">↗</span></a>
      </header>
      <main id="top">
        <section className="letter-section section-wrap" aria-labelledby="letter-heading">
          <motion.div className="letter-intro" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8 }}>
            <FlowerMark className="intro-flower" />
            <span className="eyebrow">A FEW WORDS, ALL MY HEART</span>
            <h2 id="letter-heading">To my favorite<br /><em>person</em> <HeartMark className="rose-dot title-heart" /></h2>
            <p className="intro-line">I wanted to give you something you could open whenever you need a little reminder.</p>
          </motion.div>
          <motion.article className="letter-paper" initial={{ opacity: 0, y: 28, rotate: 0.4 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.9, delay: 0.12 }}>
            <span className="paper-flower paper-flower-one" aria-hidden="true"><FlowerMark /></span>
            <span className="paper-flower paper-flower-two" aria-hidden="true"><FlowerMark /></span>
            <div className="paper-topline"><span>WITH ALL MY LOVE</span><HeartMark className="paper-heart" /></div>
            <p className="handwritten-letter">{letter}</p>
            <div className="letter-signoff"><span>always,</span><HeartMark className="signoff-heart" /></div>
          </motion.article>
          <a className="scroll-cue" href="#memories"><span>KEEP A LITTLE MOMENT</span><span aria-hidden="true">↓</span></a>
        </section>

        <section className="memories-section" id="memories" aria-labelledby="memories-heading">
          <div className="section-wrap memories-inner">
            <motion.div className="section-heading" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.7 }}>
              <span className="eyebrow">THE LITTLE THINGS ARE THE BIG THINGS</span>
              <h2 id="memories-heading">Little moments,<br /><em>big memories</em> <HeartMark className="rose-dot title-heart" /></h2>
              <p>A few little pieces of us I want to keep close.</p>
            </motion.div>
            <div className="memory-grid">
              {memories.map((memory, index) => (
                <motion.figure className={`polaroid polaroid-${index + 1}`} key={memory.src} initial={{ opacity: 0, y: 28, rotate: (index - 1) * 3 }} whileInView={{ opacity: 1, y: 0, rotate: (index - 1) * 2.2 }} whileHover={{ y: -8, rotate: 0, scale: 1.025 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.65, delay: index * 0.13 }}>
                  <div className="photo-frame"><Image src={memory.src} alt={memory.alt} fill sizes="(max-width: 700px) 78vw, 30vw" /></div>
                  <figcaption>{memory.caption}</figcaption>
                  <span className="photo-sparkle" aria-hidden="true"><FlowerMark /></span>
                </motion.figure>
              ))}
            </div>
            <p className="memory-note">three moments, out of a million favorites</p>
          </div>
        </section>

        <section className="closing-section" aria-labelledby="closing-heading">
          <div className="closing-petals" aria-hidden="true">{Array.from({ length: 8 }, (_, i) => <span key={i} className={`ambient-petal ambient-${i % 4}`} style={{ left: `${i * 13 + 3}%`, animationDelay: `${i * -2.4}s`, animationDuration: `${13 + (i % 3) * 2}s` }} />)}</div>
          <motion.div className="closing-content" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.9 }}>
            <FlowerMark className="closing-flower" />
            <span className="eyebrow">AND I WOULD, EVERY TIME</span>
            <h2 id="closing-heading">And if I had to choose<br />all over again, I&apos;d still<br /><em>choose you.</em></h2>
            <p className="closing-every-time">Every single time.</p>
            <div className="closing-rule"><span /><HeartMark /><span /></div>
            <p className="forever">Forever yours</p>
          </motion.div>
          <footer>made with love, just for you <HeartMark className="footer-heart" /></footer>
        </section>
      </main>
    </>
  )
}

export default function LoveLetter() {
  const [opened, setOpened] = useState(false)
  const [isOpening, setIsOpening] = useState(false)
  const [showPetals, setShowPetals] = useState(false)
  const reducedMotion = useReducedMotion()

  const openLetter = () => {
    if (opened || isOpening) return
    setIsOpening(true)
    window.setTimeout(() => {
      setOpened(true)
      setShowPetals(true)
      window.setTimeout(() => setShowPetals(false), reducedMotion ? 0 : 3650)
    }, reducedMotion ? 0 : 650)
  }

  return (
    <div className="love-page">
      <AnimatePresence>{!opened && <OpeningScene key="opening" onOpen={openLetter} reducedMotion={reducedMotion} isOpening={isOpening} />}</AnimatePresence>
      <AnimatePresence>{showPetals && <PetalCurtain key="petals" onComplete={() => setShowPetals(false)} reducedMotion={reducedMotion} />}</AnimatePresence>
      <AnimatePresence>{opened && <motion.div className="letter-experience" key="letter" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reducedMotion ? 0 : 1.2, delay: reducedMotion ? 0 : 0.45 }}><LetterContent /></motion.div>}</AnimatePresence>
    </div>
  )
}
