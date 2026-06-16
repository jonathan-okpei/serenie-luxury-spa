import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import background from "@/assets/background.jpg.asset.json";
import sanctuary from "@/assets/sanctuary.jpg.asset.json";
import spa1 from "@/assets/spa1.jpg.asset.json";
import spa2 from "@/assets/spa2.jpg.asset.json";
import spa3 from "@/assets/spa3.jpg.asset.json";
import spa4 from "@/assets/spa4.jpg.asset.json";
import spa5 from "@/assets/spa5.jpg.asset.json";
import spa6 from "@/assets/spa6.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Serenié Wellness & Spa — Luxury Spa, Victoria Island" },
      { name: "description", content: "A luxury wellness retreat in Victoria Island, Lagos. Massages, facials, body rituals & couple packages. Where calm meets luxury." },
      { property: "og:title", content: "Serenié — Luxury Wellness & Spa in Victoria Island" },
      { property: "og:description", content: "Luxury spa in Victoria Island, Lagos. Where calm meets luxury." },
      { property: "og:url", content: "https://serenie-luxury-spa.lovable.app/" },
      { property: "og:image", content: background.url },
      { name: "twitter:image", content: background.url },
    ],
    links: [{ rel: "canonical", href: "https://serenie-luxury-spa.lovable.app/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HealthAndBeautyBusiness",
          name: "Serenié Wellness & Spa",
          image: background.url,
          telephone: "+234 803 555 2198",
          address: {
            "@type": "PostalAddress",
            streetAddress: "No. 18 Akin Adesola Street",
            addressLocality: "Victoria Island",
            addressRegion: "Lagos",
            addressCountry: "NG",
          },
          url: "https://serenie-luxury-spa.lovable.app/",
          priceRange: "₦₦₦",
        }),
      },
    ],
  }),
  component: Index,
});

const services = [
  { name: "Swedish Relaxation Massage", desc: "A flowing, full-body ritual that melts away tension and restores tranquility.", price: "₦35,000", dur: "60 mins" },
  { name: "Deep Tissue Massage", desc: "Targeted pressure that releases stubborn knots and renews the body.", price: "₦45,000", dur: "60 mins" },
  { name: "Hot Stone Therapy", desc: "Warm volcanic stones glide along the body for deep, grounding calm.", price: "₦50,000", dur: "75 mins" },
  { name: "Luxury Facial & Skin Glow", desc: "A bespoke facial designed to reveal a luminous, radiant complexion.", price: "₦40,000", dur: "60 mins" },
  { name: "Body Scrub & Polish", desc: "Hand-blended exfoliants reveal soft, silken skin with a subtle glow.", price: "₦38,000", dur: "50 mins" },
  { name: "Aromatherapy Session", desc: "Curated essential oils transport the senses to deep stillness.", price: "₦30,000", dur: "60 mins" },
  { name: "Couple Spa Package", desc: "A private, side-by-side ritual crafted for two.", price: "₦90,000", dur: "90 mins" },
  { name: "Full Spa Detox Package", desc: "Our signature half-day retreat: scrub, wrap, massage and facial.", price: "₦120,000", dur: "3 hrs" },
];

const testimonials = [
  { quote: "Absolutely the best spa experience in Lagos. Pure luxury from start to finish.", name: "Adaeze O.", role: "Victoria Island" },
  { quote: "The atmosphere was so calming, I didn't want to leave. Every detail is considered.", name: "Tomi A.", role: "Ikoyi" },
  { quote: "Professional staff and world-class service. My new monthly ritual.", name: "Chiamaka N.", role: "Lekki" },
];

