import Image from "next/image";
import Nav from "./components/Nav";
import Reveal from "./components/Reveal";
import ContactForm from "./components/ContactForm";
import { site, releases, videos, events, gallery, img } from "./site";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="relative">
        <Hero />
        <Marquee />
        <About />
        <Music />
        <Watch />
        <Gallery />
        <Events />
        <Scripture />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

/* ====================================================================== */
/*  HERO                                                                   */
/* ====================================================================== */
function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      {/* Background image with slow ken-burns motion */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 kenburns">
          <Image
            src={img("ekua-hero", 1920, 1280)}
            alt="Ekua Jenny in worship"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#07070a]/70 via-[#07070a]/55 to-[#07070a]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07070a] via-transparent to-transparent" />
        <div className="absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-gold/10 blur-[140px]" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 pt-28 lg:px-10">
        <Reveal>
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-10 bg-gold/60" />
            {site.tagline}
          </p>
        </Reveal>

        <Reveal delay={120}>
          <h1 className="mt-6 max-w-4xl font-display text-6xl leading-[0.95] text-text sm:text-7xl lg:text-[8.5rem]">
            Ekua <span className="italic text-gradient-gold">Jenny</span>
          </h1>
        </Reveal>

        <Reveal delay={240}>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
            Gospel singer, worship leader and minister of the presence of God.
            Songs born in the secret place, carried to draw a generation back
            to worship.
          </p>
        </Reveal>

        <Reveal delay={360}>
          <div className="mt-11 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#music"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-gold px-8 py-4 text-sm font-medium uppercase tracking-widest text-black transition-all hover:bg-gold-soft"
            >
              Listen Now
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-line px-8 py-4 text-sm font-medium uppercase tracking-widest text-text transition-all hover:border-gold/50 hover:text-gold-soft"
            >
              Book for an Event
            </a>
          </div>
        </Reveal>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex">
        <span className="text-[0.65rem] uppercase tracking-[0.3em] text-muted-dim">
          Scroll
        </span>
        <span className="flex h-10 w-6 justify-center rounded-full border border-line pt-2">
          <span className="scrollcue h-2 w-px bg-gold" />
        </span>
      </div>
    </section>
  );
}

