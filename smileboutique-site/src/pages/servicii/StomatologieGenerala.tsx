import { AlarmClock, ClipboardList, Eye, Layers, Phone, Scissors, ShieldCheck, Sparkles } from 'lucide-react'
import ServiceLayout from '../../components/ServiceLayout'
import Reveal from '../../components/Reveal'
import { site } from '../../lib/site'

const servicii = [
  {
    icon: ClipboardList,
    title: 'Consult și plan de tratament',
    text: 'O evaluare completă și o discuție onestă: ce e urgent, ce poate aștepta și în ce ordine facem lucrurile.',
  },
  {
    icon: ShieldCheck,
    title: 'Tratamentul cariilor',
    text: 'Îndepărtăm țesutul afectat și oprim procesul înainte să ajungă la nerv — de acolo tratamentul devine mult mai complicat.',
  },
  {
    icon: Sparkles,
    title: 'Reconstrucții din compozit',
    text: 'Refacem forma dintelui cu compozit dual, în culoarea dintelui natural. Nu se văd și își fac treaba la masticație.',
  },
  {
    icon: Eye,
    title: 'Controale periodice',
    text: 'Vizita la care, ideal, nu se descoperă nimic. Iar când se descoperă, e mic și se rezolvă simplu.',
  },
  {
    icon: Scissors,
    title: 'Extracții',
    text: 'Când un dinte nu mai poate fi salvat, îl scoatem sub anestezie locală și discutăm ce punem în loc.',
  },
  {
    icon: AlarmClock,
    title: 'Dureri apărute brusc',
    text: 'Durere care te ține treaz, un dinte fracturat, o plombă sărită. Sună-ne și găsim cel mai apropiat loc liber.',
  },
]

const etape = [
  {
    numar: '01',
    titlu: 'Ne uităm și, la nevoie, facem o radiografie',
    text: 'Multe carii stau între dinți sau sub o lucrare veche, unde nu se văd la examinarea directă.',
  },
  {
    numar: '02',
    titlu: 'Îți explicăm ce am găsit',
    text: 'Pe imagine, nu din memorie. Vrem să înțelegi de ce propunem un anumit tratament și ce se întâmplă dacă amâni.',
  },
  {
    numar: '03',
    titlu: 'Tratăm sub anestezie, dacă e nevoie',
    text: 'Îndepărtăm țesutul afectat, curățăm cavitatea și pregătim dintele pentru reconstrucție.',
  },
  {
    numar: '04',
    titlu: 'Refacem forma și verificăm mușcătura',
    text: 'Obturația trebuie să arate bine, dar mai ales să se închidă corect cu dintele de deasupra. Ajustăm până e în regulă.',
  },
]

export default function StomatologieGenerala() {
  return (
    <ServiceLayout
      slug="stomatologie-generala"
      metaTitle="Stomatologie generală Călărași — carii și obturații | Smile Boutique"
      metaDescription="Carii, obturații din compozit, controale periodice și dureri apărute brusc — stomatologia de zi cu zi la Smile Boutique Călărași. ☎ 0724 761 608."
      eyebrow="Stomatologie generală"
      title={
        <>
          Stomatologie generală — <span className="text-ember-600">partea pe care o faci toată viața</span>
        </>
      }
      intro="Carii, obturații, controale, un dinte care începe brusc să doară. Nu sunt tratamentele despre care se scrie pe rețele, dar sunt cele care decid dacă vei avea vreodată nevoie de restul."
      heroImage="/media/clinic/cabinet-unit-dentar.jpg"
      heroImageAlt="Cabinet stomatologic Smile Boutique cu unit dentar, pregătit pentru consult"
      highlights={[
        'Tratamentul cariilor și reconstrucții din compozit',
        'Explicații clare la fiecare pas',
        'Controale care prind problemele devreme',
      ]}
      ctaTitle="Programează un consult"
    >
      {/* Servicii */}
      <div>
        <Reveal>
          <h2 className="h-display text-3xl md:text-4xl">Ce rezolvăm aici</h2>
        </Reveal>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {servicii.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.05}>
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
      </div>

      {/* Cum decurge */}
      <div>
        <Reveal>
          <h2 className="h-display text-3xl md:text-4xl">Cum tratăm o carie</h2>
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

      {/* Compozit dual */}
      <div className="grid items-center gap-8 md:grid-cols-2">
        <Reveal>
          <img
            src="/media/clinic/cabinet-unit-dentar.jpg"
            alt="Interiorul cabinetului Smile Boutique, cu unitul dentar pregătit pentru un tratament"
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lift"
            loading="lazy"
          />
        </Reveal>
        <Reveal delay={0.1}>
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-100 text-teal-600">
            <Layers className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="h-display mt-4 text-3xl md:text-4xl">Reconstrucții din compozit dual</h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-azure-900/75">
            Refacem partea distrusă a dintelui cu materiale compozite în culoarea dintelui natural, aplicate în
            straturi și adaptate formei inițiale. Rezultatul nu se distinge de restul dintelui și rezistă la
            masticație.
          </p>
          <p className="mt-3.5 text-[15.5px] leading-relaxed text-azure-900/75">
            Când distrucția e prea mare pentru o obturație, discutăm despre soluții protetice — o coroană care
            preia efortul în locul unei reconstrucții care ar ceda.
          </p>
        </Reveal>
      </div>

      {/* Prevenție */}
      <Reveal>
        <div className="rounded-3xl bg-teal-50 p-7 md:p-9">
          <h2 className="h-display text-3xl md:text-4xl">Cea mai ieftină plombă e cea pe care nu o faci</h2>
          <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-azure-900/75">
            O carie prinsă la timp înseamnă o ședință scurtă și un dinte care rămâne aproape intact. Aceeași carie,
            lăsată câteva luni, poate ajunge la nerv — și atunci vorbim despre tratament de canal și reconstrucție.
          </p>
          <p className="mt-3.5 max-w-2xl text-[15.5px] leading-relaxed text-azure-900/75">
            De aceea insistăm pe controale regulate și pe igienizare. Sunt cele mai plictisitoare vizite din
            stomatologie și, în același timp, cele mai profitabile pentru tine.
          </p>
        </div>
      </Reveal>

      {/* Durere */}
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-azure-950 p-8 text-white md:p-10">
          <div
            className="pointer-events-none absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-ember-600/25 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-ember-300">
              <AlarmClock className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="h-display mt-5 text-3xl !text-white md:text-4xl">Te doare acum?</h2>
            <p className="mt-3 max-w-xl text-[15.5px] leading-relaxed text-white/80">
              Sună-ne și spune-ne ce simți. Căutăm cel mai apropiat interval liber din program și îți spunem
              concret când te putem primi.
            </p>
            <a href={site.phoneHref} className="btn-primary mt-6">
              <Phone className="h-4 w-4" aria-hidden="true" /> {site.phone}
            </a>
            <p className="mt-4 text-[13.5px] text-white/60">{site.schedule}</p>
          </div>
        </div>
      </Reveal>
    </ServiceLayout>
  )
}
