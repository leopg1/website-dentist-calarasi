import { AlertCircle, Check, Microscope } from 'lucide-react'
import ServiceLayout from '../../components/ServiceLayout'
import Reveal from '../../components/Reveal'

const semne = [
  'Durere intensă sau pulsatilă',
  'Sensibilitate prelungită la cald sau la rece',
  'Umflătură sau abces în dreptul unui dinte',
  'Un dinte care s-a închis la culoare',
  'Carie profundă, ajunsă aproape de nerv',
  'Tratamente de canal mai vechi care dau probleme',
]

const beneficii = [
  'Vedem detalii pe care ochiul liber nu le prinde',
  'Lucrăm mai conservator, păstrând mai mult din dinte',
  'Anatomia complicată a canalelor devine vizibilă',
  'Ai șanse mai bune să îți păstrezi dintele',
]

const etape = [
  {
    title: 'Consultație și radiografie',
    text: 'Radiografia ne arată forma rădăcinilor și cât de departe a ajuns infecția.',
  },
  {
    title: 'Tratamentul de canal',
    text: 'Curățăm și dezinfectăm canalele sub anestezie locală, la microscop, apoi le sigilăm.',
  },
  {
    title: 'Reconstrucția dintelui',
    text: 'Dacă distrucția e mare, dintele se reface cu pivot și reconstrucție de bont.',
  },
  {
    title: 'Coroana și controlul',
    text: 'Peste bontul refăcut punem o coroană, de obicei din zirconiu, și programăm controlul.',
  },
]

