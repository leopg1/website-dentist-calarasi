import { HeartHandshake, MapPin, Quote, Star, Stethoscope } from 'lucide-react'
import { doctors, services, site, unnamedTeam } from '../lib/site'
import { usePageMeta } from '../lib/seo'
import CTABand from '../components/CTABand'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import DoctorCard from '../components/despre/DoctorCard'

const heroBadges = [
  { icon: Stethoscope, label: `${services.length} specialități` },
  { icon: MapPin, label: 'Călărași, Str. Luceafărului' },
  { icon: Star, label: `${site.rating}/5 din ${site.reviewCount} de recenzii Google` },
]

export default function Echipa() {
  usePageMeta(
    'Echipa medicală — Smile Boutique Călărași',
    'Dr. Cristina Paraschiv, Dr. Moraru Roxana și Dr. Tofan Dan, alături de echipa de suport a clinicii Smile Boutique din Călărași.'
  )

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-azure-50">
        <div
          className="pointer-events-none absolute -left-40 -top-40 h-[440px] w-[440px] rounded-full bg-azure-200/50 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-ember-200/30 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-site relative py-16 text-center md:py-24">
          <Reveal>
            <p className="eyebrow justify-center">Echipa</p>
            <h1 className="h-display mx-auto mt-3 max-w-3xl text-4xl md:text-[52px]">
              Echipa Smile Boutique
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-azure-900/75">
              Medici și colege care lucrează împreună, în același cabinet din Călărași, pentru ca
              tratamentul tău să nu fie plimbat de la un oraș la altul.
            </p>
            {/* TODO_CLIENT: textul „Despre echipă" de pe Facebook e trunchiat public — de cerut varianta completă. */}
            <figure className="mx-auto mt-8 max-w-xl">
              <Quote className="mx-auto h-4 w-4 text-ember-300" aria-hidden="true" />
              <blockquote className="quote-serif mt-2">
                „Echipa noastră este formată exclusiv din cadre medicale specializate…"
              </blockquote>
              <figcaption className="mt-2 text-[12.5px] font-semibold text-azure-900/70">
                — descrierea echipei, din albumul oficial al clinicii
              </figcaption>
            </figure>
            <ul className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {heroBadges.map((badge) => (
                <li
                  key={badge.label}
                  className="inline-flex items-center gap-2 rounded-full border border-azure-100 bg-white px-4 py-2 text-[13.5px] font-bold text-azure-800 shadow-soft"
                >
                  <badge.icon className="h-4 w-4 text-ember-600" aria-hidden="true" />
                  {badge.label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Medicii cu nume public */}
      <section className="section-pad">
        <div className="container-site">
          <SectionHeading
            align="left"
            eyebrow="Medicii clinicii"
            title="Cine te tratează"
            intro="Fondatoarea clinicii și colegii ei medici. Tratamentele complexe se fac în echipă, așa că e foarte probabil să îi cunoști pe toți."
          />
          <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {doctors.map((doctor, i) => (
              <DoctorCard key={doctor.slug} doctor={doctor} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Colegele fără nume public — prezentate onest, fără CV-uri inventate */}
      <section className="section-pad bg-azure-50">
        <div className="container-site">
          <SectionHeading
            eyebrow="Echipa de suport"
            title="Colegele din spatele fiecărui tratament"
            intro={
              'Ele răspund la telefon, pregătesc instrumentarul, stau lângă medic la fiecare manoperă și au grijă să nu aștepți mai mult decât trebuie. Pacienții le pomenesc în recenzii ca fiind „prietenoase și amabile" — de cele mai multe ori fără să le știe numele. Preferăm să le arătăm chipurile decât să le inventăm o descriere.'
            }
          />

          {/* TODO_CLIENT: nume și roluri de completat */}
          <div className="mx-auto mt-14 grid max-w-4xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {unnamedTeam.map((member, i) => (
              <Reveal key={member.slug} delay={0.08 * i} className="h-full">
                <figure className="group h-full overflow-hidden rounded-3xl bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <div className="relative aspect-[4/5] overflow-hidden bg-azure-100">
                    <img
                      src={member.photo}
                      alt={member.alt}
                      className="h-full w-full object-cover object-top"
                      loading="lazy"
                    />
                    <div
                      className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-azure-950/45 to-transparent"
                      aria-hidden="true"
                    />
                  </div>
                  <figcaption className="flex items-center justify-center gap-2 px-5 py-4 text-[12.5px] font-bold uppercase tracking-[0.16em] text-azure-800/70">
                    <HeartHandshake className="h-4 w-4 text-teal-600" aria-hidden="true" />
                    Echipa Smile Boutique
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.28}>
            <p className="mx-auto mt-10 max-w-2xl text-center text-[14.5px] leading-relaxed text-azure-900/65">
              Le găsești pe toate în clinică, pe Strada Luceafărului. Sună-ne și ți se va răspunde de
              una dintre ele: <a href={site.phoneHref} className="font-bold text-ember-600">{site.phone}</a>.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Atmosfera din clinică */}
      <section className="section-pad">
        <div className="container-site grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <Reveal>
            <img
              src="/media/team/echipa-colaj.jpg"
              alt="Colaj din clinica Smile Boutique: cabinetul și două colege din echipă"
              className="aspect-[3/2] w-full rounded-3xl object-cover shadow-lift"
              loading="lazy"
            />
          </Reveal>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Cum se lucrează aici"
              title="O echipă mică, dar întreagă"
              intro="Sub același acoperiș găsești implantologie, endodonție la microscop, protetică pe zirconiu, ortodonție și stomatologie pentru copii."
            />
            <p className="mt-6 text-[15.5px] leading-relaxed text-azure-900/75">
              Asta înseamnă că un caz complex — igienizare, tratament de canal, implanturi și apoi
              lucrarea protetică — se poate desfășura de la cap la coadă cu aceiași oameni, care își
              cunosc deja pacientul. Nu trimitem dosarul mai departe și nu îți repetăm povestea de
              trei ori.
            </p>
          </div>
        </div>
      </section>

      <CTABand
        title="Vino să ne cunoști personal"
        text="Programează o consultație — te întâmpinăm cu explicații clare, răbdare și un plan de tratament construit pentru tine."
      />
    </>
  )
}
