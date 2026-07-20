import { Link } from 'react-router-dom'
import {
  ArrowRight,
  HeartHandshake,
  MapPin,
  MessagesSquare,
  Microscope,
  Phone,
  Quote,
  ShieldCheck,
  Sparkles,
  Wallet,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { services, site, stats } from '../lib/site'
import { usePageMeta } from '../lib/seo'
import CTABand from '../components/CTABand'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'

type Value = { icon: LucideIcon; title: string; text: string }

/**
 * Valorile sunt deduse din temele recurente ale recenziilor publice (profesionalism,
 * atenție pentru fiecare pacient, atmosferă caldă, gestionarea durerii, prețuri
 * accesibile) — material real, nu promisiuni inventate.
 */
const values: Value[] = [
  {
    icon: Sparkles,
    title: 'Profesionalism, la fiecare lucrare',
    text: 'Cuvântul care revine cel mai des în recenziile pacienților este „profesionalism". Îl luăm ca pe un standard de păstrat, nu ca pe un compliment.',
  },
  {
    icon: MessagesSquare,
    title: 'Atenție pentru fiecare pacient',
    text: 'Nu tratăm dinți, ci oameni. Îți explicăm ce vedem, ce opțiuni ai și ce urmează — pe înțelesul tău, fără să te grăbim.',
  },
  {
    icon: HeartHandshake,
    title: 'O atmosferă în care te simți bine',
    text: 'Pacienții ne descriu constant echipa ca fiind prietenoasă și amabilă. E felul nostru firesc de a lucra și ține de la prima programare până la ultimul control.',
  },
  {
    icon: ShieldCheck,
    title: 'Grijă pentru confortul tău',
    text: 'Teama de durere e cel mai frecvent motiv pentru care o vizită se amână. Lucrăm calm și atent tocmai ca vizita să fie mai ușoară decât te aștepți.',
  },
  {
    icon: Wallet,
    title: 'Corectitudine în costuri',
    text: '„Profesioniști la prețuri foarte bune" — așa ne descriu pacienții. Afli costul planului tău înainte să începem, nu pe parcurs.',
  },
]

const firstVisit = [
  {
    title: 'Ne cunoaștem, fără grabă',
    text: 'Discutăm ce te aduce la noi, ce te-a deranjat până acum și ce ți-ai dori să schimbi. Apoi îți examinăm atent dinții și gingiile.',
  },
  {
    title: 'Vedem exact situația',
    text: 'Avem radiologie dentară în clinică, așa că imaginile necesare diagnosticului se fac pe loc, fără drumuri în plus.',
  },
  {
    title: 'Pleci cu un plan clar',
    text: 'Îți explicăm opțiunile fără jargon medical și stabilim împreună etapele tratamentului, în ordinea care are sens pentru tine.',
  },
]

export default function Despre() {
  usePageMeta(
    'Despre noi — Smile Boutique, clinică dentară în Călărași',
    'Smile Boutique este clinica dentară fondată și condusă de Dr. Cristina Paraschiv, pe Strada Luceafărului din Călărași: 11 specialități și 4,8★ din 89 de recenzii Google.'
  )

  return (
    <>
      {/* Hero: bloc tipografic + colajul clinicii */}
      <section className="relative overflow-hidden bg-azure-50">
        <div
          className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-azure-200/50 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-teal-200/40 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-site relative py-14 md:py-20">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">Despre noi</p>
            <h1 className="h-display mt-3 text-4xl md:text-[52px]">Despre Smile Boutique</h1>
            <p className="mt-6 text-lg leading-relaxed text-azure-900/75">
              Smile Boutique este o clinică dentară din Călărași, de pe Strada Luceafărului, fondată
              și condusă de <strong className="font-bold">Dr. Cristina Paraschiv</strong>. Aici găsești
              sub același acoperiș {services.length} specialități — de la stomatologia de zi cu zi
              până la implantologie, protetică pe zirconiu și endodonție la microscop.
            </p>
            <p className="mt-4 text-[15.5px] leading-relaxed text-azure-900/70">
              Clinica își descrie singură activitatea scurt și direct, iar noi nu avem ce adăuga:
            </p>
            <figure className="mt-5 border-l-2 border-ember-300 pl-5">
              <Quote className="h-4 w-4 text-ember-300" aria-hidden="true" />
              <blockquote className="quote-serif mt-1.5">
                „SmileBoutique — servicii complete de implantologie, ortodonție, endodonție,
                pedodonție și estetică."
              </blockquote>
              <figcaption className="mt-2 text-[12.5px] font-semibold text-azure-900/70">
                — descrierea oficială a clinicii
              </figcaption>
            </figure>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link to="/echipa" className="btn-primary">
                Cunoaște echipa <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a href={site.phoneHref} className="btn-secondary">
                <Phone className="h-4 w-4" aria-hidden="true" /> Programează-te: {site.phone}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="mt-12">
            <img
              src="/media/clinic/hero-colaj.jpg"
              alt="Colaj Smile Boutique: echipa clinicii, logo-ul de pe perete, medic lucrând la microscop și cabinetul stomatologic"
              className="aspect-[21/9] w-full rounded-3xl object-cover shadow-lift"
              loading="eager"
            />
          </Reveal>
        </div>
      </section>

      {/* Povestea clinicii + portretul fondatoarei */}
      <section className="section-pad">
        <div className="container-site grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Povestea noastră"
              title="O clinică construită în jurul unui singur medic — și al echipei din jurul lui"
              intro={`Numele fondatoarei stă și pe firma clinicii, și în semnătura fiecărei lucrări: „${site.name} ${site.signature}".`}
            />
            <div className="mt-8 space-y-4 text-[15.5px] leading-relaxed text-azure-900/75">
              <p>
                Competențele fondatoarei acoperă implantologia, endodonția, estetica dentară,
                radiologia și pedodonția — practic tot drumul unui pacient, de la primul consult
                până la lucrarea finală. În jurul ei s-a format o echipă medicală care ține clinica
                deschisă pe toate cele {services.length} specialități, fără ca tu să fii trimis
                dintr-un oraș în altul pentru o etapă de tratament.
              </p>
              <p>
                Restul poveștii îl scriu pacienții: {site.rating} din 5 stele, din{' '}
                {site.reviewCount} de recenzii pe Google, și aproape 2.400 de oameni care urmăresc
                clinica pe Facebook. Sunt cifre mici pentru un oraș mare și foarte mari pentru
                Călărași.
              </p>
              <p className="font-display text-xl text-azure-950">„{site.taglineEn}"</p>
            </div>
          </div>
          <Reveal delay={0.12}>
            <img
              src="/media/team/dr-cristina-paraschiv.jpg"
              alt="Dr. Cristina Paraschiv, fondatoarea clinicii Smile Boutique din Călărași — portret oficial"
              className="aspect-[4/5] w-full rounded-3xl object-cover object-top shadow-lift"
              loading="lazy"
            />
          </Reveal>
        </div>
      </section>

      {/* Valorile, deduse din recenzii */}
      <section className="section-pad bg-azure-50">
        <div className="container-site grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <Reveal className="order-last lg:order-first">
            <img
              src="/media/team/echipa-candid.jpg"
              alt="Echipa Smile Boutique râzând într-un moment relaxat din cabinet"
              className="aspect-[3/4] w-full rounded-3xl object-cover shadow-lift sm:aspect-[4/3] lg:aspect-[3/4]"
              loading="lazy"
            />
          </Reveal>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Ce ne definește"
              title="Valorile noastre, spuse de pacienți"
              intro="Nu ne-am inventat un manifest. Le-am citit pe cele 89 de recenzii și am scris ce se repetă în ele."
            />
            <ul className="mt-10 space-y-7">
              {values.map((value, i) => (
                <Reveal key={value.title} delay={0.05 * i}>
                  <li className="flex items-start gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-azure-600 shadow-soft">
                      <value.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-[16px] font-bold text-azure-950">{value.title}</h3>
                      <p className="mt-1 text-[14.5px] leading-relaxed text-azure-900/70">
                        {value.text}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Prima vizită */}
      <section className="relative overflow-hidden bg-azure-950">
        <div
          className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-azure-600/30 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-40 -right-24 h-96 w-96 rounded-full bg-teal-400/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-site section-pad relative grid items-center gap-12 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-20">
          <Reveal>
            <img
              src="/media/clinic/cabinet-unit-dentar.jpg"
              alt="Cabinetul Smile Boutique cu unit dentar, pregătit pentru o consultație"
              className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lift ring-1 ring-white/15"
              loading="lazy"
            />
          </Reveal>
          <div>
            <SectionHeading
              align="left"
              light
              eyebrow="Prima vizită"
              title="Cum decurge o consultație"
              intro="Trei pași simpli, fără grabă și fără termeni complicați. Iată la ce să te aștepți când intri prima dată pe ușa clinicii."
            />
            <ol className="mt-9 space-y-6">
              {firstVisit.map((step, i) => (
                <Reveal key={step.title} delay={0.08 * i}>
                  <li className="flex items-start gap-5">
                    <span
                      className="font-display inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 text-lg font-semibold text-teal-300"
                      aria-hidden="true"
                    >
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-[16.5px] font-bold text-white">{step.title}</h3>
                      <p className="mt-1 text-[14.5px] leading-relaxed text-white/70">{step.text}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
            <Reveal delay={0.25}>
              <div className="mt-10 flex flex-wrap gap-3.5">
                <a href={site.phoneHref} className="btn-primary">
                  <Phone className="h-4 w-4" aria-hidden="true" /> Programează-te: {site.phone}
                </a>
                <Link to="/servicii" className="btn-ghost-light">
                  Vezi toate serviciile
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Cifre verificabile */}
      <section className="section-pad">
        <div className="container-site">
          <SectionHeading
            eyebrow="Pe scurt"
            title="Smile Boutique în câteva cifre"
            intro="Doar lucruri verificabile public — nimic rotunjit în sus."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={0.07 * i} className="h-full">
                <div className="card-surface flex h-full flex-col items-center p-8 text-center transition hover:-translate-y-1">
                  <p className="font-display text-4xl font-semibold text-azure-950">{stat.value}</p>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-azure-900/70">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[14.5px] font-medium text-azure-900/70">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-ember-600" aria-hidden="true" /> {site.address}
              </span>
              <span className="inline-flex items-center gap-2">
                <Microscope className="h-4 w-4 text-teal-600" aria-hidden="true" /> Endodonție la
                microscop
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand
        title="Ne-ai citit povestea. Hai să o începem și pe a ta."
        text="O programare telefonică durează un minut — restul îl facem noi."
      />
    </>
  )
}
