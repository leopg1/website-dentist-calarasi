import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Check,
  Gem,
  Layers,
  Microscope,
  Phone,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from 'lucide-react'
import { services, site, testimonials } from '../lib/site'
import { usePageMeta } from '../lib/seo'
import CTABand from '../components/CTABand'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'

/* ─────────────────────────── Date locale secțiuni ─────────────────────────── */

const whyCards = [
  {
    icon: Users,
    title: 'O echipă cu specializări multiple',
    text: 'Medici cu competențe diferite — implantologie, endodonție, estetică, chirurgie — care lucrează pe același caz, în aceeași clinică. Nu ești trimis dintr-un loc în altul.',
    iconClass: 'bg-azure-100 text-azure-700',
    span: 'md:col-span-2 lg:col-span-3',
  },
  {
    icon: Microscope,
    title: 'Endodonție la microscop',
    text: 'Tratamentele de canal se fac la microscop, cu vizibilitate acolo unde ochiul liber nu ajunge. Un canal văzut corect e un canal tratat corect.',
    iconClass: 'bg-teal-100 text-teal-700',
    span: 'md:col-span-2 lg:col-span-3',
  },
  {
    icon: Gem,
    title: 'Protetică pe zirconiu',
    text: 'Coroane și punți din zirconiu monolit sau zirconiu stratificat cu ceramică — rezistente, precise, cu aspect natural.',
    iconClass: 'bg-ember-100 text-ember-600',
    span: 'lg:col-span-2',
  },
  {
    icon: ShieldCheck,
    title: 'Prevenție înainte de toate',
    text: 'Detartraj, air-flow și periaj profesional. O ședință de igienizare făcută la timp îți scutește tratamente mult mai complicate mai târziu.',
    iconClass: 'bg-teal-100 text-teal-700',
    span: 'lg:col-span-2',
  },
  {
    icon: ScanLine,
    title: 'Radiologie în clinică',
    text: 'Radiografiile se fac pe loc, în cabinet. Diagnosticul începe cu imaginea corectă — fără drumuri în plus și fără zile pierdute.',
    iconClass: 'bg-azure-100 text-azure-700',
    span: 'lg:col-span-2',
  },
  {
    icon: Star,
    title: `${site.rating} din 5 pe Google`,
    text: `Din ${site.reviewCount} de recenzii lăsate de pacienții noștri din Călărași. Cuvintele care revin cel mai des: profesionalism, răbdare, oameni prietenoși.`,
    iconClass: 'bg-gold-400/20 text-gold-500',
    span: 'md:col-span-2 lg:col-span-6',
  },
]

/** Cazuri clinice reale, descrise în postările clinicii. */
const featuredCases = [
  {
    image: '/media/cases/reabilitare-implanturi-1.jpg',
    alt: 'Caz clinic: reabilitare orală complexă cu trei implanturi și coroane din zirconiu',
    title: 'Reabilitare orală complexă',
    text: 'Igienizare, inserția a 3 implanturi, tratamente endodontice la microscop, reconstrucții din compozit dual și coroane din zirconiu.',
  },
  {
    image: '/media/cases/hollywood-smile-zirconiu.jpg',
    alt: 'Caz clinic înainte și după: lucrare protetică din zirconiu pe șase dinți frontali',
    title: 'Hollywood Smile pe zirconiu',
    text: 'Transformare completă de zâmbet printr-o lucrare protetică din zirconiu pe 6 dinți frontali: aliniere, formă și proporții refăcute.',
  },
  {
    image: '/media/cases/fatete-ceramica-punte.jpg',
    alt: 'Caz clinic înainte și după: fațete din ceramică, coroană și punte din zirconiu',
    title: 'Fațete, coroană și punte',
    text: 'Fațete din ceramică pe incisivii centrali, coroană zirconiu + ceramică pe incisivul lateral și punte pe canin și premolar.',
  },
]

