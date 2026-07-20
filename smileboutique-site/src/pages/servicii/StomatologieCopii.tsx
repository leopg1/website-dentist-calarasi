import { ClipboardList, GraduationCap, Heart, MessagesSquare, ShieldCheck, Smile, Sparkles } from 'lucide-react'
import ServiceLayout from '../../components/ServiceLayout'
import Reveal from '../../components/Reveal'
import { doctors } from '../../lib/site'

const servicii = [
  {
    icon: Smile,
    title: 'Prima vizită, de cunoaștere',
    text: 'Ne așezăm la nivelul lui, îi arătăm scaunul și instrumentele. Uneori atât facem în prima ședință — și e în regulă.',
  },
  {
    icon: ShieldCheck,
    title: 'Tratamentul cariilor',
    text: 'Tratăm cariile dinților de lapte și ale celor permanenți. Dinții de lapte contează: ei țin locul dinților definitivi.',
  },
  {
    icon: Sparkles,
    title: 'Prevenție',
    text: 'Măsuri preventive adaptate vârstei, ca dinții sănătoși să rămână sănătoși — e mereu mai simplu decât tratamentul.',
  },
  {
    icon: Heart,
    title: 'Igienizare pe măsura lui',
    text: 'Curățare profesională blândă, potrivită pentru dinți mici și pentru răbdare mică.',
  },
  {
    icon: GraduationCap,
    title: 'Periajul, învățat corect',
    text: 'Îi arătăm cum se spală pe dinți — și îi explicăm și părintelui ce să urmărească acasă.',
  },
  {
    icon: ClipboardList,
    title: 'Urmărirea creșterii',
    text: 'Controalele periodice ne ajută să vedem din timp cum erup dinții permanenți și cum se așază arcadele.',
  },
]

const etape = [
  {
    numar: '01',
    titlu: 'Vorbim înainte de a atinge ceva',
    text: 'Îi explicăm pe limba lui ce urmează. Copiii acceptă aproape orice, dacă nu sunt luați prin surprindere.',
  },
  {
    numar: '02',
    titlu: 'Ne uităm, fără grabă',
    text: 'Consultul se face în ritmul copilului. Dacă azi acceptă doar să numărăm dinții, numărăm dinții.',
  },
  {
    numar: '03',
    titlu: 'Îți spunem exact ce am găsit',
    text: 'Părintele primește imaginea completă: ce e urgent, ce poate aștepta, ce se previne acasă.',
  },
  {
    numar: '04',
    titlu: 'Tratăm pe etape scurte',
    text: 'Ședințe scurte, cu pauze, ca răbdarea celui mic să nu se termine înainte de tratament.',
  },
]

const sfaturi = [
  'Programează vizitele dimineața sau când copilul e odihnit — nu la finalul unei zile lungi.',
  'Evită formulările „nu doare" sau „nu te speria": îi dai fix cuvântul la care nu se gândea.',
  'Nu folosi dentistul ca amenințare pentru dulciuri. Cabinetul nu trebuie să fie o pedeapsă.',
  'Vino tu la controalele tale și lasă-l să te vadă. Copiii copiază, nu ascultă.',
]

