'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { images } from './site-shell'

const SEEN_KEY = 'dc-intro-seen'

export function IntroGate({ children }: { children: React.ReactNode }) {
  const [phase, setPhase] = useState<'run' | 'done'>('run')
  const [overlay, setOverlay] = useState(true)
  const root = useRef<HTMLDivElement>(null)
  const doneRef = useRef(false)

  const finish = useCallback(() => {
    if (doneRef.current) return
    doneRef.current = true
    try { sessionStorage.setItem(SEEN_KEY, '1') } catch { /* noop */ }
    document.documentElement.classList.remove('intro-lock')
    setPhase('done')
    setOverlay(false)
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [])

  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let seen = false
    try { seen = !!sessionStorage.getItem(SEEN_KEY) } catch { /* noop */ }
    if (reduce || seen) {
      doneRef.current = true
      setPhase('done')
      setOverlay(false)
      return
    }
    document.documentElement.classList.add('intro-lock')
  }, [])

  useEffect(() => {
    if (!overlay || doneRef.current || !root.current) return
    const el = root.current
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, onComplete: finish })
    tl.fromTo('.intro-glow', { opacity: 0, scale: 0.55 }, { opacity: 1, scale: 1, duration: 1.05 }, 0)
      .fromTo('.intro-mark', { opacity: 0, scale: 0.72, filter: 'blur(18px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.1 }, 0.05)
      .fromTo('.intro-ring circle', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.3, ease: 'power2.inOut' }, 0.1)
      .fromTo('.intro-name', { opacity: 0, letterSpacing: '0.95em' }, { opacity: 1, letterSpacing: '0.42em', duration: 0.95 }, 0.55)
      .fromTo('.intro-line', { scaleX: 0 }, { scaleX: 1, duration: 0.85, ease: 'power2.inOut' }, 0.9)
      .fromTo('.intro-sub', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.65 }, 1.1)
      .to('.intro-inner', { opacity: 0, scale: 1.05, duration: 0.5, ease: 'power2.in' }, 1.75)
      .call(() => setPhase('done'), undefined, 1.95)
      .to(el, { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, 1.95)
    return () => {
      tl.kill()
      document.documentElement.classList.remove('intro-lock')
    }
  }, [overlay, finish])

  return (
    <>
      {overlay && (
        <div className="intro-overlay" ref={root} aria-hidden="true">
          <div className="intro-inner">
            <div className="intro-mark-wrap">
              <span className="intro-glow" />
              <svg className="intro-ring" viewBox="0 0 120 120" aria-hidden="true">
                <circle cx="60" cy="60" r="55" pathLength="1" />
              </svg>
              <img className="intro-mark" src={images.mark} alt="" />
            </div>
            <p className="intro-name"><span>DIEZ</span><span>CANSECO</span></p>
            <span className="intro-line" />
            <p className="intro-sub">Barbería familiar · Lima, Perú</p>
          </div>
        </div>
      )}
      <div className={phase === 'done' ? 'intro-reveal' : undefined}>{children}</div>
    </>
  )
}
