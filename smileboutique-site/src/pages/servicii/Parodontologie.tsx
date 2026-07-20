import { Activity, AlertCircle, Droplet, Search, Sparkles, TrendingDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import ServiceLayout from '../../components/ServiceLayout'
import Reveal from '../../components/Reveal'

const semne = [
  {
    icon: Droplet,
    title: 'Gingii care sângerează',
    text: 'La periaj sau la ața dentară. Nu e normal și nu trece de la sine — e primul semn de inflamație.',
  },
  {
    icon: AlertCircle,
    title: 'Gingii roșii sau umflate',
    text: 'O gingie sănătoasă e roz, fermă și lipită de dinte. Roșeața și tumefierea înseamnă că ceva o irită.',
  },
  {
    icon: TrendingDown,
    title: 'Gingie retrasă',
    text: 'Dinții par mai lungi, iar zona de la colet devine sensibilă la rece. Rădăcina rămâne descoperită.',
  },
  {
    icon: Activity,
    title: 'Dinți care se mișcă',
    text: 'Un semn tardiv. Înseamnă că suportul din jurul dintelui s-a redus și trebuie evaluat cât mai repede.',
  },
]

const etape = [
  {
    numar: '01',
    titlu: 'Evaluăm starea gingiilor',
    text: 'Ne uităm la gingie, la depuneri și la felul în care se comportă la atingere. Radiografia completează imaginea acolo unde e nevoie.',
  },
  {
    numar: '02',
    titlu: 'Îndepărtăm cauza',
    text: 'Detartraj și air-flow: fără îndepărtarea plăcii și a tartrului, orice altceva e temporar. Aici începe orice tratament parodontal.',
  },
  {
    numar: '03',
    titlu: 'Refacem rutina de acasă',
    text: 'Îți arătăm concret unde rămân depunerile la tine și ce tehnică și accesorii ți se potrivesc.',
  },
  {
    numar: '04',
    titlu: 'Urmărim evoluția',
    text: 'Revenim la controale ca să vedem dacă inflamația a cedat și dacă rutina nouă funcționează în practică.',
  },
]

export default function Parodontologie() {
  return (
    <ServiceLayout
      slug="parodontologie"
      metaTitle="Parodontologie Călărași — gingii care sângerează | Smile Boutique"
      metaDescription="Tratăm gingiile care sângerează și afecțiunile parodontale la Smile Boutique Călărași: evaluare, detartraj, air-flow și plan de igienă. ☎ 0724 761 608."
      eyebrow="Parodontologie"
      title={
        <>
          Parodontologie — <span className="text-ember-600">fundația pe care stau dinții tăi</span>
        </>
      }
      intro="Gingia și osul care susțin dintele contează la fel de mult ca dintele însuși. Când sângerează, se retrag sau se inflamează, problema nu e cosmetică — e structurală. Și se rezolvă cel mai ușor la început."
      heroImage="/media/services/parodontologie.jpg"
      heroImageAlt="Imagine ilustrativă: gingie inflamată, semn frecvent al unei afecțiuni parodontale"
      badge="Sângerarea gingiilor nu este normală"
      highlights={[
        'Evaluarea gingiilor și a depunerilor',
        'Detartraj și air-flow ca bază a tratamentului',
        'Plan de igienă adaptat situației tale',
      ]}
      ctaTitle="Îți sângerează gingiile? Hai la un consult"
    >
      {/* Semne */}
      <div>
        <Reveal>
          <h2 className="h-display text-3xl md:text-4xl">Semnele pe care merită să le iei în serios</h2>
          <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-azure-900/75">
            Afecțiunile parodontale înaintează încet și fără durere. De aceea sunt descoperite adesea târziu — nu
            pentru că sunt discrete, ci pentru că semnele lor par banale.
          </p>
        </Reveal>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {semne.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <div className="card-surface h-full p-6 transition hover:-translate-y-1">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-ember-100 text-ember-600">
                  <s.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-azure-950">{s.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-azure-900/70">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* De ce sângerează */}
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-azure-950 p-8 text-white md:p-10">
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-teal-500/25 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-teal-300">
              <Search className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="h-display mt-5 text-3xl !text-white md:text-4xl">De ce sângerează, de fapt</h2>
            <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-white/80">
              Placa bacteriană se depune zilnic la marginea gingiei. Dacă rămâne acolo, se mineralizează și devine
              tartru — o suprafață rugoasă care ține bacteriile lipite de gingie. Gingia răspunde prin inflamație:
              se înroșește, se umflă și sângerează la cea mai mică atingere.
            </p>
            <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-white/80">
              Mulți oameni reacționează exact invers decât ar trebui: încep să evite zona la periaj, ca să nu mai
              sângereze. Placa se adună și mai mult, iar inflamația crește. Netratată, ea poate afecta în timp
              țesuturile care susțin dintele.
            </p>
          </div>
        </div>
      </Reveal>

      {/* Etape */}
      <div>
        <Reveal>
          <h2 className="h-display text-3xl md:text-4xl">Cum abordăm tratamentul</h2>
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

      {/* Legătura cu igienizarea */}
      <Reveal>
        <div className="rounded-3xl bg-teal-50 p-7 md:p-9">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-teal-600 shadow-soft">
            <Sparkles className="h-6 w-6" aria-hidden="true" />
          </span>
          <h2 className="h-display mt-5 text-3xl md:text-4xl">Totul începe de la o gură curată</h2>
          <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-azure-900/75">
            Nu există tratament parodontal fără igienizare. Detartrajul, air-flow-ul și periajul profesional
            îndepărtează exact cauza inflamației — restul planului se construiește pe ele.
          </p>
          <p className="mt-3.5 max-w-2xl text-[15.5px] leading-relaxed text-azure-900/75">
            La fel de important: gingiile sănătoase sunt condiția pentru orice lucrare protetică sau implant care
            trebuie să reziste în timp.
          </p>
          <Link to="/servicii/igienizare" className="btn-secondary mt-6">
            Vezi ce presupune igienizarea
          </Link>
        </div>
      </Reveal>

      {/* Prevenție */}
      <Reveal>
        <div className="rounded-3xl border border-azure-100 p-7 md:p-9">
          <h2 className="h-display text-3xl md:text-4xl">Ce poți face tu</h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-azure-900/75">
            Periaj de două ori pe zi, cu atenție specială la marginea gingiei. Ață dentară zilnic — între dinți
            ajunge doar ea. Și controale regulate, pentru că o gingie care abia a început să se inflameze se
            recuperează mult mai ușor decât una lăsată ani de zile.
          </p>
          <p className="mt-3.5 text-[15.5px] leading-relaxed text-azure-900/75">
            Fumatul, diabetul și anumite tratamente medicamentoase influențează felul în care răspunde gingia.
            Spune-ne despre ele la consult — schimbă modul în care construim planul.
          </p>
        </div>
      </Reveal>
    </ServiceLayout>
  )
}
