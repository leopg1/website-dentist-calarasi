import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import ServiceLayout from '../../components/ServiceLayout'
import Reveal from '../../components/Reveal'

const serviciiIncluse = [
  'Fațete din ceramică',
  'Coroane din zirconiu și ceramică',
  'Punți zirconiu + ceramică',
  'Transformări complete de zâmbet',
  'Refacerea formei și a proporțiilor',
  'Corectarea aspectului dinților frontali',
]

const pasi = [
  {
    title: 'Consultație și analiza zâmbetului',
    text: 'Ne uităm la forma, culoarea și poziția dinților tăi, dar și la felul în care se așază pe chipul tău.',
  },
  {
    title: 'Pregătirea dinților',
    text: 'Înainte de partea estetică rezolvăm ce e de rezolvat: igienizare, carii, gingii sănătoase.',
  },
  {
    title: 'Planul de tratament',
    text: 'Alegem împreună soluția — fațete, coroane sau punți — și stabilim câți dinți intră în lucrare.',
  },
  {
    title: 'Lucrarea finală și controlul',
    text: 'Aplicăm lucrarea, ajustăm mușcătura și rămânem cu tine pentru controalele care urmează.',
  },
]

export default function EsteticaDentara() {
  return (
    <ServiceLayout
      slug="estetica-dentara"
      metaTitle="Fațete dentare & estetică dentară Călărași — Smile Boutique"
      metaDescription="Fațete din ceramică, coroane și punți din zirconiu, transformări complete de zâmbet la Smile Boutique, Călărași. Vezi cazuri reale înainte/după."
      eyebrow="Estetică dentară"
      title={
        <>
          Estetică dentară — <span className="text-ember-600">un zâmbet armonios și natural</span>
        </>
      }
      intro="„A confident smile is priceless.” Un zâmbet frumos nu înseamnă doar dinți albi, ci echilibru între formă, culoare și proporții. La Smile Boutique construim asta cu fațete din ceramică, coroane și punți din zirconiu — lucrări personalizate, adaptate fiecărui pacient."
      heroImage="/media/cases/fatete-ceramica-punte.jpg"
      heroImageAlt="Caz clinic Smile Boutique: fațete din ceramică pe incisivii centrali, înainte și după"
      badge="A confident smile is priceless."
      highlights={[
        'Fațete din ceramică pe dinții frontali',
        'Coroane și punți din zirconiu + ceramică',
        'Transformări complete de zâmbet',
        'Lucrări personalizate, pentru un rezultat natural',
      ]}
      ctaTitle="Vino la o consultație de estetică dentară"
    >
      {/* Servicii incluse */}
      <Reveal>
        <section aria-labelledby="estetica-servicii">
          <h2 id="estetica-servicii" className="h-display text-3xl md:text-4xl">
            Tot ce înseamnă un zâmbet armonios
          </h2>
          <ul className="mt-7 grid gap-4 sm:grid-cols-2">
            {serviciiIncluse.map((serviciu) => (
              <li
                key={serviciu}
                className="card-surface flex items-center gap-3.5 px-5 py-4 transition duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ember-50 text-ember-600">
                  <Sparkles className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <span className="text-[15.5px] font-semibold text-azure-950">{serviciu}</span>
              </li>
            ))}
          </ul>
        </section>
      </Reveal>

      {/* Caz real — fațete + coroană + punte */}
      <Reveal>
        <section aria-labelledby="estetica-caz" className="grid items-center gap-8 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <h2 id="estetica-caz" className="h-display text-3xl md:text-4xl">
              O transformare, mai multe soluții
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-azure-900/75">
              Rareori un zâmbet se rezolvă cu o singură procedură. Într-un caz documentat de clinică,
              rezultatul a venit din combinarea a trei lucrări diferite, potrivite fiecărui dinte în parte:
            </p>
            <ul className="mt-6 space-y-3">
              {[
                'Fațete din ceramică pe incisivii centrali',
                'Coroană zirconiu + ceramică pe incisivul lateral',
                'Punte zirconiu + ceramică pe canin și premolar',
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
              Caz tratat în clinica noastră, publicat cu acordul pacientului. Rezultatele diferă de la un
              pacient la altul.
            </p>
          </div>
          <img
            src="/media/cases/before-after-frontali.jpg"
            alt="Caz clinic Smile Boutique: dinții frontali înainte și după lucrarea estetică"
            loading="lazy"
            className="aspect-[4/5] w-full rounded-3xl object-cover shadow-lift"
          />
        </section>
      </Reveal>

      {/* Cum lucrăm */}
      <Reveal>
        <section aria-labelledby="estetica-proces" className="rounded-3xl bg-azure-50 p-7 md:p-10">
          <h2 id="estetica-proces" className="h-display text-3xl md:text-4xl">
            Patru pași până la zâmbetul final
          </h2>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-azure-900/70">
            Etapele generale ale unui tratament estetic. Ce se potrivește în cazul tău stabilim împreună,
            la consultație.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {pasi.map((pas, i) => (
              <div key={pas.title} className="rounded-3xl bg-white p-6 shadow-soft">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-azure-100 font-display text-lg font-semibold text-azure-700">
                  {i + 1}
                </span>
                <h3 className="mt-3 font-display text-[21px] font-semibold text-azure-950">{pas.title}</h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-azure-900/70">{pas.text}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Hollywood Smile — bandă întunecată */}
      <Reveal>
        <section
          aria-labelledby="estetica-hollywood"
          className="grid items-center gap-8 overflow-hidden rounded-3xl bg-azure-950 p-7 text-white shadow-lift md:grid-cols-[minmax(0,300px)_1fr] md:p-10"
        >
          <img
            src="/media/cases/hollywood-smile-zirconiu.jpg"
            alt="Caz clinic Smile Boutique: Hollywood Smile cu lucrare protetică din zirconiu pe șase dinți, înainte și după"
            loading="lazy"
            className="mx-auto aspect-[4/5] w-full max-w-[300px] rounded-3xl object-cover shadow-lift"
          />
          <div>
            <h2 id="estetica-hollywood" className="h-display text-3xl !text-white md:text-4xl">
              Hollywood Smile: transformare completă
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-white/80">
              O lucrare protetică din zirconiu pe șase dinți frontali poate schimba tot echilibrul unui
              zâmbet: aliniere, formă și proporții gândite împreună, nu dinte cu dinte. Rezultatul rămâne
              natural pentru că plecăm de la trăsăturile tale, nu de la un șablon.
            </p>
            <Link to="/cazuri" className="btn-primary mt-7">
              Vezi cazurile înainte/după <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <p className="mt-4 text-[13px] text-white/55">
              Cazuri tratate în clinica noastră, publicate cu acordul pacienților.
            </p>
          </div>
        </section>
      </Reveal>
    </ServiceLayout>
  )
}
