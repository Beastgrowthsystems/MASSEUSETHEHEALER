import { createFileRoute } from "@tanstack/react-router";
import { Smoke } from "@/components/Smoke";
import p1 from "@/assets/photos/healer-1.webp";
import p2 from "@/assets/photos/healer-2.webp";
import p3 from "@/assets/photos/healer-3.webp";
import p4 from "@/assets/photos/healer-4.webp";
import p5 from "@/assets/photos/healer-5.webp";
import p6 from "@/assets/photos/healer-6.webp";
import logo from "@/assets/photos/healer-7-nav.webp";
import p8 from "@/assets/photos/healer-8.webp";
import p9 from "@/assets/photos/healer-9.webp";
import stones from "@/assets/photos/hot-stones-2.webp";

const TITLE = "Massage in Kuruman, Mothibistad & Kathu | Masseuse The Healer";
const DESCRIPTION = "Five-star mobile massage in Kuruman (Mothibistad) & Kathu (house calls). Full body from R500, upper or lower body R300. Book 7 days a week.";

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  "@id": "https://masseusethehealer.com/#business",
  name: "Masseuse The Healer",
  description: DESCRIPTION,
  url: "https://masseusethehealer.com/",
  telephone: "+27786501056",
  email: "boipelolovedalia958@gmail.com",
  image: "https://masseusethehealer.com/og-image.jpg",
  logo: "https://masseusethehealer.com/icon-512.png",
  sameAs: ["https://share.google/PMDA4Ocp5WBi5TU4q"],
  priceRange: "R150 – R600",
  currenciesAccepted: "ZAR",
  areaServed: [
    { "@type": "City", name: "Kuruman" },
    { "@type": "Place", name: "Mothibistad" },
    { "@type": "City", name: "Kathu" },
  ],
  openingHoursSpecification: [{
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "08:00",
    closes: "19:00",
  }],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: "Five-star mobile massage brought to your home. Book 7 days a week, 8 AM – 7 PM." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://masseusethehealer.com/" },
      { property: "og:image", content: "https://masseusethehealer.com/og-image.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Masseuse The Healer logo" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://masseusethehealer.com/og-image.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://masseusethehealer.com/" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(localBusiness) }],
  }),
  component: Index,
});

const PHONE = "078 650 1056";
const TEL = "tel:0786501056";
const WA = (msg: string) => `https://wa.me/27786501056?text=${encodeURIComponent(msg)}`;
const EMAIL = "boipelolovedalia958@gmail.com";
const GOOGLE_PROFILE = "https://share.google/PMDA4Ocp5WBi5TU4q";
const GOOGLE_REVIEW = "https://g.page/r/CRBNmY9LPHmkECE/review";
const hero = [p9, p1, p3, p6, p2, p4];
const gallery = [
  { src: p1, alt: "Therapist massaging a client's legs on a portable massage table" },
  { src: p3, alt: "Back massage on a portable massage table, client covered with a towel" },
  { src: p5, alt: "Client lying face down on the massage table, ready for a back massage" },
  { src: p9, alt: "Masseuse The Healer therapist in her branded apron" },
  { src: p6, alt: "Upper back massage in progress" },
  { src: p8, alt: "Massage table set up with fresh towels and oils" },
  { src: p2, alt: "Therapist working on a client's lower legs" },
  { src: p4, alt: "Therapist massaging a client's back, covered with a towel" },
];

