import { ClipboardCheck, Layers, ScanLine, Scissors, ShieldCheck, Stethoscope } from 'lucide-react'
import ServiceLayout from '../../components/ServiceLayout'
import Reveal from '../../components/Reveal'
import { doctors } from '../../lib/site'

const interventii = [
  {
    icon: Scissors,
    title: 'Extracții simple',
    text: 'Când un dinte nu mai poate fi salvat, îl scoatem sub anestezie locală, cât mai puțin traumatic pentru os și gingie.',
  },
  {
    icon: Layers,
    title: 'Extracții complexe',
    text: 'Dinți cu rădăcini dificile, resturi radiculare sau situații care cer o abordare chirurgicală, nu doar un clește.',
  },
  {
    icon: ShieldCheck,
    title: 'Pregătirea pentru implant',
    text: 'Intervențiile care creează condițiile potrivite înainte de inserția unui implant, atunci când terenul o cere.',
  },
  {
    icon: Stethoscope,
    title: 'Inserția implanturilor',
    text: 'Etapa chirurgicală a tratamentului implantar — poziționarea implantului în os, documentată în cazurile clinicii.',
  },
]

const etape = [
  {
    numar: '01',
    titlu: 'Consult și radiografie',
    text: 'Nicio intervenție nu începe fără imagine. Radiografia ne arată rădăcinile, osul și raporturile cu structurile din jur.',
  },
  {
    numar: '02',
    titlu: 'Planul, explicat înainte',
    text: 'Îți spunem ce urmează să facem, de ce e nevoie și ce alternative există. Iei decizia după ce ai înțeles, nu înainte.',
  },
  {
    numar: '03',
    titlu: 'Intervenția, sub anestezie locală',
    text: 'Zona se amorțește complet. Vei simți presiune și mișcare, dar nu durere — iar dacă simți ceva, ne oprim și completăm anestezia.',
  },
  {
    numar: '04',
    titlu: 'Vindecarea, cu instrucțiuni clare',
    text: 'Pleci cu recomandări concrete: ce mănânci, ce eviți, cum îngrijești zona și când revii la control.',
  },
]

export default function ChirurgieOrala() {
  const drTofan = doctors.find((d) => d.slug === 'dr-tofan-dan')!

  return (
    <ServiceLayout
      slug="chirurgie-orala"
      metaTitle="Chirurgie orală și maxilo-facială Călărași — Smile Boutique"
      metaDescription="Extracții simple și complexe și intervenții chirurgicale care pregătesc implantul, la Smile Boutique Călărași. Programări: 0724 761 608."
      eyebrow="Chirurgie orală și maxilo-facială"
      title={
        <>
          Chirurgie orală — <span className="text-ember-600">partea de care te temi cel mai mult</span>
        </>
      }
      intro="Extracții simple și complexe, plus intervențiile chirurgicale care pregătesc terenul pentru un implant. Se fac sub anestezie locală, după o radiografie și după ce știi exact ce urmează."
      heroImage="/media/services/radiografie-mare.jpg"
      heroImageAlt="Radiografie dentară folosită în planificarea unei intervenții chirurgicale"
      badge="Fiecare intervenție începe cu o radiografie"
      highlights={[
        'Extracții simple și complexe',
        'Intervenții care pregătesc implantul',
        'Anestezie locală și instrucțiuni clare de vindecare',
      ]}
      ctaTitle="Programează un consult chirurgical"
    >
      {/* Intervenții */}
      <div>
        <Reveal>
          <h2 className="h-display text-3xl md:text-4xl">Ce rezolvăm</h2>
        </Reveal>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {interventii.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <div className="card-surface h-full p-6 transition hover:-translate-y-1">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-azure-100 text-azure-600">
                  <s.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-azure-950">{s.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-azure-900/70">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <p className="mt-6 text-[14.5px] leading-relaxed text-azure-900/60">
            Situația ta poate cere altceva decât cele de mai sus. Vino la un consult și îți spunem concret ce se
            poate face — și ce nu.
          </p>
        </Reveal>
      </div>

      {/* Radiografia */}
      <div className="grid items-center gap-8 md:grid-cols-2">
        <Reveal>
          <img
            src="/media/services/radiografie-mare.jpg"
            alt="Radiografie dentară care arată rădăcinile și osul, folosită înaintea unei intervenții"
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lift"
            loading="lazy"
          />
        </Reveal>
        <Reveal delay={0.1}>
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-100 text-teal-600">
            <ScanLine className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="h-display mt-4 text-3xl md:text-4xl">Imaginea decide, nu impresia</h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-azure-900/75">
            Un dinte care pare simplu de scos poate avea rădăcini curbate sau apropiate de structuri pe care nu ai
            vrea să le atingem. Radiografia ne arată asta înainte, nu în timpul intervenției.
          </p>
          <p className="mt-3.5 text-[15.5px] leading-relaxed text-azure-900/75">
            Radiografiile se fac în clinică, deci nu trebuie să mergi în altă parte între consult și tratament.
          </p>
        </Reveal>
      </div>

      {/* Etape */}
      <div>
        <Reveal>
          <h2 className="h-display text-3xl md:text-4xl">Cum decurge, pas cu pas</h2>
        </Reveal>
        <ol className="mt-8 space-y-4">
          {etape.map((e, i) => (
            <Reveal key={e.numar} delay={i * 0.06}>
              <li className="flex gap-5 rounded-3xl bg-azure-50 p-6 md:p-7">
                <span className="font-display text-3xl font-semibold text-ember-600/50" aria-hidden="true">
                  {e.numar}
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-azure-950">{e.titlu}</h3>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-azure-900/70">{e.text}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>

      {/* Medicul */}
      <Reveal>
        <div className="overflow-hidden rounded-3xl bg-azure-50">
          <div className="grid gap-0 sm:grid-cols-[240px_1fr]">
            <img
              src={drTofan.photo}
              alt="Portret Dr. Tofan Dan, medic specialist în echipa Smile Boutique"
              className="aspect-[3/4] h-full w-full object-cover object-top"
              loading="lazy"
            />
            <div className="flex flex-col justify-center p-7 md:p-9">
              <h2 className="h-display text-3xl">{drTofan.name}</h2>
              <p className="mt-1 text-[13.5px] font-semibold uppercase tracking-wide text-azure-900/50">
                {drTofan.role}
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-azure-900/75">
                Face parte din echipa Smile Boutique și este implicat în intervențiile chirurgicale ale clinicii.
                Lucrează alături de colegii care se ocupă de partea protetică, astfel încât intervenția să fie
                gândită de la început în raport cu lucrarea finală.
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      {/* După intervenție */}
      <Reveal>
        <div className="rounded-3xl border border-azure-100 p-7 md:p-9">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-ember-100 text-ember-600">
            <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="h-display mt-4 text-3xl md:text-4xl">După intervenție</h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-azure-900/75">
            Vindecarea ține în bună măsură de primele zile. Îți dăm recomandări clare pentru alimentație, igienă și
            odihnă, iar dacă apare ceva neașteptat — sângerare care nu se oprește, durere care crește în loc să
            scadă, umflătură care se accentuează — sună-ne. E mai bine să ne întrebi degeaba decât să aștepți.
          </p>
          <p className="mt-3.5 text-[15.5px] leading-relaxed text-azure-900/75">
            Un dinte extras lasă un gol care, în timp, schimbă poziția dinților vecini și volumul osului. De aceea
            discutăm încă de la extracție ce urmează: implant, punte sau altă soluție protetică.
          </p>
        </div>
      </Reveal>
    </ServiceLayout>
  )
}
