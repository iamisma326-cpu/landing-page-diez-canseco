import Link from 'next/link'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { Header, Footer, Reveal, ScrollEffects, ServiceCard, WhatsAppButton } from '@/components/site-shell'
import { IntroGate } from '@/components/intro-loader'

export default function Home() {
  return <IntroGate><ScrollEffects /><Header /><main>
    <section className="hero"><div className="hero-copy"><p className="eyebrow">BARBERÍA FAMILIAR · LIMA, PERÚ</p><h1>Tu estilo.<br /><em>Nuestro oficio.</em></h1><p className="hero-lead">SOMOS UNA BARBERÍA FAMILIAR DONDE LE DAMOS PRIORIDAD AL CLIENTE EN EL TRATO Y LA FORMA DEL CORTE.</p><div className="hero-actions"><Link className="button button-gold" href="/reservas">Separar una cita <ArrowUpRight /></Link><Link className="text-link" href="/galeria">Ver nuestro trabajo <ArrowDownRight /></Link></div></div><div className="hero-visual"><div className="hero-image-wrap"><img src="/images/hero.jpeg" alt="Barbero de DIEZ CANSECO realizando un corte" className="parallax-image" /></div></div><div className="hero-scroll">SCROLL <span>↓</span></div></section>
    <section className="statement section-pad"><Reveal><p className="eyebrow">LA EXPERIENCIA</p><h2>Donde cada corte<br /><span>tiene carácter.</span></h2></Reveal><Reveal className="statement-side"><p>Nos gusta hacer las cosas bien: escuchar, cuidar cada detalle y dejarte salir sintiéndote tú mismo, solo que mejor.</p><Link href="/reservas" className="circle-link">Conócenos <ArrowUpRight /></Link></Reveal></section>
    <section className="services section-pad"><div className="section-heading"><Reveal><p className="eyebrow">SERVICIOS</p><h2>El ritual<br /><i>completo.</i></h2></Reveal><p className="heading-note">Cortes precisos, barba impecable<br />y una atención de primera.</p></div><div className="service-list"><ServiceCard number="01" title="Corte clásico" detail="Tijera, máquina y acabado con estilo." /><ServiceCard number="02" title="Fade & diseño" detail="Degradados limpios, líneas con actitud." /><ServiceCard number="03" title="Barba & perfilado" detail="Toalla caliente y precisión artesanal." /></div></section>
    <section className="feature-image"><img src="/images/cliente3.jpeg" alt="Corte con diseño realizado en la barbería" className="parallax-image" /><div className="feature-caption"><span>01 — PRECISIÓN</span><h2>Hecho<br /><i>a tu medida.</i></h2></div></section>
    <section className="cta-band"><div><p className="eyebrow">¿LISTO PARA EL CAMBIO?</p><h2>Tu próxima versión<br /><i>empieza aquí.</i></h2></div><Link href="/reservas" className="button button-gold">Reservar ahora <ArrowUpRight /></Link></section>
  </main><Footer /><WhatsAppButton /></IntroGate>
}
