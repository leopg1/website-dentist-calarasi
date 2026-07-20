import { Baby, ChevronDown, Smile, Utensils } from 'lucide-react'
import ServiceLayout from '../../components/ServiceLayout'
import Reveal from '../../components/Reveal'

const situatii = [
  'Dinți înghesuiți sau suprapuși',
  'Spații între dinți',
  'Dinți frontali ieșiți în afară',
  'Mușcătură care nu se închide corect',
  'Un dinte care nu a erupt în poziția lui',
  'Linia mediană deviată',
]

const pasi = [
  {
    title: 'Consultația ortodontică',
    text: 'Ne uităm la dinți, la mușcătură și la felul în care se închid arcadele, și ascultăm ce te deranjează.',
  },
  {
    title: 'Radiografie și înregistrări',
    text: 'Radiografia arată ce se întâmplă sub gingie: pozițiile rădăcinilor și dinții care nu au erupt încă.',
  },
  {
    title: 'Planul de tratament',
    text: 'Îți explicăm ce se poate corecta, ce tip de aparat ți se potrivește și la ce să te aștepți pe parcurs.',
  },
  {
    title: 'Tratamentul activ',
    text: 'Dinții se mută treptat, controlat. Vii la ajustări periodice, iar noi urmărim evoluția la fiecare vizită.',
  },
  {
    title: 'Contenția',
    text: 'După ce dinții ajung în poziția dorită, urmează etapa care păstrează rezultatul pe termen lung.',
  },
]

const motive = [
  {
    icon: Smile,
    title: 'Dinți mai ușor de curățat',
    text: 'Dinții aliniați au mai puține zone ascunse unde se strâng placa bacteriană și tartrul.',
  },
  {
    icon: Utensils,
    title: 'O mușcătură echilibrată',
    text: 'Când arcadele se închid corect, forța de mestecare se distribuie uniform pe toți dinții.',
  },
  {
    icon: Baby,
    title: 'Pentru copii și adulți',
    text: 'La copii urmărim creșterea și intervenim la momentul potrivit. La adulți, dinții se pot alinia la orice vârstă, dacă gingiile și osul o permit.',
  },
]

const faq = [
  {
    q: 'De la ce vârstă e bine să vină copilul la un consult ortodontic?',
    a: 'Cu cât mai devreme, cu atât mai bine — o evaluare din copilărie ne lasă să urmărim creșterea și să intervenim la momentul potrivit, dacă e nevoie. Momentul concret pentru fiecare copil se stabilește la consultație.',
  },
  {
    q: 'Sunt prea mare pentru un aparat dentar?',
    a: 'Nu. Dinții se pot mișca la orice vârstă, atâta timp cât gingiile și osul care îi susțin sunt sănătoase. De aceea, la adulți, tratamentul ortodontic începe adesea cu o verificare parodontală.',
  },
  {
    q: 'Ce fac înainte de a începe tratamentul ortodontic?',
    a: 'De obicei rezolvăm întâi partea de bază: igienizare, cariile existente și eventualele probleme ale gingiilor. Dinții se mută mai bine într-o gură sănătoasă.',
  },
  {
    q: 'Ce se întâmplă după ce se termină tratamentul?',
    a: 'Urmează contenția — etapa în care rezultatul se stabilizează. Fără ea, dinții au tendința să revină spre poziția inițială.',
  },
]

