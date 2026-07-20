import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown } from 'lucide-react'
import ServiceLayout from '../../components/ServiceLayout'
import Reveal from '../../components/Reveal'

const probleme = [
  {
    title: 'Un singur dinte lipsă',
    text: 'Punem un implant în locul dintelui pierdut, fără să șlefuim dinții vecini sănătoși.',
  },
  {
    title: 'Mai mulți dinți lipsă',
    text: 'Refacem zonele fără dinți cu lucrări protetice fixe, sprijinite pe implanturi.',
  },
  {
    title: 'Reabilitare orală complexă',
    text: 'Combinăm implanturile cu tratamente endodontice, reconstrucții și protetică, într-un singur plan.',
  },
  {
    title: 'Coroane pe implant',
    text: 'Coroane din zirconiu realizate peste implant, gândite să se potrivească natural cu restul arcadei.',
  },
]

const pasi = [
  {
    title: 'Consultație și radiografie',
    text: 'Ne uităm la starea dinților și a osului și îți explicăm, pe imagini, ce opțiuni ai.',
  },
  {
    title: 'Pregătirea terenului',
    text: 'De obicei începem cu igienizarea — detartraj, air-flow și periaj profesional — și cu tratarea dinților care au nevoie.',
  },
  {
    title: 'Inserția implantului',
    text: 'Intervenția se face sub anestezie locală. Urmează perioada de vindecare, în care implantul se integrează în os.',
  },
  {
    title: 'Lucrarea protetică',
    text: 'La final punem coroana sau lucrarea pe implant și o ajustăm până când mușcătura e confortabilă.',
  },
]

const faq = [
  {
    q: 'Doare inserarea unui implant?',
    a: 'Intervenția se face cu anestezie locală, așa că nu simți durere în timpul ei. După, poate apărea un disconfort care se gestionează cu recomandările primite de la medic.',
  },
  {
    q: 'De ce nu e bine să lași un spațiu gol?',
    a: 'În timp, dinții vecini se pot înclina spre spațiul liber, mușcătura se dezechilibrează, iar osul din zona respectivă tinde să se retragă. Cu cât reacționezi mai devreme, cu atât planul e mai simplu.',
  },
  {
    q: 'Cum îngrijesc un implant?',
    a: 'Ca pe un dinte natural, cu periaj corect și ață dentară, plus controalele periodice. Irigatorul oral ajută mult dacă ai implanturi, dar nu înlocuiește periuța și ața dentară.',
  },
  {
    q: 'Pot pune implant dacă îmi lipsesc mai mulți dinți?',
    a: 'Da, în multe situații. Numărul de implanturi și tipul lucrării se stabilesc după consultație și radiografie — nu există o rețetă unică.',
  },
]