const treatments: { name: string; price: string; meta: string; text: string; cta: string; note?: string }[] = [
  { name: "Full Body without Hot Stones", price: "R 500", meta: "45 Mins", text: "A head-to-toe therapeutic journey to release deep tension, improve circulation and restore total balance.", cta: "Book Full Body" },
  { name: "Upper Body", price: "R 300", meta: "30–40 Mins", text: "Targeted relief for desk-related tension, stress and upper body knots.", cta: "Book Upper Body" },
  { name: "Upper Body with Hot Stones", price: "R 350", meta: "30–40 Mins", text: "Upper body therapy deepened with smooth heated stones across the shoulders and back.", cta: "Book Upper + Stones" },
  { name: "Lower Body", price: "R 300", meta: "30–40 Mins", text: "Focused therapy for those who stand for long hours or experience lower-body fatigue and stiffness.", cta: "Book Lower Body" },
  { name: "Lower Body with Hot Stones", price: "R 350", meta: "30–40 Mins", text: "Lower body therapy with heated stones to ease tired hips, legs and feet.", cta: "Book Lower + Stones" },
  { name: "Children's Massage", price: "R 250", meta: "1–15 Years • 30–40 Mins", text: "A gentle, nurturing massage for little ones.", note: "Parental presence is optional.", cta: "Book Children's Massage" },
  { name: "Facial", price: "R 150", meta: "15 Mins", text: "A refreshing facial treatment.", note: "Standalone only.", cta: "Book Facial" },
  { name: "Consultation", price: "R 300", meta: "Standalone", text: "A one-on-one consultation to assess your body's needs and plan the right treatment for you.", note: "Separate standalone service, not added to bookings.", cta: "Book Consultation" },
];

const values = [
  { title: "We come to you", text: "No traffic, no waiting rooms. Your home becomes the spa.", cta: "Book a house call" },
  { title: "Open 7 days", text: "Monday to Sunday, 8 AM – 7 PM. Healing on your schedule.", cta: "Check today's slots" },
  { title: "Honest pricing", text: "From R150. Clear prices, no surprises (travel fees excluded).", cta: "Get a quote" },
];

function Btn({ href, children, light }: { href: string; children: React.ReactNode; light?: boolean }) {
  return (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
      className={`inline-flex items-center justify-center rounded-full px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-500 hover:scale-105 ${light ? "border border-primary-foreground/70 text-primary-foreground hover:bg-primary-foreground/15" : "bg-accent text-accent-foreground shadow-lg hover:shadow-2xl"}`}>
      {children}
    </a>
  );
}