const gallery = [
  { src: spa6.url, span: "row-span-2" },
  { src: spa1.url, span: "" },
  { src: spa2.url, span: "" },
  { src: spa5.url, span: "row-span-2" },
  { src: spa4.url, span: "" },
  { src: spa3.url, span: "" },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <About />
      <Services />
      <Pricing />
      <Gallery />
      <Booking />
      <Testimonials />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
    { href: "#pricing", label: "Pricing" },
    { href: "#gallery", label: "Gallery" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <header className="fixed top-0 inset-x-0 z-40 backdrop-blur-md bg-background/70 border-b border-border/60">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 h-20 flex items-center justify-between">
        <a href="#top" className="font-serif text-xl md:text-2xl tracking-wide">
          Sereni<span className="text-[var(--color-gold-deep)]">é</span>
        </a>
        <nav className="hidden md:flex items-center gap-10 text-sm text-muted-foreground">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-foreground transition-colors">{l.label}</a>
          ))}
        </nav>
        <a href="#booking" className="hidden md:inline-flex items-center justify-center rounded-full bg-foreground text-background px-5 py-2.5 text-sm font-medium hover:bg-foreground/90 transition">
          Book Now
        </a>
        <button onClick={() => setOpen(!open)} className="md:hidden p-2" aria-label="Menu">
          <span className="block w-6 h-px bg-foreground mb-1.5" />
          <span className="block w-6 h-px bg-foreground mb-1.5" />
          <span className="block w-4 h-px bg-foreground ml-auto" />
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="px-6 py-4 flex flex-col gap-4">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-sm text-muted-foreground">{l.label}</a>
            ))}
            <a href="#booking" onClick={() => setOpen(false)} className="rounded-full bg-foreground text-background px-5 py-2.5 text-sm font-medium text-center">Book Now</a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={background.url} alt="Serenié spa sanctuary" className="w-full h-full object-cover animate-fade-in" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/10 to-background/80" />
      </div>
      <div className="relative mx-auto max-w-7xl w-full px-6 lg:px-10 pt-32 pb-20">
        <div className="max-w-3xl">
          <p className="animate-fade-up delay-100 text-xs md:text-sm uppercase tracking-[0.35em] text-[var(--color-gold-deep)] mb-6">
            Victoria Island · Lagos
          </p>
          <h1 className="animate-fade-up delay-200 font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.02] text-foreground/90">
            Serenié <span className="italic font-light">Wellness</span><br />
            <span className="text-[var(--color-cocoa)]">& Spa</span>
          </h1>
          <p className="animate-fade-up delay-300 mt-8 text-lg md:text-xl text-muted-foreground max-w-xl font-light">
            Where calm meets luxury — a sanctuary of restorative rituals crafted for those who treasure stillness.
          </p>
          <div className="animate-fade-up delay-400 mt-10 flex flex-wrap gap-4">
            <a href="#booking" className="inline-flex items-center justify-center rounded-full bg-foreground text-background px-8 py-4 text-sm font-medium tracking-wide hover:bg-foreground/90 transition shadow-lg shadow-foreground/10">
              Book an Appointment
            </a>
            <a href="#services" className="inline-flex items-center justify-center rounded-full border border-foreground/30 px-8 py-4 text-sm font-medium tracking-wide hover:bg-foreground/5 transition">
              Explore Services →
            </a>
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-muted-foreground animate-fade-in delay-400">
        Scroll
      </div>
    </section>
  );
}

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-gold-deep)] mb-5 flex items-center gap-3">
      <span className="w-8 h-px bg-[var(--color-gold-deep)]" />{children}
    </p>
  );
}

