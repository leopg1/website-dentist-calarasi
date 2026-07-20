import { Check, Gem, Layers, ScanLine } from 'lucide-react'
import ServiceLayout from '../../components/ServiceLayout'
import Reveal from '../../components/Reveal'

const oferim = [
  'Coroane din zirconiu monolit',
  'Coroane zirconiu stratificat cu ceramică',
  'Punți din zirconiu și ceramică',
  'Lucrări protetice pe implante',
  'Reabilitări orale complete',
]

const atuuri = [
  {
    icon: Layers,
    title: 'Rezistență ridicată',
    text: 'Perfecte chiar și pentru zonele laterale ale arcadelor, acolo unde forța de mestecare e cea mai mare.',
  },
  {
    icon: ScanLine,
    title: 'Estetică naturală',
    text: 'Aspect translucid, similar dintelui natural — lucrarea nu se citește ca fiind „lucrare”.',
  },
  {
    icon: Gem,
    title: 'Biocompatibilitate',
    text: 'Material prietenos cu gingiile și hipoalergenic, bine tolerat de organism.',
  },
]

export default function ProteticaZirconiu() {
  return (
    <ServiceLayout
      slug="protetica-zirconiu"
      metaTitle="Coroane zirconiu & protetică Călărași — Smile Boutique"
      metaDescription="Coroane și punți din zirconiu monolit sau zirconiu stratificat cu ceramică, la Smile Boutique în Călărași. Rezistente, estetice, biocompatibile."
      eyebrow="Protetică & zirconiu monolit"
      title={
        <>
          Zirconiu monolit — <span className="text-ember-600">zâmbet rezistent și natural</span>
        </>
      }
      intro="Când un dinte nu mai poate fi refăcut cu o obturație, protetica preia ștafeta. Lucrările din zirconiu monolit sau din zirconiu stratificat cu ceramică îți redau și forma, și funcția: rezistă la mestecare, arată natural și sunt prietenoase cu gingiile."
      heroImage="/media/cases/zirconiu-monolit.jpg"
      heroImageAlt="Lucrare protetică din zirconiu monolit realizată la Smile Boutique"
      badge="Zirconiu monolit și zirconiu + ceramică"
      highlights={[
        'Rezistență ridicată, inclusiv în zonele laterale',
        'Aspect translucid, similar dintelui natural',
        'Material biocompatibil, prietenos cu gingiile',
        'Coroane și punți, pe dinți naturali sau pe implante',
      ]}
      ctaTitle="Află ce soluție protetică ți se potrivește"
    >
      {/* De ce zirconiu — cele 3 argumente reale */}
      <Reveal>
        <section aria-labelledby="zirconiu-atuuri">
          <h2 id="zirconiu-atuuri" className="h-display text-3xl md:text-4xl">
            Trei motive pentru care îl recomandăm
          </h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-3">
            {atuuri.map((atu) => (
              <div
                key={atu.title}
                className="card-surface p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-azure-50 text-azure-600">
                  <atu.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-[21px] font-semibold text-azure-950">{atu.title}</h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-azure-900/70">{atu.text}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Ce oferim */}
      <Reveal>
        <section aria-labelledby="zirconiu-oferim" className="rounded-3xl bg-azure-50 p-7 md:p-10">
          <h2 id="zirconiu-oferim" className="h-display text-3xl md:text-4xl">
            Soluții protetice pentru fiecare situație
          </h2>
          <ul className="mt-7 grid gap-3.5 sm:grid-cols-2">
            {oferim.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-soft"
              >
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-600">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-[15.5px] font-semibold text-azure-950">{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </Reveal>

      {/* Monolit vs. stratificat */}
      <Reveal>
        <section aria-labelledby="zirconiu-variante" className="grid items-center gap-8 lg:grid-cols-2">
          <img
            src="/media/cases/before-after-frontali.jpg"
            alt="Caz clinic Smile Boutique: dinții frontali înainte și după lucrarea protetică din zirconiu"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lift"
          />
          <div>
            <h2 id="zirconiu-variante" className="h-display text-3xl md:text-4xl">
              Monolit sau stratificat cu ceramică?
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-azure-900/75">
              Zirconiul monolit este dintr-o singură bucată de material — alegerea firească acolo unde
              lucrarea trebuie să suporte forțe mari. Zirconiul stratificat cu ceramică adaugă un strat
              care redă și mai fin jocul de lumină al dintelui natural, util mai ales în zona frontală.
            </p>
            <ul className="mt-5 space-y-2.5">
              {[
                'Alegem varianta în funcție de dintele tratat',
                'Culoarea se potrivește cu restul dinților tăi',
                'Aceeași soluție, pe dinte natural sau pe implant',
              ].map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-[15px] font-medium text-azure-900/85">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ember-50 text-ember-600">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Reveal>

      {/* Bandă brand */}
      <Reveal>
        <section
          aria-labelledby="zirconiu-banner"
          className="grid items-center gap-8 overflow-hidden rounded-3xl bg-azure-950 p-7 text-white shadow-lift md:grid-cols-[1fr_minmax(0,320px)] md:p-10"
        >
          <div>
            <h2 id="zirconiu-banner" className="h-display text-3xl !text-white md:text-4xl">
              Zâmbet rezistent și natural la Smile Boutique
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-white/80">
              Lucrările din zirconiu sunt gândite să reziste la ce le ceri zilnic și, în același timp, să
              nu se vadă că sunt lucrări. Vino la o consultație și îți spunem ce se potrivește dinților tăi.
            </p>
          </div>
          <img
            src="/media/brand/banner-zirconiu.jpg"
            alt="Banner Smile Boutique despre lucrările protetice din zirconiu monolit"
            loading="lazy"
            className="mx-auto aspect-[4/3] w-full max-w-[320px] rounded-3xl object-cover shadow-lift"
          />
        </section>
      </Reveal>
    </ServiceLayout>
  )
}
