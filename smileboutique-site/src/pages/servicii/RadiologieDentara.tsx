import { Eye, MapPin, Route, ScanLine, ShieldCheck } from 'lucide-react'
import ServiceLayout from '../../components/ServiceLayout'
import Reveal from '../../components/Reveal'
import { doctors } from '../../lib/site'

const beneficii = [
  {
    icon: MapPin,
    title: 'Totul într-un singur loc',
    text: 'Radiografia se face în clinică, în timpul consultației — fără drumuri la alt centru și fără o programare în plus.',
  },
  {
    icon: Eye,
    title: 'Vezi și tu ce vedem noi',
    text: 'Îți arătăm imaginea și îți explicăm ce înseamnă. Deciziile de tratament devin mult mai ușor de înțeles.',
  },
  {
    icon: Route,
    title: 'Un plan bazat pe fapte',
    text: 'Sub smalț nu se poate ghici. Imaginea arată ce se întâmplă la rădăcină, în os și între dinți.',
  },
]

const cand = [
  {
    titlu: 'Înainte de un tratament de canal',
    text: 'Ne arată numărul și forma canalelor, lungimea rădăcinii și starea zonei de la vârful ei.',
  },
  {
    titlu: 'Înainte de o extracție sau de un implant',
    text: 'Vedem osul, rădăcinile și raporturile cu structurile din jur — de aici pornește planul chirurgical.',
  },
  {
    titlu: 'Când o carie nu se vede direct',
    text: 'Cariile dintre dinți sau cele de sub o lucrare veche scapă frecvent examinării vizuale.',
  },
  {
    titlu: 'Pentru verificarea unei lucrări existente',
    text: 'Ne spune dacă o obturație de canal, un pivot sau o coroană mai stau bine în timp.',
  },
]

const galerie = [
  {
    src: '/media/services/radiografie-1.jpg',
    alt: 'Radiografie retroalveolară realizată în clinica Smile Boutique',
  },
  {
    src: '/media/services/radiografie-2.jpg',
    alt: 'Radiografie dentară care arată rădăcina și osul din jurul unui dinte tratat',
  },
  {
    src: '/media/services/radiografie-3.jpg',
    alt: 'Radiografie dentară folosită pentru verificarea unui tratament endodontic',
  },
]

export default function RadiologieDentara() {
  const drParaschiv = doctors.find((d) => d.slug === 'dr-cristina-paraschiv')!

  return (
    <ServiceLayout
      slug="radiologie-dentara"
      metaTitle="Radiologie dentară Călărași — radiografii în clinică | Smile Boutique"
      metaDescription="Radiografii dentare realizate în clinică, la Smile Boutique Călărași: diagnostic corect fără drumuri în plus. Programări: 0724 761 608."
      eyebrow="Radiologie dentară"
      title={
        <>
          Radiologie dentară — <span className="text-ember-600">diagnosticul începe cu imaginea</span>
        </>
      }
      intro="Cea mai mare parte a unui dinte nu se vede cu ochiul liber. Radiografia arată rădăcina, osul din jurul ei și zonele dintre dinți — adică exact locurile unde încep majoritatea problemelor."
      heroImage="/media/services/radiografie-1.jpg"
      heroImageAlt="Radiografie retroalveolară realizată în clinica Smile Boutique"
      badge="Radiografiile se fac aici, în clinică"
      highlights={[
        'Radiografii realizate în clinică, la consult',
        'Îți explicăm pe imagine ce am găsit',
        'Baza oricărui plan endodontic sau chirurgical',
      ]}
      ctaTitle="Vino la un consult cu radiografie"
    >
      {/* De ce contează */}
      <div className="grid items-center gap-8 md:grid-cols-2">
        <Reveal>
          <img
            src="/media/services/radiografie-mare.jpg"
            alt="Radiografie dentară pe care se văd rădăcinile dinților și osul din jurul lor"
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lift"
            loading="lazy"
          />
        </Reveal>
        <Reveal delay={0.1}>
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-azure-100 text-azure-600">
            <ScanLine className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="h-display mt-4 text-3xl md:text-4xl">Ce nu se vede la consultul obișnuit</h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-azure-900/75">
            Un dinte are aproximativ două treimi din el sub gingie. Infecțiile de la vârful rădăcinii, pierderea de
            os, cariile ascunse între dinți sau sub o lucrare veche — toate se manifestă acolo unde privirea nu
            ajunge.
          </p>
          <p className="mt-3.5 text-[15.5px] leading-relaxed text-azure-900/75">
            De aceea radiografia nu e o formalitate. Este documentul pe baza căruia se ia decizia: salvăm dintele
            sau nu, e nevoie de tratament de canal sau doar de o obturație, se poate pune un implant sau nu.
          </p>
        </Reveal>
      </div>

      {/* Când se face */}
      <div>
        <Reveal>
          <h2 className="h-display text-3xl md:text-4xl">Când avem nevoie de o radiografie</h2>
        </Reveal>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {cand.map((c, i) => (
            <Reveal key={c.titlu} delay={i * 0.06}>
              <div className="card-surface h-full p-6 transition hover:-translate-y-1">
                <h3 className="font-display text-xl font-semibold text-azure-950">{c.titlu}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-azure-900/70">{c.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Galerie radiografii */}
      <div>
        <Reveal>
          <h2 className="h-display text-3xl md:text-4xl">Cum arată o radiografie dentară</h2>
          <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-azure-900/75">
            Imagini din arhiva clinicii. Pentru ochiul antrenat, fiecare nuanță de gri spune ceva: densitatea
            osului, conturul rădăcinii, o zonă mai închisă acolo unde ar trebui să fie os sănătos.
          </p>
        </Reveal>
        <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {galerie.map((g, i) => (
            <Reveal key={g.src} delay={i * 0.08}>
              <img
                src={g.src}
                alt={g.alt}
                className="aspect-square w-full rounded-2xl bg-azure-950 object-contain p-2 shadow-soft"
                loading="lazy"
              />
            </Reveal>
          ))}
        </div>
      </div>

      {/* Beneficii */}
      <Reveal>
        <div className="rounded-3xl bg-azure-50 p-7 md:p-9">
          <h2 className="h-display text-3xl md:text-4xl">De ce contează că se face aici</h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-3">
            {beneficii.map((b) => (
              <div key={b.title} className="rounded-2xl bg-white p-5 shadow-soft transition hover:-translate-y-1">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-ember-100 text-ember-600">
                  <b.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-3.5 font-display text-lg font-semibold text-azure-950">{b.title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-azure-900/70">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Cine interpretează */}
      <Reveal>
        <div className="rounded-3xl border border-azure-100 p-7 md:p-9">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-100 text-teal-600">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="h-display mt-4 text-3xl md:text-4xl">Cine citește imaginea</h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-azure-900/75">
            Radiologia dentară se numără printre competențele {drParaschiv.name}, fondatoarea clinicii. O
            radiografie făcută și interpretată de medicul care te tratează înseamnă că nu se pierde nimic pe drum
            între diagnostic și plan.
          </p>
          <p className="mt-3.5 text-[15.5px] leading-relaxed text-azure-900/75">
            Spune-ne dacă ești însărcinată sau dacă ai făcut recent alte investigații radiologice — le luăm în
            calcul înainte de orice expunere.
          </p>
        </div>
      </Reveal>

      {/* TODO_CLIENT: confirmați tipul aparaturii radiologice din dotare (analogic / digital, panoramic, CBCT) */}
    </ServiceLayout>
  )
}