export default function Ortodontie() {
  return (
    <ServiceLayout
      slug="ortodontie"
      metaTitle="Ortodonție și aparat dentar Călărași — Smile Boutique"
      metaDescription="Ortodonție la Smile Boutique, Călărași: alinierea dinților și corectarea mușcăturii, pentru copii și adulți. Consultație și plan personalizat. ☎ 0724 761 608"
      eyebrow="Ortodonție"
      title={
        <>
          Ortodonție — <span className="text-ember-600">dinți aliniați, mușcătură corectă</span>
        </>
      }
      intro="Ortodonția nu ține doar de estetică. Dinții înghesuiți se curăță mai greu, iar o mușcătură dezechilibrată încarcă inegal dinții și articulația. La Smile Boutique pornim de la o consultație și o radiografie, iar planul de tratament îl construim pe situația ta — fie că ești adult sau vii cu cel mic."
      heroImage="/media/services/ortodontie.jpg"
      heroImageAlt="Tânără cu aparat dentar ortodontic"
      badge="Ortodonție pentru copii și adulți"
      highlights={[
        'Alinierea dinților și corectarea mușcăturii',
        'Consultație și radiografie înainte de orice plan',
        'Tratament pentru copii și pentru adulți',
        'Controale periodice pe tot parcursul tratamentului',
      ]}
      ctaTitle="Vino la o consultație ortodontică"
    >
      {/* TODO_CLIENT: confirmați ce tipuri de aparate ortodontice oferă clinica (fixe metalice/ceramice, mobilizabile, aligneri) — până atunci pagina rămâne formulată generic, fără a numi tipuri de aparate sau mărci */}

      {/* Ce corectăm */}
      <Reveal>
        <section aria-labelledby="orto-situatii">
          <h2 id="orto-situatii" className="h-display text-3xl md:text-4xl">
            Ce poate corecta un tratament ortodontic
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-azure-900/70">
            Situațiile de mai jos sunt printre cele mai frecvente motive pentru care oamenii ajung la
            ortodont. Ce anume se poate corecta în cazul tău vedem la consultație.
          </p>
          <ul className="mt-7 grid gap-4 sm:grid-cols-2">
            {situatii.map((situatie) => (
              <li
                key={situatie}
                className="card-surface flex items-center gap-3.5 px-5 py-4 transition duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ember-50 text-ember-600">
                  <Smile className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <span className="text-[15px] font-semibold leading-snug text-azure-950">{situatie}</span>
              </li>
            ))}
          </ul>
        </section>
      </Reveal>

      {/* Etapele tratamentului */}
      <Reveal>
        <section aria-labelledby="orto-proces" className="rounded-3xl bg-azure-50 p-7 md:p-10">
          <h2 id="orto-proces" className="h-display text-3xl md:text-4xl">
            Cum decurge un tratament ortodontic
          </h2>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-azure-900/70">
            Etapele de mai jos sunt reperele obișnuite ale unui tratament. Tipul de aparat și ritmul
            vizitelor se stabilesc de la caz la caz.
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

      {/* De ce contează */}
      <Reveal>
        <section aria-labelledby="orto-motive">
          <h2 id="orto-motive" className="h-display text-3xl md:text-4xl">
            Dincolo de estetică
          </h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-3">
            {motive.map((motiv) => (
              <div
                key={motiv.title}
                className="card-surface p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-azure-50 text-azure-600">
                  <motiv.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-[21px] font-semibold text-azure-950">{motiv.title}</h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-azure-900/70">{motiv.text}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Bandă întunecată */}
      <Reveal>
        <section
          aria-labelledby="orto-consult"
          className="rounded-3xl bg-gradient-to-br from-azure-800 to-azure-950 p-7 text-white shadow-lift md:p-10"
        >
          <h2 id="orto-consult" className="h-display text-3xl !text-white md:text-4xl">
            Totul începe cu o consultație
          </h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-white/80">
            Nu există un tratament ortodontic valabil pentru toată lumea. Vino la o consultație, ne uităm
            împreună la radiografie și îți spunem clar ce se poate corecta, în ce ordine și ce presupune
            fiecare etapă. Fără promisiuni pe care nu le putem susține.
          </p>
        </section>
      </Reveal>

      {/* FAQ */}
      <Reveal>
        <section aria-labelledby="orto-faq">
          <h2 id="orto-faq" className="h-display text-3xl md:text-4xl">
            Întrebări frecvente despre ortodonție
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