export default function EndodontieMicroscop() {
  return (
    <ServiceLayout
      slug="endodontie-microscop"
      metaTitle="Endodonție la microscop Călărași — Smile Boutique"
      metaDescription="Tratamente de canal la microscop la Smile Boutique, Călărași. Precizie acolo unde ochiul liber nu ajunge, ca să îți păstrezi dintele. ☎ 0724 761 608"
      eyebrow="Endodonție la microscop"
      title={
        <>
          Endodonție la microscop — <span className="text-ember-600">ca să îți păstrezi dintele</span>
        </>
      }
      intro="Un tratament de canal făcut cu atenție poate salva un dinte pe care altfel l-ai pierde. La Smile Boutique realizăm tratamente endodontice la microscop: mărirea și lumina ne arată canale și detalii care, cu ochiul liber, rămân pur și simplu invizibile."
      heroImage="/media/clinic/microscop.jpg"
      heroImageAlt="Medic din echipa Smile Boutique lucrând la microscopul operator"
      badge="Tratamente endodontice la microscop"
      highlights={[
        'Tratamente de canal realizate la microscop',
        'Radiografii făcute în clinică, pentru un diagnostic corect',
        'Abordare conservatoare: păstrăm cât mai mult din dintele tău',
        'Reconstrucție și coroană, în același loc',
      ]}
      ctaTitle="Nu te grăbi să scoți dintele — întreabă-ne întâi dacă îl putem salva"
    >
      {/* Când ai nevoie */}
      <Reveal>
        <section aria-labelledby="endo-semne">
          <h2 id="endo-semne" className="h-display text-3xl md:text-4xl">
            Semnele care cer un tratament de canal
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-azure-900/70">
            Dacă recunoști ceva din lista de mai jos, programează o consultație. Diagnosticul se pune
            după examinare și radiografie, nu după simptome.
          </p>
          <ul className="mt-7 grid gap-4 sm:grid-cols-2">
            {semne.map((semn) => (
              <li
                key={semn}
                className="card-surface flex items-center gap-3.5 px-5 py-4 transition duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ember-50 text-ember-600">
                  <AlertCircle className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <span className="text-[15px] font-semibold leading-snug text-azure-950">{semn}</span>
              </li>
            ))}
          </ul>
        </section>
      </Reveal>

      {/* Beneficii + radiografie */}
      <Reveal>
        <section aria-labelledby="endo-beneficii" className="grid items-center gap-8 lg:grid-cols-[1fr_1.1fr]">
          <img
            src="/media/services/radiografie-mare.jpg"
            alt="Radiografie dentară folosită pentru diagnosticul unui tratament de canal la Smile Boutique"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-3xl bg-azure-950 object-cover shadow-lift"
          />
          <div>
            <h2 id="endo-beneficii" className="h-display text-3xl md:text-4xl">
              Ce câștigi când tratăm la microscop
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-azure-900/75">
              Canalele unui dinte sunt înguste, curbate și rareori la fel de la un pacient la altul.
              Microscopul aduce mărire și iluminare exact acolo unde lucrăm — iar asta se vede în rezultat:
            </p>
            <ul className="mt-6 space-y-3.5">
              {beneficii.map((beneficiu) => (
                <li
                  key={beneficiu}
                  className="flex items-center gap-3 rounded-2xl bg-azure-50 px-5 py-3.5"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-600">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-[15px] font-semibold text-azure-950">{beneficiu}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Reveal>

      {/* Caz real: distrucție severă → coroană */}
      <Reveal>
        <section aria-labelledby="endo-caz" className="rounded-3xl bg-azure-50 p-7 md:p-10">
          <h2 id="endo-caz" className="h-display text-3xl md:text-4xl">
            De la un dinte aproape pierdut, la unul funcțional
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-azure-900/70">
            Într-un caz documentat de clinică, am plecat de la un dinte cu distrucție coronară severă și
            i-am redat funcționalitatea și estetica printr-un plan complet de tratament.
          </p>
          <ol className="mt-8 space-y-0">
            {etape.map((etapa, i) => (
              <li key={etapa.title} className="relative flex gap-5 pb-8 last:pb-0">
                {i < etape.length - 1 && (
                  <span
                    className="absolute left-[22px] top-12 h-[calc(100%-3rem)] w-px bg-azure-200"
                    aria-hidden="true"
                  />
                )}
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ember-600 font-display text-xl font-semibold text-white shadow-soft">
                  {i + 1}
                </span>
                <div className="pt-1.5">
                  <h3 className="font-display text-[22px] font-semibold text-azure-950">{etapa.title}</h3>
                  <p className="mt-1.5 max-w-xl text-[15px] leading-relaxed text-azure-900/70">{etapa.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { src: '/media/services/radiografie-1.jpg', alt: 'Radiografie retroalveolară a unui dinte tratat endodontic' },
              { src: '/media/services/radiografie-2.jpg', alt: 'Radiografie retroalveolară cu rădăcinile unui dinte tratat de canal' },
              { src: '/media/services/radiografie-3.jpg', alt: 'Radiografie retroalveolară de control după un tratament de canal' },
            ].map((img) => (
              <img
                key={img.src}
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-2xl bg-azure-950 object-cover shadow-soft"
              />
            ))}
          </div>
          <p className="mt-5 text-[13px] leading-relaxed text-azure-900/70">
            Caz tratat în clinica noastră, publicat cu acordul pacientului. Fiecare dinte se comportă
            diferit, iar rezultatele variază.
          </p>
        </section>
      </Reveal>

      {/* Notă despre microscop */}
      <Reveal>
        <section
          aria-label="Despre tratamentul la microscop"
          className="flex flex-col items-start gap-5 rounded-3xl bg-gradient-to-br from-azure-800 to-azure-950 p-7 text-white shadow-lift sm:flex-row sm:items-center md:p-9"
        >
          <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-teal-300">
            <Microscope className="h-7 w-7" aria-hidden="true" />
          </span>
          <p className="text-[15.5px] leading-relaxed text-white/85">
            <strong className="font-bold text-white">Tratamentele endodontice la microscop</strong> fac
            parte din practica noastră curentă. Împreună cu radiografiile realizate în clinică, ne ajută
            să punem un diagnostic corect și să tratăm cât mai conservator, păstrând cât mai mult din
            dintele natural.
          </p>
        </section>
      </Reveal>
    </ServiceLayout>
  )
}