function Index() {
  return (
    <div className="relative overflow-x-hidden font-sans">
      <Smoke />
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
        <nav className="glass mx-auto flex max-w-6xl items-center justify-between rounded-full px-5 py-2 hover:translate-y-0">
          <a href="#" className="flex items-center gap-3">
            <img src={logo} alt="Masseuse The Healer logo" width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
            <span className="font-serif text-xl text-primary-foreground mix-blend-difference">Masseuse <em>The Healer</em></span>
          </a>
          <Btn href={WA("Hi, I'd like to book a massage.")}>Book Now</Btn>
        </nav>
      </header>

      <section className="relative z-10 flex min-h-screen items-center overflow-hidden">
        <div className="absolute inset-0">
          {hero.map((p, i) => (
            <div key={i} className="kb-slide" style={{ backgroundImage: `url(${p})`, animationDelay: `${i * 7.5 - 1}s` }} />
          ))}
        </div>
        <div className="hero-overlay absolute inset-0" />
        <div className="float-in relative mx-auto w-full max-w-6xl px-6 pt-24 text-primary-foreground">
          <h1 className="mb-5 text-xs uppercase tracking-[0.35em] text-accent">Massage in Kuruman (Mothibistad) &amp; Kathu (House calls)</h1>
          <p className="font-serif text-6xl leading-[0.95] md:text-8xl">The Art of<br /><em>True Healing.</em></p>
          <p className="mt-6 max-w-lg text-base font-light opacity-90">Five-star massage therapy, brought directly to your sanctuary. From just R150.</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Btn href={WA("Hi, I'd like to book a Full Body massage (R500).")}>Book Full Body · R500</Btn>
            <Btn href={TEL} light>Call {PHONE}</Btn>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-6 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="glass rounded-3xl p-8">
              <h2 className="font-serif text-3xl">{v.title}</h2>
              <p className="mt-3 text-sm text-muted-foreground">{v.text}</p>
              <a href={WA(`Hi! ${v.cta}, please.`)} target="_blank" rel="noreferrer" className="mt-6 inline-block border-b border-primary pb-1 text-xs font-semibold uppercase tracking-[0.2em] transition hover:text-accent-foreground hover:border-accent">{v.cta} →</a>
            </div>
          ))}
        </div>
      </section>

      <section className="relative z-10 py-10">
        <div className="marquee gap-6">
          {[...gallery, ...gallery].map((g, i) => (
            <div key={i} className="h-80 w-60 shrink-0 overflow-hidden rounded-3xl shadow-xl md:h-[26rem] md:w-80">
              <img src={g.src} alt={g.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-[3s] hover:scale-110" />
            </div>
          ))}
        </div>
      </section>

      <section id="treatments" className="relative z-10 mx-auto max-w-6xl px-6 py-24">
        <h2 className="font-serif text-5xl md:text-6xl">Curated <em>Treatments</em></h2>
        <div className="relative mt-12 overflow-hidden rounded-[2rem] shadow-2xl">
          <img src={stones} alt="Hot stones placed along the back during a massage" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div className="hero-overlay absolute inset-0" />
          <div className="relative max-w-xl p-10 text-primary-foreground md:p-14">
            <span className="rounded-full bg-accent px-4 py-1 text-[10px] font-semibold uppercase tracking-widest text-accent-foreground">Signature</span>
            <h3 className="mt-6 font-serif text-5xl">Full Body with <em>Hot Stones</em></h3>
            <p className="mt-4 text-sm font-light opacity-90">Smooth heated stones melt away deep tension from head to toe for a profoundly grounding release.</p>
            <div className="mt-6 flex items-center justify-between gap-4 border-t border-primary-foreground/30 pt-5">
              <span className="min-w-0 text-xs uppercase tracking-widest opacity-80">45min–1hr</span>
              <span className="shrink-0 whitespace-nowrap font-serif text-4xl font-bold">R 600</span>
            </div>
            <div className="mt-8"><Btn href={WA("Hi, I'd like to book a Full Body with Hot Stones massage (R600).")}>Book Hot Stones</Btn></div>
          </div>
        </div>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {treatments.map((t) => (
            <div key={t.name} className="glass relative flex min-w-0 flex-col overflow-hidden rounded-[2rem] p-8 md:p-6 lg:p-8">
              <h3 className={`min-w-0 break-words font-serif ${t.name === "Consultation" ? "text-2xl" : "text-4xl"}`}>{t.name}</h3>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">{t.text}</p>
              <div className="mt-6 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-t border-primary/15 pt-5">
                <span className="min-w-0 [overflow-wrap:anywhere] text-[10px] uppercase tracking-[0.1em] text-muted-foreground lg:text-xs lg:tracking-widest">{t.meta}</span>
                <span className="shrink-0 whitespace-nowrap font-serif text-2xl font-bold lg:text-3xl">{t.price}</span>
              </div>
              {t.note && <p className="mt-3 text-xs italic text-muted-foreground">{t.note}</p>}
              <div className="mt-6"><Btn href={WA(`Hi, I'd like to book: ${t.name} (${t.price}).`)}>{t.cta}</Btn></div>
            </div>
          ))}
        </div>
        <p className="mt-8 text-xs italic text-muted-foreground">For House Calls, Uber/Travel Fees are NOT included. The client must cover the travel fee separately.</p>
      </section>

      <section className="relative z-10 px-6 py-24">
        <div className="mx-auto max-w-3xl rounded-[2.5rem] bg-secondary p-12 text-center shadow-xl md:p-16">
          <svg viewBox="0 0 64 64" className="mx-auto h-16 w-16 text-primary" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="32" cy="12" r="5" />
            <path d="M32 18v16" />
            <path d="M32 24c-4 4-9 6-14 8M32 24c4 4 9 6 14 8" />
            <path d="M18 32c-2 2-2 4 0 4M46 32c2 2 2 4 0 4" />
            <path d="M12 46c6-6 14-8 20-6 6-2 14 0 20 6-8 4-14 4-20 2-6 2-12 2-20-2z" />
          </svg>
          <h2 className="mt-6 font-serif text-5xl md:text-6xl">Ancestral &amp; Spiritual <em>Consultations</em></h2>
          <p className="mx-auto mt-6 max-w-xl text-muted-foreground">A sacred space for guidance. Rooted in cultural respect, this private consultation offers clarity, energetic balance, and a safe space to connect with ancestral wisdom. You will be guided gently through this process.</p>
          <p className="mt-6 whitespace-nowrap font-serif text-4xl font-bold">R 300</p>
          <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">Same rate as massage consultation</p>
          <div className="mt-10"><Btn href={WA("Hi, I'd like to enquire privately about an Ancestral & Spiritual Consultation.")}>Enquire Privately via WhatsApp</Btn></div>
          <p className="mt-5 text-xs italic tracking-wide text-muted-foreground">Confidential &amp; respectful practice.</p>
        </div>
      </section>

      <section className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2">
        <img src={p9} alt="Masseuse The Healer therapist in her studio" loading="lazy" className="h-[32rem] w-full rounded-[2rem] object-cover shadow-2xl" />
        <div>
          <h2 className="font-serif text-5xl md:text-6xl">A sanctuary of <em>stillness.</em></h2>
          <p className="mt-6 text-muted-foreground">True luxury is the ability to disconnect from the world and reconnect with yourself. Across Kuruman (Mothibistad) and Kathu (house calls), we bring professional, restorative massage straight to your home or preferred space.</p>
          <p className="mt-6 text-sm"><strong>Hours:</strong> Monday – Sunday, 8:00 AM – 7:00 PM</p>
          <div className="mt-8"><Btn href={WA("Hi, I'd like to book my escape.")}>Reserve Your Escape</Btn></div>
        </div>
      </section>

      <section className="relative z-10 px-6 pt-24">
        <div className="glass mx-auto grid max-w-4xl gap-10 rounded-[2.5rem] p-10 hover:translate-y-0 md:grid-cols-2 md:p-14">
          <div>
            <h2 className="font-serif text-4xl">Booking <em>Confirmation</em></h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">To confirm ANY appointment, a 50% deposit is required. Your booking is only confirmed once the deposit has been received. The deposit is NON-REFUNDABLE. This applies to all bookings—weekdays, weekends, and festive season.</p>
          </div>
          <div>
            <h2 className="font-serif text-4xl">Please <em>Note</em></h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">For House Calls, Uber/Travel Fees are NOT included. The client must cover the travel fee separately.</p>
          </div>
        </div>
      </section>

      <section className="relative z-10 px-6 py-24">
        <div className="mx-auto max-w-4xl rounded-[2.5rem] bg-primary p-12 text-center text-primary-foreground shadow-2xl">
          <h2 className="font-serif text-5xl md:text-6xl">Your body deserves <em>this.</em></h2>
          <p className="mx-auto mt-4 max-w-md text-sm opacity-80">Available 7 days a week. Message now and secure your session today.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Btn href={WA("Hi, I'd like to book a massage.")}>WhatsApp to Book</Btn>
            <Btn href={TEL} light>Call {PHONE}</Btn>
            <Btn href={`mailto:${EMAIL}`} light>Email Us</Btn>
          </div>
        </div>
      </section>

      <footer className="relative z-10 px-6 pb-10 text-center text-xs text-muted-foreground">
        <p className="mb-4 flex flex-wrap justify-center gap-x-6 gap-y-2 uppercase tracking-[0.2em]">
          <a href={GOOGLE_PROFILE} target="_blank" rel="noreferrer" className="border-b border-primary/30 pb-0.5 hover:text-accent-foreground">Find us on Google</a>
          <a href={GOOGLE_REVIEW} target="_blank" rel="noreferrer" className="border-b border-primary/30 pb-0.5 hover:text-accent-foreground">Leave us a review</a>
        </p>
        <p className="mt-6">Kuruman (Mothibistad) &amp; Kathu (House calls)</p>
        <p className="mt-2">© 2026 Masseuse The Healer. All rights reserved.</p>
      </footer>
    </div>
  );
}
