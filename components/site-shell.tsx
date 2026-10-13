'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Clock3, MapPin, Menu, Scissors, X } from 'lucide-react'
import { motion } from 'motion/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useState } from 'react'

gsap.registerPlugin(ScrollTrigger)

export const images = {
  hero: '/images/hero.jpeg',
  client1: '/images/cliente1.jpeg',
  client2: '/images/cliente2.jpeg',
  client3: '/images/cliente3.jpeg',
  client4: '/images/cliente4.jpeg',
  logo: '/images/logo.jpeg',
  mark: '/images/marca.jpeg',
}

export function Header() {
  const [open, setOpen] = useState(false)
  return <header className="site-header"><Link href="/" className="brand" onClick={() => setOpen(false)}><img src={images.mark} alt="DIEZ CANSECO" /><span>DIEZ<br /><b>CANSECO</b></span></Link><nav className={open ? 'nav-open' : ''}><Link href="/">Inicio</Link><Link href="/galeria">Galería</Link><Link href="/reservas">Reservas</Link><a href="https://www.tiktok.com/@barberiahayadelatorre" target="_blank" rel="noreferrer">TikTok ↗</a></nav><Link href="/reservas" className="header-cta">Separar cita <ArrowUpRight /></Link><button className="menu-toggle" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></header>
}

export function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) { return <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: .7, ease: 'easeOut' }} className={className}>{children}</motion.div> }

export function ScrollEffects() { const root = useRef<HTMLDivElement>(null); useEffect(() => { const ctx = gsap.context(() => { gsap.utils.toArray<HTMLElement>('.parallax-image').forEach((el) => gsap.to(el, { yPercent: -10, ease: 'none', scrollTrigger: { trigger: el, scrub: true } })); }); const refresh = () => ScrollTrigger.refresh(); window.addEventListener('load', refresh); const t = window.setTimeout(refresh, 500); return () => { window.removeEventListener('load', refresh); window.clearTimeout(t); ctx.revert() } }, []); return <div ref={root} className="effects-root" aria-hidden="true" /> }

export function Footer() { return <footer><div><img src={images.mark} alt="" className="footer-mark" /><p>El detalle que te representa.</p></div><div className="footer-links"><Link href="/galeria">Galería</Link><Link href="/reservas">Separar cita</Link><a href="https://www.tiktok.com/@barberiahayadelatorre" target="_blank" rel="noreferrer">TikTok</a></div><p className="footer-copy">© 2026 DIEZ CANSECO · Lima, Perú</p></footer> }

export function ServiceCard({ number, title, detail }: { number: string; title: string; detail: string }) { return <div className="service-card"><span>{number}</span><Scissors /><div><h3>{title}</h3><p>{detail}</p></div><ArrowUpRight className="service-arrow" /></div> }

export function ContactInfo() { return <div className="contact-info"><div><MapPin /><p><b>Lima, Perú</b><br />Atendemos con previa cita</p></div><div><Clock3 /><p><b>Todos los días</b><br />10:00 AM — 11:00 PM</p></div></div> }

export function WhatsAppButton() { return <a className="whatsapp-float" href="https://wa.me/51924851151" target="_blank" rel="noreferrer" aria-label="Escribir por WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20.52 3.48A11.82 11.82 0 0 0 12.08 0C5.54 0 .22 5.32.22 11.86c0 2.09.55 4.13 1.59 5.93L.12 24l6.35-1.66a11.86 11.86 0 0 0 5.61 1.43h.01c6.54 0 11.86-5.32 11.86-11.86a11.8 11.8 0 0 0-3.43-8.43ZM12.09 21.8h-.01a9.85 9.85 0 0 1-5.02-1.37l-.36-.21-3.77.99 1.01-3.67-.23-.38a9.85 9.85 0 0 1-1.51-5.3C2.2 6.42 6.63 1.99 12.08 1.99a9.84 9.84 0 0 1 7.01 2.91A9.83 9.83 0 0 1 22 11.91c0 5.45-4.43 9.89-9.91 9.89Zm5.42-7.4c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.08 4.5.71.31 1.27.5 1.7.64.71.23 1.35.2 1.86.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" /></svg><span className="sr-only">WhatsApp</span></a> }