/** Argumentele pentru zirconiu monolit — verbatim din postările clinicii. */
const zirconiuBenefits = [
  'Rezistență ridicată — perfecte chiar și pentru zonele laterale ale arcadelor',
  'Estetică naturală — aspect translucid, similar dintelui natural',
  'Biocompatibilitate — prietenos cu gingiile, hipoalergenic',
]

/* ─────────────────────────── Sub-componente locale ─────────────────────────── */

function GoldStars() {
  return (
    <div className="flex gap-1" role="img" aria-label="Evaluare 5 din 5 stele">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" aria-hidden="true" />
      ))}
    </div>
  )
}

/* ─────────────────────────────────── Pagina ─────────────────────────────────── */

export default function Home() {
  usePageMeta(
    'Smile Boutique — Clinică Dentară Călărași | Implantologie & Estetică',
    `Clinică dentară în Călărași cu ${site.rating}★ din ${site.reviewCount} de recenzii Google. Implantologie, fațete, coroane zirconiu, endodonție la microscop, ortodonție și stomatologie pediatrică. Programează-te: ${site.phone}`,
  )

  return (
    <>
      {/* ── 1. HERO cu imagine de fundal ───────────────────────────────────── */}
      <section className="relative flex min-h-[calc(100svh-76px)] items-center overflow-hidden bg-azure-950 lg:min-h-[88svh]">
        <img
          src="/media/clinic/hero-echipa.jpg"
          alt="Echipa clinicii Smile Boutique din Călărași, logo-ul clinicii și un medic lucrând la microscop"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Overlay pentru lizibilitate (contrast AA pe text alb) */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-azure-950/85 via-azure-950/60 to-azure-950/30"
          aria-hidden="true"
        />
        {/* strat suplimentar pe mobil: textul acoperă toată lățimea, deci overlay uniform */}
        <div className="absolute inset-0 bg-azure-950/35 lg:hidden" aria-hidden="true" />
        <div
          className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-azure-950/80 to-transparent"
          aria-hidden="true"
        />

        <div className="container-site relative py-10 md:py-32">
          <Reveal>
            <p className="eyebrow !text-teal-300">Implantologie & Estetică dentară · Călărași</p>
            <h1 className="h-display mt-3 max-w-3xl text-[40px] !text-white sm:text-5xl md:mt-4 md:text-6xl lg:text-7xl">
              Un zâmbet în care ai încredere.
            </h1>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-white/85 md:mt-6 md:text-xl">
              Servicii complete de implantologie, ortodonție, endodonție, pedodonție și estetică
              dentară, în centrul Călărașiului. O echipă formată din cadre medicale specializate,
              care te tratează de la primul consult până la lucrarea finală.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-9 md:gap-4">
              <a href={site.phoneHref} className="btn-primary">
                <Phone className="h-4 w-4" aria-hidden="true" /> Programează-te: {site.phone}
              </a>
              <Link to="/contact#formular" className="btn-ghost-light">
                Cere o programare online <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          {/* Trust bar */}
          <Reveal delay={0.2}>
            <ul className="mt-8 flex max-w-4xl flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/15 pt-5 text-[13.5px] font-semibold text-white/85 md:mt-14 md:gap-x-10 md:gap-y-4 md:pt-7 md:text-[14px]">
              <li className="inline-flex items-center gap-2.5">
                <Star className="h-5 w-5 fill-gold-400 text-gold-400" aria-hidden="true" />
                {site.rating}/5 din {site.reviewCount} de recenzii Google
              </li>
              <li className="inline-flex items-center gap-2.5">
                <Layers className="h-5 w-5 text-teal-300" aria-hidden="true" />
                11 specialități sub același acoperiș
              </li>
              <li className="inline-flex items-center gap-2.5">
                <Microscope className="h-5 w-5 text-teal-300" aria-hidden="true" />
                Endodonție la microscop
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ── 2. Preview servicii ────────────────────────────────────────────── */}
      <section className="section-pad bg-azure-50">
        <div className="container-site">
          <SectionHeading
            eyebrow="Serviciile noastre"
            title="Ce facem cel mai bine"
            intro="Implanturi, coroane din zirconiu, endodonție la microscop, prima vizită a celui mic: unsprezece specialități sub același acoperiș, pe Strada Luceafărului."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3 md:mt-16 lg:gap-8">
            {services.slice(0, 6).map((service, i) => (
              <Reveal key={service.slug} delay={(i % 3) * 0.08} className="h-full">
                <Link
                  to={`/servicii/${service.slug}`}
                  className="group card-surface flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lift"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <h3 className="h-display text-2xl">{service.title}</h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-azure-900/70">
                      {service.short}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-bold text-ember-600">
                      Află mai mult
                      <ArrowRight
                        className="h-4 w-4 transition group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <Link to="/servicii" className="btn-secondary">
              Vezi toate serviciile <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── 3. Preview „Despre" ────────────────────────────────────────────── */}
      <section className="section-pad">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="aspect-[4/5] overflow-hidden rounded-3xl shadow-lift">
              <img
                src="/media/team/echipa-candid.jpg"
                alt="Echipa Smile Boutique râzând într-un moment relaxat din cabinet"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="card-surface absolute -bottom-6 -right-4 flex items-center gap-3.5 p-5 sm:-right-8">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gold-400/20 text-gold-500">
                <Star className="h-6 w-6 fill-gold-400 text-gold-400" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-bold text-azure-950">{site.rating} din 5 pe Google</p>
                <p className="text-[13px] font-medium text-azure-900/70">
                  {site.reviewCount} de recenzii ale pacienților
                </p>
              </div>
            </div>
          </Reveal>

          <div>
            <SectionHeading align="left" eyebrow="Despre noi" title="Bine ai venit la Smile Boutique" />
            <Reveal delay={0.1}>
              <blockquote className="mt-7 border-l-2 border-ember-400 pl-6">
                <p className="font-display text-2xl font-medium leading-snug text-azure-900 md:text-[1.7rem]">
                  „Profesionalism, încredere și empatie!"
                </p>
                <footer className="mt-3 text-sm font-semibold text-azure-900/60">
                  Carmen — recenzie lăsată de o pacientă
                </footer>
              </blockquote>
              <p className="mt-6 text-lg leading-relaxed text-azure-900/70">
                Smile Boutique este clinica dentară fondată de Dr. Cristina Paraschiv în Călărași.
                Echipa noastră este formată din cadre medicale specializate, iar serviciile acoperă
                implantologia, ortodonția, endodonția, pedodonția și estetica dentară.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/echipa" className="btn-secondary">
                  Cunoaște-ne echipa <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── 4. Cazuri clinice ──────────────────────────────────────────────── */}
      <section className="section-pad bg-azure-50">
        <div className="container-site">
          <SectionHeading
            eyebrow="Cazuri clinice"
            title="Rezultate din cabinetul nostru"
            intro="Câteva dintre lucrările realizate la Smile Boutique, așa cum le-am documentat pas cu pas."
          />
          <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-3 lg:gap-8">
            {featuredCases.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08} className="h-full">
                <article className="card-surface flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <div className="aspect-[4/5] overflow-hidden bg-azure-950">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <h3 className="h-display text-2xl">{item.title}</h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-azure-900/70">
                      {item.text}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <p className="mx-auto max-w-2xl text-[14px] text-azure-900/60">
              Fotografiile sunt publicate cu acordul pacienților. Fiecare caz este diferit —
              rezultatul depinde de situația clinică proprie.
            </p>
            <Link to="/cazuri" className="btn-secondary mt-6">
              Vezi toate cazurile <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── 5. Testimoniale preview ────────────────────────────────────────── */}
      <section className="section-pad">
        <div className="container-site">
          <SectionHeading
            eyebrow="Testimoniale"
            title="Ce spun pacienții noștri"
            intro={`${site.rating} din 5 stele, din ${site.reviewCount} de recenzii pe Google. Temele care revin cel mai des: profesionalism, atmosferă caldă și grija pentru fiecare pacient.`}
          />
          <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-3 lg:gap-8">
            {testimonials.slice(0, 3).map((t, i) => (
              <Reveal key={t.text} delay={i * 0.08} className="h-full">
                <figure className="card-surface relative flex h-full flex-col p-7 pt-9 md:p-8 md:pt-10">
                  <span
                    className="pointer-events-none absolute -top-1 left-6 select-none font-display text-[5.5rem] leading-none text-azure-200"
                    aria-hidden="true"
                  >
                    „
                  </span>
                  <GoldStars />
                  <blockquote className="mt-4 flex-1">
                    <p className="leading-relaxed text-azure-900/80">{t.text}</p>
                  </blockquote>
                  <figcaption className="mt-6 border-t border-azure-100 pt-4 text-sm">
                    <span className="font-bold text-azure-950">{t.author}</span>
                    <span className="text-azure-900/70"> · recenzie {t.source}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <Link to="/testimoniale" className="btn-secondary">
              Vezi toate recenziile <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── 6. De ce Smile Boutique ────────────────────────────────────────── */}
      <section className="section-pad bg-azure-50">
        <div className="container-site">
          <SectionHeading
            eyebrow="De ce Smile Boutique"
            title="De ce pacienții ne aleg — și rămân alături de noi"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-6 md:mt-16">
            {whyCards.map((card, i) => (
              <Reveal key={card.title} delay={i * 0.06} className={card.span}>
                <article className="card-surface h-full p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lift md:p-8">
                  <div className={`grid h-12 w-12 place-items-center rounded-2xl ${card.iconClass}`}>
                    <card.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="h-display mt-5 text-2xl">{card.title}</h3>
                  <p className="mt-3 leading-relaxed text-azure-900/70">{card.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. Banda zirconiu monolit ──────────────────────────────────────── */}
      <section className="section-pad">
        <div className="container-site">
          <Reveal>
            <div className="isolate relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-azure-900 via-azure-800 to-azure-950 shadow-lift">
              <div
                className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-azure-500/30 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-teal-500/20 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative grid gap-10 px-7 py-12 md:px-12 md:py-16 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-16 lg:px-16">
                <div>
                  <p className="eyebrow !text-teal-300">Protetică pe zirconiu</p>
                  <h2 className="h-display mt-3 text-4xl !text-white md:text-5xl">
                    Zâmbet rezistent și natural
                  </h2>
                  <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">
                    Lucrările din zirconiu monolit realizate la Smile Boutique îmbină rezistența cu
                    un aspect apropiat de dintele natural. Le folosim atât în zona frontală, cât și
                    în zonele laterale ale arcadelor.
                  </p>
                  <ul className="mt-7 space-y-3.5">
                    {zirconiuBenefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-3 font-semibold text-white">
                        <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-teal-400/25 text-teal-300">
                          <Check className="h-4 w-4" aria-hidden="true" />
                        </span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-9 flex flex-wrap gap-4">
                    <a
                      href={site.phoneHref}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-[14px] font-bold text-azure-900 sm:px-7 sm:py-3.5 sm:text-[15px] shadow-lift transition hover:bg-azure-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.98]"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" /> Programează-ți consultația
                    </a>
                    <Link to="/servicii/protetica-zirconiu" className="btn-ghost-light">
                      Despre protetica pe zirconiu
                    </Link>
                  </div>
                </div>

                <div className="flex flex-col gap-6">
                  <div className="overflow-hidden rounded-3xl border border-white/15 shadow-lift">
                    <img
                      src="/media/cases/zirconiu-monolit.jpg"
                      alt="Lucrare protetică din zirconiu monolit realizată la Smile Boutique"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm md:p-7">
                    <div className="flex items-center gap-3.5">
                      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/15 text-white">
                        <Sparkles className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <p className="font-bold text-white">Și zirconiu stratificat cu ceramică</p>
                    </div>
                    <p className="mt-3.5 leading-relaxed text-white/75">
                      Pentru zona frontală combinăm zirconiul cu ceramica, acolo unde transluciditatea
                      contează cel mai mult. Alegem varianta potrivită împreună, în funcție de dintele
                      tratat.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 8. CTA final ───────────────────────────────────────────────────── */}
      <CTABand />
    </>
  )
}