export default function StomatologieCopii() {
  const drParaschiv = doctors.find((d) => d.slug === 'dr-cristina-paraschiv')!

  return (
    <ServiceLayout
      slug="stomatologie-copii"
      metaTitle="Stomatolog copii Călărași — Pedodonție Smile Boutique"
      metaDescription="Stomatologie pentru copii în Călărași: consult blând, tratamentul cariilor, prevenție și educație pentru periaj. Programări: 0724 761 608."
      eyebrow="Pedodonție"
      title={
        <>
          Stomatologie pentru copii — <span className="text-ember-600">prima vizită contează cel mai mult</span>
        </>
      }
      intro="Felul în care decurge prima întâlnire cu dentistul rămâne cu copilul mulți ani. De aceea îi lăsăm timp, îi explicăm ce urmează și nu forțăm niciun pas. Pedodonția este una dintre specialitățile clinicii."
      heroImage="/media/team/echipa-candid.jpg"
      heroImageAlt="Echipa Smile Boutique într-un moment relaxat în cabinet"
      badge="Răbdare, explicații și ritmul copilului"
      highlights={[
        'Consult și tratament în ritmul copilului',
        'Explicații clare și pentru părinte',
        'Accent pe prevenție și periaj corect',
      ]}
      ctaTitle="Programează-i celui mic o primă vizită"
    >
      {/* Manifest tipografic */}
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-azure-950 p-8 text-white md:p-12">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-teal-500/25 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative">
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-teal-300">Ce ne propunem</p>
            <p className="mt-5 max-w-2xl font-display text-2xl font-medium italic leading-snug text-white md:text-[34px]">
              Un copil care iese din cabinet fără frică se va întoarce singur, peste douăzeci de ani.
            </p>
            <p className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-white/75">
              Pedodonția nu înseamnă doar plombe mai mici. Înseamnă răbdare, un vocabular potrivit vârstei și
              disponibilitatea de a opri ședința atunci când copilul a obosit.
            </p>
          </div>
        </div>
      </Reveal>

      {/* Ce facem */}
      <div>
        <Reveal>
          <h2 className="h-display text-3xl md:text-4xl">Ce facem pentru cei mici</h2>
        </Reveal>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {servicii.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.05}>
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

      {/* Cum decurge o vizită */}
      <div>
        <Reveal>
          <h2 className="h-display text-3xl md:text-4xl">Cum decurge o vizită</h2>
          <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-azure-900/75">
            Nu există două vizite identice, pentru că nu există doi copii la fel. Dar ordinea este mereu aceeași.
          </p>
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
              src={drParaschiv.photo}
              alt="Portret Dr. Cristina Paraschiv, medic stomatolog și fondatoarea clinicii Smile Boutique"
              className="aspect-[3/4] h-full w-full object-cover object-top"
              loading="lazy"
            />
            <div className="flex flex-col justify-center p-7 md:p-9">
              <h2 className="h-display text-3xl">{drParaschiv.name}</h2>
              <p className="mt-1 text-[13.5px] font-semibold uppercase tracking-wide text-azure-900/50">
                {drParaschiv.role}
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-azure-900/75">
                Pedodonția se numără printre competențele ei, alături de implantologie, endodonție, estetică
                dentară și radiologie. Practic, poate însoți un copil de la primul consult până la dinții de adult.
              </p>
              <blockquote className="mt-5 border-l-2 border-ember-300 pl-4 text-[14px] italic leading-relaxed text-azure-900/65">
                „{drParaschiv.quote}"
                <footer className="mt-2 not-italic text-[13px] font-semibold text-azure-900/50">
                  — {drParaschiv.quoteAuthor}
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Sfaturi pentru părinți */}
      <Reveal>
        <div className="rounded-3xl bg-teal-50 p-7 md:p-9">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-teal-600 shadow-soft">
            <MessagesSquare className="h-6 w-6" aria-hidden="true" />
          </span>
          <h2 className="h-display mt-5 text-3xl md:text-4xl">Patru lucruri care ajută enorm</h2>
          <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-azure-900/75">
            Jumătate din reușita unei vizite se joacă acasă, înainte să ajungeți la noi.
          </p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {sfaturi.map((s) => (
              <li key={s} className="rounded-2xl bg-white p-5 text-[14.5px] leading-relaxed text-azure-900/75 shadow-soft">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* Când începe */}
      <Reveal>
        <div className="rounded-3xl border border-azure-100 p-7 md:p-9">
          <h2 className="h-display text-3xl md:text-4xl">Când e momentul primei vizite?</h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-azure-900/75">
            Recomandarea general acceptată în stomatologia pediatrică este ca prima vizită să aibă loc odată cu
            erupția primilor dinți sau în jurul vârstei de un an. Nu pentru că ar fi ceva de tratat, ci pentru ca
            cabinetul să devină un loc obișnuit înainte să apară vreo problemă.
          </p>
          <p className="mt-3.5 text-[15.5px] leading-relaxed text-azure-900/75">
            Dacă cel mic are deja câțiva ani și nu a fost niciodată la dentist, nu e târziu. Spune-ne asta când
            suni și pregătim vizita ca pe una de acomodare.
          </p>
        </div>
      </Reveal>

      {/* TODO_CLIENT: fotografii reale din cabinet cu pacienți mici (cu acord părinte) */}
    </ServiceLayout>
  )
}