function About() {
  return (
    <section id="about" className="py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div className="relative">
          <img src={sanctuary.url} alt="Serenié sanctuary garden" className="rounded-3xl w-full h-[480px] md:h-[600px] object-cover shadow-2xl shadow-[var(--color-cocoa)]/10" />
          <div className="absolute -bottom-6 -right-6 hidden md:block bg-background rounded-2xl px-7 py-5 shadow-xl border border-border">
            <p className="font-serif text-3xl text-[var(--color-gold-deep)]">8+</p>
            <p className="text-xs uppercase tracking-widest text-muted-foreground mt-1">Signature Rituals</p>
          </div>
        </div>
        <div>
          <SectionLabel>About Serenié</SectionLabel>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] mb-8">
            A quiet refuge in the heart of Lagos.
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed font-light mb-6">
            Serenié Wellness & Spa is a luxury wellness retreat in the heart of Victoria Island, dedicated to restoring balance, beauty, and inner peace through world-class spa treatments.
          </p>
          <p className="text-base text-muted-foreground leading-relaxed font-light mb-10">
            Every ritual is performed by master therapists in private suites designed for one purpose — to bring you home to yourself.
          </p>
          <div className="grid grid-cols-2 gap-8 border-t border-border pt-8">
            <div>
              <p className="font-serif text-2xl text-foreground">Master Therapists</p>
              <p className="text-sm text-muted-foreground mt-1">Internationally trained</p>
            </div>
            <div>
              <p className="font-serif text-2xl text-foreground">Private Suites</p>
              <p className="text-sm text-muted-foreground mt-1">Designed for stillness</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-24 md:py-36 bg-[var(--color-ivory)] border-y border-border/60">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl mb-16">
          <SectionLabel>Our Rituals</SectionLabel>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
            Treatments crafted as ceremonies.
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-3xl overflow-hidden">
          {services.map((s) => (
            <div key={s.name} className="bg-background p-8 md:p-10 hover:bg-[var(--color-peach)]/20 transition-colors group">
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-gold-deep)] mb-4">{s.dur}</p>
              <h3 className="font-serif text-2xl mb-3 text-foreground">{s.name}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed font-light mb-6">{s.desc}</p>
              <div className="flex items-end justify-between pt-4 border-t border-border/60">
                <span className="font-serif text-xl text-foreground">{s.price}</span>
                <a href="#booking" className="text-xs uppercase tracking-widest text-muted-foreground group-hover:text-foreground transition">Reserve →</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-36">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-gold-deep)] mb-5">The Menu</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
            Transparent, considered pricing.
          </h2>
        </div>
        <div className="rounded-3xl bg-[var(--color-blush)]/30 p-8 md:p-14 border border-border">
          <ul className="divide-y divide-border/70">
            {services.map((s) => (
              <li key={s.name} className="grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_auto_auto] items-baseline gap-x-6 gap-y-1 py-5">
                <span className="font-serif text-lg md:text-xl text-foreground">{s.name}</span>
                <span className="hidden sm:inline text-sm text-muted-foreground">{s.dur}</span>
                <span className="font-serif text-lg md:text-xl text-[var(--color-gold-deep)] justify-self-end">{s.price}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-center text-sm text-muted-foreground mt-8 font-light">
          All treatments include welcome tea, robe & slippers, and use of our relaxation lounge.
        </p>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section id="gallery" className="py-24 md:py-36 bg-[var(--color-ivory)] border-y border-border/60">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div>
            <SectionLabel>The Sanctuary</SectionLabel>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05]">A look inside.</h2>
          </div>
          <p className="text-sm text-muted-foreground max-w-sm font-light">Scenes from our suites, lounges and ritual rooms.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] md:auto-rows-[260px] gap-4">
          {gallery.map((g, i) => (
            <div key={i} className={`overflow-hidden rounded-2xl ${g.span}`}>
              <img src={g.src} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-[1200ms] ease-out" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Booking() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <section id="booking" className="py-24 md:py-36 relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 lg:px-10 grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-20 items-center">
        <div>
          <SectionLabel>Reserve</SectionLabel>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] mb-6">
            Begin your ritual.
          </h2>
          <p className="text-lg text-muted-foreground font-light leading-relaxed mb-8">
            Tell us a little about the experience you'd like. Our concierge will reach out within 24 hours to confirm your appointment.
          </p>
          <img src={spa6.url} alt="" className="rounded-3xl w-full h-64 md:h-80 object-cover hidden md:block" />
        </div>
        <div className="bg-background border border-border rounded-3xl p-8 md:p-10 shadow-xl shadow-[var(--color-cocoa)]/5">
          {submitted ? (
            <div className="text-center py-12">
              <p className="font-serif text-3xl mb-3">Thank you.</p>
              <p className="text-muted-foreground">Your reservation request has been received. We'll be in touch within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-5">
              <Field label="Full Name"><input required type="text" className="input" /></Field>
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Email"><input required type="email" className="input" /></Field>
                <Field label="Phone"><input required type="tel" className="input" /></Field>
              </div>
              <Field label="Service">
                <select required className="input">
                  <option value="">Select a treatment</option>
                  {services.map((s) => <option key={s.name}>{s.name}</option>)}
                </select>
              </Field>
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Preferred Date"><input required type="date" className="input" /></Field>
                <Field label="Preferred Time"><input required type="time" className="input" /></Field>
              </div>
              <Field label="Notes (optional)"><textarea rows={3} className="input resize-none" /></Field>
              <button type="submit" className="w-full rounded-full bg-foreground text-background px-8 py-4 text-sm font-medium tracking-wide hover:bg-foreground/90 transition">
                Reserve Your Experience
              </button>
              <p className="text-xs text-center text-muted-foreground">Appointments are confirmed within 24 hours.</p>
            </form>
          )}
        </div>
      </div>
      <style>{`.input { width: 100%; background: var(--color-muted); border: 1px solid var(--color-border); border-radius: 14px; padding: 14px 16px; font-size: 14px; color: var(--color-foreground); outline: none; transition: border-color .2s, background .2s; font-family: inherit; }
      .input:focus { border-color: var(--color-gold); background: var(--color-background); }`}</style>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-2 block">{label}</span>
      {children}
    </label>
  );
}

function Testimonials() {
  return (
    <section className="py-24 md:py-36 bg-[var(--color-blush)]/25 border-y border-border/60">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <SectionLabel>Whispers</SectionLabel>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
            From our guests.
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <figure key={i} className="bg-background rounded-3xl p-8 md:p-10 border border-border flex flex-col">
              <div className="flex gap-1 text-[var(--color-gold)] mb-6">
                {Array.from({ length: 5 }).map((_, j) => <span key={j}>★</span>)}
              </div>
              <blockquote className="font-serif text-xl md:text-2xl leading-snug text-foreground/90 flex-1">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-8 pt-6 border-t border-border">
                <p className="font-medium text-sm">{t.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-2 gap-12 lg:gap-20">
        <div>
          <SectionLabel>Visit</SectionLabel>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] mb-10">
            Find your way to stillness.
          </h2>
          <dl className="space-y-8">
            <Detail label="Address" value="No. 18 Akin Adesola Street, Victoria Island, Lagos, Nigeria" />
            <Detail label="Phone" value="+234 803 555 2198" href="tel:+2348035552198" />
            <Detail label="Email" value="hello@sereniewellness.ng" href="mailto:hello@sereniewellness.ng" />
            <Detail label="Hours" value="Mon – Sun · 9:00 — 21:00" />
          </dl>
        </div>
        <div className="rounded-3xl overflow-hidden h-80 lg:h-auto min-h-[400px] border border-border">
          <iframe
            title="Serenié location"
            src="https://www.google.com/maps?q=Akin+Adesola+Street+Victoria+Island+Lagos&output=embed"
            className="w-full h-full"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

function Detail({ label, value, href }: { label: string; value: string; href?: string }) {
  const content = <span className="font-serif text-xl md:text-2xl text-foreground">{value}</span>;
  return (
    <div>
      <dt className="text-xs uppercase tracking-[0.3em] text-[var(--color-gold-deep)] mb-2">{label}</dt>
      <dd>{href ? <a href={href} className="hover:underline">{content}</a> : content}</dd>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-[var(--color-cocoa)] text-[var(--color-ivory)] py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid md:grid-cols-3 gap-10 items-start">
          <div>
            <p className="font-serif text-3xl mb-3">Serenié</p>
            <p className="text-sm opacity-70 max-w-xs font-light">Where calm meets luxury. A wellness retreat in Victoria Island, Lagos.</p>
          </div>
          <div className="text-sm opacity-80 space-y-2">
            <p>No. 18 Akin Adesola Street</p>
            <p>Victoria Island, Lagos</p>
            <p>+234 803 555 2198</p>
            <p>hello@sereniewellness.ng</p>
          </div>
          <div className="flex md:justify-end gap-4">
            {[
              { label: "Instagram", href: "#" },
              { label: "WhatsApp", href: "https://wa.me/2348035552198" },
              { label: "TikTok", href: "#" },
            ].map((s) => (
              <a key={s.label} href={s.href} className="text-xs uppercase tracking-[0.25em] border border-[var(--color-ivory)]/30 rounded-full px-4 py-2 hover:bg-[var(--color-ivory)]/10 transition">
                {s.label}
              </a>
            ))}
          </div>
        </div>
        <div className="mt-14 pt-8 border-t border-[var(--color-ivory)]/15 text-xs opacity-60 flex flex-wrap justify-between gap-4">
          <p>© 2026 Serenié Wellness & Spa</p>
          <p>Crafted with stillness in Lagos.</p>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/2348035552198?text=Hello%20Serenié,%20I'd%20like%20to%20book%20an%20appointment."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Book on WhatsApp"
      className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white px-5 py-3.5 text-sm font-medium shadow-2xl shadow-[#25D366]/30 hover:scale-105 transition"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.588-5.945C.16 5.335 5.495 0 12.05 0a11.86 11.86 0 018.413 3.488 11.82 11.82 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/></svg>
      <span className="hidden sm:inline">Book on WhatsApp</span>
    </a>
  );
}
