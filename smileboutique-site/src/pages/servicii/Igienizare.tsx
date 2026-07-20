import { Droplets, HeartHandshake, Sparkles, Waves, Wind } from 'lucide-react'
import ServiceLayout from '../../components/ServiceLayout'
import Reveal from '../../components/Reveal'

const include = [
  {
    icon: Waves,
    title: 'Detartraj',
    text: 'Îndepărtăm tartrul de pe dinți și de la marginea gingiei — depunerea pe care periuța nu o mai poate desface.',
  },
  {
    icon: Wind,
    title: 'Air-flow',
    text: 'Un jet fin de aer, apă și pulbere care ridică pigmentul lăsat de cafea, ceai sau tutun.',
  },
  {
    icon: Sparkles,
    title: 'Periaj profesional',
    text: 'Lustruim suprafețele dentare la final. Pe un smalț neted, placa bacteriană se reașază mai greu.',
  },
  {
    icon: HeartHandshake,
    title: 'Recomandări pentru acasă',
    text: 'Îți arătăm unde rămâne placa la tine și ce accesorii merită să folosești — nu sfaturi generice.',
  },
]

const deCe = [
  {
    titlu: 'Placa bacteriană se transformă în tartru',
    text: 'Pelicula moale care se formează zilnic pe dinți se mineralizează în câteva zile. Odată întărită, nu mai poate fi îndepărtată prin periaj — doar instrumental, în cabinet.',
  },
  {
    titlu: 'Tartrul irită gingia',
    text: 'Suprafața lui rugoasă ține bacteriile lipite de gingie. Așa apar inflamația, roșeața și sângerarea la periaj.',
  },
  {
    titlu: 'Netratat, procesul avansează',
    text: 'Inflamația limitată la gingie poate evolua către afectarea țesuturilor care susțin dintele. Igienizarea regulată este cea mai simplă formă de prevenție.',
  },
]

export default function Igienizare() {
  return (
    <ServiceLayout
      slug="igienizare"
      metaTitle="Detartraj, air-flow și periaj profesional Călărași — Smile Boutique"
      metaDescription="Igienizare orală la Smile Boutique Călărași: detartraj, air-flow și periaj profesional, plus recomandări de igienă pentru acasă. Programări: 0724 761 608."
      eyebrow="Igienizare & profilaxie"
      title={
        <>
          Igienizare orală — <span className="text-ember-600">ședința de la care începe tot restul</span>
        </>
      }
      intro="Detartraj, air-flow și periaj profesional. Este cea mai simplă vizită din stomatologie și, de departe, cea care previne cele mai multe probleme. Orice tratament, de la o obturație până la o lucrare pe implant, ține mai bine pe o gură curată."
      heroImage="/media/services/educational-irigator.jpg"
      heroImageAlt="Material educațional Smile Boutique despre importanța irigatorului oral în igiena zilnică"
      badge="Detartraj + air-flow + periaj profesional"
      highlights={[
        'Detartraj, air-flow și periaj într-o singură ședință',
        'Îndepărtează pigmentul de cafea, ceai și tutun',
        'Recomandări de igienă adaptate gurii tale',
      ]}
      ctaTitle="Programează-ți igienizarea"
    >
      {/* Ce include */}
      <div>
        <Reveal>
          <h2 className="h-display text-3xl md:text-4xl">Ce cuprinde ședința</h2>
          <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-azure-900/75">
            Cele trei etape se fac una după alta, în aceeași vizită, în ordinea asta.
          </p>
        </Reveal>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {include.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <div className="card-surface h-full p-6 transition hover:-translate-y-1">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-100 text-teal-600">
                  <s.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-azure-950">{s.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-azure-900/70">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* De ce se face */}
      <div>
        <Reveal>
          <h2 className="h-display text-3xl md:text-4xl">De ce nu e de ajuns periajul de acasă</h2>
        </Reveal>
        <div className="mt-8 space-y-4">
          {deCe.map((d, i) => (
            <Reveal key={d.titlu} delay={i * 0.06}>
              <div className="rounded-3xl bg-azure-50 p-6 md:p-7">
                <h3 className="font-display text-xl font-semibold text-azure-950">{d.titlu}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-azure-900/70">{d.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Știai că — conținut educațional real al clinicii */}
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-azure-950 p-8 text-white md:p-10">
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-teal-500/25 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-teal-300">
              <Droplets className="h-6 w-6" aria-hidden="true" />
            </span>
            <p className="mt-5 text-[13px] font-bold uppercase tracking-[0.18em] text-teal-300">Știai că…</p>
            <h2 className="h-display mt-3 text-3xl !text-white md:text-4xl">Irigatorul oral chiar contează</h2>
            <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-white/80">
              Irigatorul oral (dușul bucal) este important pentru igiena ta orală. Iar dacă ai implanturi, este
              esențial pentru a preveni afecțiunile specifice acestora.
            </p>
            <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-white/60">
              P.S. Irigatorul oral nu înlocuiește periuța și ața dentară.
            </p>
          </div>
        </div>
      </Reveal>

      {/* Rutina de acasă */}
      <div className="grid items-start gap-8 md:grid-cols-2">
        <Reveal>
          <h2 className="h-display text-3xl md:text-4xl">Rutina care ține între ședințe</h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-azure-900/75">
            Igienizarea profesională pornește de la zero, dar ce se întâmplă acasă decide cât de repede se
            reîncarcă depunerile. Trei obiceiuri fac aproape toată diferența.
          </p>
          <p className="mt-3.5 text-[15.5px] leading-relaxed text-azure-900/75">
            Iar dacă ai lucrări protetice sau implanturi, spune-ne — igiena în jurul lor are câteva reguli în plus,
            pe care ți le explicăm în cabinet.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <ol className="space-y-4">
            <li className="card-surface p-6">
              <h3 className="font-display text-lg font-semibold text-azure-950">Periaj de două ori pe zi</h3>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-azure-900/70">
                Dimineața și seara, cu atenție la marginea gingiei — acolo se adună placa, nu pe vârful dintelui.
              </p>
            </li>
            <li className="card-surface p-6">
              <h3 className="font-display text-lg font-semibold text-azure-950">Ața dentară, zilnic</h3>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-azure-900/70">
                Periuța nu ajunge între dinți. Exact acolo apar cele mai multe carii care se descoperă târziu.
              </p>
            </li>
            <li className="card-surface p-6">
              <h3 className="font-display text-lg font-semibold text-azure-950">Irigatorul, ca ajutor</h3>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-azure-900/70">
                Util mai ales în jurul lucrărilor și al implanturilor. Completează periuța și ața, nu le înlocuiește.
              </p>
            </li>
          </ol>
        </Reveal>
      </div>

      {/* Cât de des */}
      <Reveal>
        <div className="rounded-3xl border border-azure-100 p-7 md:p-9">
          <h2 className="h-display text-3xl md:text-4xl">Cât de des ar trebui să vii</h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-azure-900/75">
            Recomandarea general valabilă este o igienizare la aproximativ șase luni. Este intervalul în care, la
            majoritatea oamenilor, tartrul apucă să se depună fără să apuce să facă rău.
          </p>
          <p className="mt-3.5 text-[15.5px] leading-relaxed text-azure-900/75">
            Unii au nevoie mai des: fumătorii, cei cu gingii care sângerează, cei cu aparat ortodontic sau cu
            lucrări întinse. La consult îți spunem ce ritm ți se potrivește.
          </p>
        </div>
      </Reveal>

      {/* TODO_CLIENT: fotografii reale din cabinet din timpul unei ședințe de detartraj/air-flow */}
    </ServiceLayout>
  )
}