/* ====================================================================== */
/*  MARQUEE                                                                 */
/* ====================================================================== */
function Marquee() {
  const words = ["Worship", "Grace", "Encounter", "Glory", "Praise", "Mercy", "Presence", "Revival"];
  const strip = [...words, ...words];
  return (
    <div className="overflow-hidden border-y border-line bg-bg-elev/40 py-6">
      <div className="marquee-track">
        {strip.map((w, i) => (
          <span key={i} className="flex items-center">
            <span className="px-8 font-display text-3xl text-text/70 sm:text-4xl">{w}</span>
            <span className="text-gold">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ====================================================================== */
/*  ABOUT                                                                   */
/* ====================================================================== */
function About() {
  const stats = [
    { value: "10+", label: "Years in ministry" },
    { value: "50+", label: "Songs & hymns" },
    { value: "20+", label: "Nations reached" },
  ];
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-40">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
            <Image
              src={img("ekua-portrait", 900, 1125)}
              alt="Portrait of Ekua Jenny"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-[1.2s] hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07070a]/60 to-transparent" />
          </div>
          <div className="float absolute -bottom-7 -right-3 rounded-2xl border border-gold/30 bg-[#07070a]/90 px-7 py-5 backdrop-blur-md sm:-right-7">
            <p className="font-display text-4xl text-gradient-gold">EJ</p>
            <p className="mt-1 text-xs uppercase tracking-widest text-muted">Ministries</p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-10 bg-gold/60" />
              About
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-6 font-display text-4xl leading-tight text-text sm:text-5xl lg:text-6xl">
              A voice raised for the{" "}
              <span className="italic text-gradient-gold">glory of God</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-7 space-y-5 text-base leading-relaxed text-muted">
              <p>
                Ekua Jenny is a gospel singer and worship leader whose sound is
                rooted in intimacy with God. From local sanctuaries to
                international stages, her ministry carries one assignment — to
                usher people into the manifest presence of the Lord.
              </p>
              <p>
                Blending rich African gospel textures with timeless hymnody,
                every song is a prayer and every set a sacred encounter. This is
                more than music; it is worship that lingers long after the last
                note.
              </p>
            </div>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-11 grid grid-cols-3 gap-6 border-t border-line pt-8">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-4xl text-gradient-gold sm:text-5xl">
                    {s.value}
                  </p>
                  <p className="mt-2 text-xs leading-snug text-muted">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ====================================================================== */
/*  MUSIC                                                                   */
/* ====================================================================== */
function Music() {
  return (
    <section id="music" className="relative border-y border-line bg-bg-elev/30 py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Reveal>
              <p className="eyebrow flex items-center gap-3">
                <span className="h-px w-10 bg-gold/60" />
                Discography
              </p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-6 font-display text-4xl text-text sm:text-5xl lg:text-6xl">
                Latest Music
              </h2>
            </Reveal>
          </div>
          <Reveal delay={150}>
            <div className="flex flex-wrap gap-3">
              {["Spotify", "Apple Music", "YouTube", "Audiomack"].map((p) => (
                <a
                  key={p}
                  href="#"
                  className="rounded-full border border-line px-4 py-2 text-xs uppercase tracking-wider text-muted transition-all hover:border-gold/40 hover:text-gold-soft"
                >
                  {p}
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {releases.map((r, i) => (
            <Reveal key={r.title} delay={i * 90}>
              <a href="#" className="group block">
                <div className="relative aspect-square overflow-hidden rounded-2xl border border-line">
                  <Image
                    src={img(r.seed, 600, 600)}
                    alt={r.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07070a] via-transparent to-transparent opacity-70" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold/90 text-black backdrop-blur-sm">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </div>
                  <span className="absolute left-4 top-4 rounded-full bg-black/50 px-3 py-1 text-[0.65rem] uppercase tracking-wider text-gold-soft backdrop-blur-sm">
                    {r.type}
                  </span>
                </div>
                <div className="mt-4 flex items-baseline justify-between">
                  <h3 className="font-display text-2xl text-text transition-colors group-hover:text-gold-soft">
                    {r.title}
                  </h3>
                  <span className="text-sm text-muted-dim">{r.year}</span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ====================================================================== */
/*  WATCH                                                                   */
/* ====================================================================== */
function Watch() {
  const [featured, ...rest] = videos;
  return (
    <section id="watch" className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-40">
      <Reveal>
        <p className="eyebrow flex items-center gap-3">
          <span className="h-px w-10 bg-gold/60" />
          Watch
        </p>
      </Reveal>
      <Reveal delay={100}>
        <h2 className="mt-6 font-display text-4xl text-text sm:text-5xl lg:text-6xl">
          Live & Visuals
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-7 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <a href="#" className="group relative block overflow-hidden rounded-3xl border border-line">
            <div className="relative aspect-video">
              <Image
                src={img(featured.seed, 1280, 720)}
                alt={featured.title}
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07070a] via-[#07070a]/20 to-transparent" />
              <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/30 backdrop-blur-md transition-all duration-500 group-hover:scale-110 group-hover:border-gold group-hover:bg-gold/20">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" className="ml-1 text-white">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </div>
            <div className="absolute bottom-0 left-0 p-8">
              <span className="rounded-full bg-gold/90 px-3 py-1 text-[0.65rem] uppercase tracking-widest text-black">
                Featured
              </span>
              <h3 className="mt-4 max-w-md font-display text-3xl text-text sm:text-4xl">
                {featured.title}
              </h3>
              <p className="mt-2 text-sm text-muted">{featured.duration}</p>
            </div>
          </a>
        </Reveal>

        <div className="flex flex-col gap-5">
          {rest.map((v, i) => (
            <Reveal key={v.title} delay={i * 120} className="flex-1">
              <a href="#" className="group flex h-full items-center gap-4 rounded-2xl border border-line bg-bg-elev/40 p-3 transition-all hover:border-gold/40 hover:bg-bg-elev">
                <div className="relative aspect-video w-36 shrink-0 overflow-hidden rounded-xl">
                  <Image
                    src={img(v.seed, 320, 180)}
                    alt={v.title}
                    fill
                    sizes="160px"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </span>
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-xl leading-snug text-text transition-colors group-hover:text-gold-soft">
                    {v.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-dim">{v.duration}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ====================================================================== */
/*  GALLERY                                                                 */
/* ====================================================================== */
function Gallery() {
  const spanClass: Record<string, string> = {
    tall: "row-span-2",
    wide: "sm:col-span-2",
    normal: "",
  };
  return (
    <section id="gallery" className="border-y border-line bg-bg-elev/30 py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Reveal>
              <p className="eyebrow flex items-center gap-3">
                <span className="h-px w-10 bg-gold/60" />
                Gallery
              </p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-6 font-display text-4xl text-text sm:text-5xl lg:text-6xl">
                Moments in Worship
              </h2>
            </Reveal>
          </div>
          <Reveal delay={150}>
            <p className="max-w-xs text-sm text-muted">
              Captured from stages, studios and sanctuaries across the nations.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid auto-rows-[200px] grid-cols-2 gap-4 sm:grid-cols-3 lg:auto-rows-[240px] lg:grid-cols-4">
          {gallery.map((g, i) => (
            <Reveal
              key={g.seed}
              delay={(i % 4) * 80}
              className={`group relative overflow-hidden rounded-2xl border border-line ${spanClass[g.span]}`}
            >
              <Image
                src={img(g.seed, 700, 900)}
                alt="Ekua Jenny gallery"
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover transition-transform duration-[1.1s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07070a]/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ====================================================================== */
/*  EVENTS                                                                  */
/* ====================================================================== */
function Events() {
  return (
    <section id="events" className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-40">
      <Reveal>
        <p className="eyebrow flex items-center gap-3">
          <span className="h-px w-10 bg-gold/60" />
          Tour
        </p>
      </Reveal>
      <Reveal delay={100}>
        <h2 className="mt-6 font-display text-4xl text-text sm:text-5xl lg:text-6xl">
          Upcoming Events
        </h2>
      </Reveal>

      <div className="mt-14 divide-y divide-line border-y border-line">
        {events.map((e, i) => (
          <Reveal key={e.title} delay={i * 70}>
            <a
              href="#contact"
              className="group grid grid-cols-1 items-center gap-4 py-7 transition-colors hover:bg-bg-elev/40 sm:grid-cols-12 sm:gap-6 sm:px-4"
            >
              <div className="flex items-baseline gap-3 sm:col-span-3">
                <span className="font-display text-3xl text-gradient-gold">{e.date}</span>
                <span className="text-sm text-muted-dim">{e.year}</span>
              </div>
              <div className="sm:col-span-5">
                <h3 className="font-display text-2xl text-text transition-colors group-hover:text-gold-soft">
                  {e.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{e.venue}</p>
              </div>
              <div className="text-sm text-muted sm:col-span-2">{e.city}</div>
              <div className="sm:col-span-2 sm:text-right">
                <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-5 py-2 text-xs uppercase tracking-wider text-gold-soft transition-all group-hover:bg-gold group-hover:text-black">
                  {e.status}
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ====================================================================== */
/*  SCRIPTURE BAND                                                          */
/* ====================================================================== */
function Scripture() {
  return (
    <section className="relative overflow-hidden border-y border-line">
      <div className="absolute inset-0 -z-10">
        <Image
          src={img("ekua-scripture", 1920, 900)}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#07070a]/85" />
      </div>
      <div className="mx-auto max-w-4xl px-6 py-28 text-center lg:py-36">
        <Reveal>
          <span className="font-display text-6xl text-gold/40">&ldquo;</span>
          <p className="-mt-6 font-display text-3xl italic leading-snug text-text sm:text-4xl lg:text-5xl">
            Let everything that has breath praise the Lord.
          </p>
          <p className="mt-8 text-sm uppercase tracking-[0.3em] text-gold-soft">
            Psalm 150:6
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ====================================================================== */
/*  CONTACT                                                                 */
/* ====================================================================== */
function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-40">
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-10 bg-gold/60" />
              Contact
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-6 font-display text-4xl leading-tight text-text sm:text-5xl lg:text-6xl">
              Let&rsquo;s create a{" "}
              <span className="italic text-gradient-gold">sacred moment</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
              Invite Ekua Jenny to lead worship at your church, conference or
              event — or simply send a word of encouragement. We would love to
              hear from you.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-10 space-y-5">
              <ContactRow label="Bookings" value={site.bookingEmail} href={`mailto:${site.bookingEmail}`} />
              <ContactRow label="General" value={site.email} href={`mailto:${site.email}`} />
              <ContactRow label="Phone" value={site.phone} href={`tel:${site.phone.replace(/\s/g, "")}`} />
              <ContactRow label="Based in" value={site.location} />
            </div>
          </Reveal>

          <Reveal delay={400}>
            <div className="mt-10 flex flex-wrap gap-3">
              {site.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line px-4 py-2 text-xs uppercase tracking-wider text-muted transition-all hover:border-gold/40 hover:text-gold-soft"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <div className="rounded-3xl border border-line bg-bg-elev/40 p-7 sm:p-9">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ContactRow({ label, value, href }: { label: string; value: string; href?: string }) {
  const inner = (
    <div className="flex items-center justify-between border-b border-line pb-4">
      <span className="text-xs uppercase tracking-widest text-muted-dim">{label}</span>
      <span className="text-text transition-colors group-hover:text-gold-soft">{value}</span>
    </div>
  );
  return href ? (
    <a href={href} className="group block">
      {inner}
    </a>
  ) : (
    <div className="group">{inner}</div>
  );
}

/* ====================================================================== */
/*  FOOTER                                                                  */
/* ====================================================================== */
function Footer() {
  return (
    <footer className="border-t border-line bg-bg-elev/30">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
          <div>
            <a href="#home" className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 font-display text-lg text-gold">
                EJ
              </span>
              <span className="font-display text-2xl text-text">Ekua Jenny</span>
            </a>
            <p className="mt-4 max-w-xs text-sm text-muted">{site.tagline}</p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-2">
            {["About", "Music", "Watch", "Gallery", "Events", "Contact"].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="text-sm text-muted transition-colors hover:text-gold-soft"
              >
                {l}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 text-xs text-muted-dim sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Ekua Jenny Ministries. All rights reserved.</p>
          <p>To God be all the glory.</p>
        </div>
      </div>
    </footer>
  );
}