export default function Implantologie() {
  return (
    <ServiceLayout
      slug="implantologie"
      metaTitle="Implant dentar Călărași — Smile Boutique"
      metaDescription="Implanturi dentare și lucrări protetice fixe în Călărași, la Smile Boutique. Consultație, radiografie și plan de tratament personalizat. ☎ 0724 761 608"
      eyebrow="Implantologie dentară"
      title={
        <>
          Implant dentar în Călărași — <span className="text-ember-600">îți redăm dinții lipsă</span>
        </>
      }
      intro="Un dinte lipsă nu înseamnă doar un gol în zâmbet. În timp, îți schimbă felul în care mesteci, pune presiune pe dinții vecini și afectează osul din zonă. Implantul este soluția care se apropie cel mai mult de dintele natural — și, la Smile Boutique, vine la pachet cu un plan complet, gândit pentru situația ta."
      heroImage="/media/cases/reabilitare-implanturi-1.jpg"
      heroImageAlt="Caz clinic Smile Boutique: reabilitare orală cu implanturi și coroane din zirconiu, înainte și după"
      badge="Reabilitări orale complexe, într-un singur plan"
      highlights={[
        'De la un singur dinte până la o reabilitare orală completă',
        'Consultație și radiografie înainte de orice decizie',
        'Coroane și lucrări protetice din zirconiu pe implante',
        'Aceeași echipă te însoțește pe tot parcursul tratamentului',
      ]}
      ctaTitle="Programează o consultație de implantologie"
    >
      {/* Ce rezolvăm */}
      <Reveal>
        <section aria-labelledby="implant-rezolvam">
          <h2 id="implant-rezolvam" className="h-display text-3xl md:text-4xl">
            Soluții pentru fiecare dinte lipsă
          </h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            {probleme.map((p, i) => (
              <div
                key={p.title}
                className="card-surface p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="font-display text-3xl font-semibold text-azure-300" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 font-display text-[22px] font-semibold text-azure-950">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-azure-900/70">{p.text}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Procesul în 4 pași */}
      <Reveal>
        <section aria-labelledby="implant-proces" className="rounded-3xl bg-azure-50 p-7 md:p-10">
          <h2 id="implant-proces" className="h-display text-3xl md:text-4xl">
            Drumul tău, pas cu pas
          </h2>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-azure-900/70">
            Etapele de mai jos sunt reperele obișnuite ale unui tratament cu implant. Calendarul exact
            ți-l stabilim împreună, după consultație.
          </p>
          <ol className="mt-8 space-y-0">
            {pasi.map((pas, i) => (
              <li key={pas.title} className="relative flex gap-5 pb-8 last:pb-0">
                {i < pasi.length - 1 && (
                  <span
                    className="absolute left-[22px] top-12 h-[calc(100%-3rem)] w-px bg-azure-200"
                    aria-hidden="true"
                  />
                )}
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ember-600 font-display text-xl font-semibold text-white shadow-soft">
                  {i + 1}
                </span>
                <div className="pt-1.5">
                  <h3 className="font-display text-[22px] font-semibold text-azure-950">{pas.title}</h3>
                  <p className="mt-1.5 max-w-xl text-[15px] leading-relaxed text-azure-900/70">{pas.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </Reveal>

      {/* Caz real documentat */}
      <Reveal>
        <section aria-labelledby="implant-caz" className="grid items-center gap-8 lg:grid-cols-[1fr_1.05fr]">
          <img
            src="/media/cases/reabilitare-implanturi-2.jpg"
            alt="Caz clinic Smile Boutique: arcadă reabilitată cu implanturi și coroane din zirconiu"
            loading="lazy"
            className="aspect-[4/5] w-full rounded-3xl object-cover shadow-lift"
          />
          <div>
            <h2 id="implant-caz" className="h-display text-3xl md:text-4xl">
              Un caz complex de reabilitare orală
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-azure-900/75">
              Implantologia rareori vine singură. Într-unul dintre cazurile documentate de clinică, planul
              a cuprins mai multe etape, împletite într-un singur tratament:
            </p>
            <ul className="mt-6 space-y-3">
              {[
                'Igienizare orală: detartraj, air-flow și periaj profesional',
                'Tratament chirurgical: inserția a 3 implanturi',
                'Tratamente endodontice la microscop',
                'Tratamentul cariilor: reconstrucții din compozit dual',
                'Tratament protetic: coroane din zirconiu și lucrare protetică pe implante',
              ].map((etapa) => (
                <li
                  key={etapa}
                  className="flex items-start gap-3 rounded-2xl bg-azure-50 px-5 py-3.5 text-[15px] font-semibold leading-snug text-azure-950"
                >
                  <span className="mt-1.5 inline-block h-2 w-2 shrink-0 rounded-full bg-ember-600" aria-hidden="true" />
                  {etapa}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[13px] leading-relaxed text-azure-900/70">
              Caz tratat în clinica noastră, publicat cu acordul pacientului. Fiecare situație este
              diferită, iar rezultatele variază de la un pacient la altul.
            </p>
          </div>
        </section>
      </Reveal>

      {/* Bandă întunecată — link cazuri */}
      <Reveal>
        <section
          aria-labelledby="implant-dece"
          className="rounded-3xl bg-gradient-to-br from-azure-800 to-azure-950 p-7 text-white shadow-lift md:p-10"
        >
          <h2 id="implant-dece" className="h-display text-3xl !text-white md:text-4xl">
            Un singur loc pentru tot tratamentul
          </h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-white/80">
            Implantologia, endodonția la microscop și protetica pe zirconiu se fac la Smile Boutique, în
            aceeași clinică din Călărași. Nu trebuie să te plimbi între cabinete și nici să reiei
            povestea de la capăt cu fiecare medic.
          </p>
          <Link
            to="/cazuri"
            className="mt-7 inline-flex items-center gap-2 rounded-full border-2 border-white/40 px-6 py-3 text-[15px] font-bold text-white transition hover:border-white hover:bg-white/10"
          >
            Vezi cazurile înainte/după <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>
      </Reveal>

      {/* FAQ */}
      <Reveal>
        <section aria-labelledby="implant-faq">
          <h2 id="implant-faq" className="h-display text-3xl md:text-4xl">
            Întrebările pe care ni le pui cel mai des
          </h2>
          <div className="mt-7 space-y-4">
            {faq.map((item) => (
              <details key={item.q} className="group card-surface px-6 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-bold text-azure-950 [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-azure-50 text-ember-600 transition group-open:rotate-180">
                    <ChevronDown className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-azure-900/70">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </Reveal>
    </ServiceLayout>
  )
}
