import { Link } from 'react-router-dom'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import { usePageMeta } from '../lib/seo'
import { site } from '../lib/site'
import CTABand from '../components/CTABand'
import Reveal from '../components/Reveal'
import CaseCard from '../components/cazuri/CaseCard'

/**
 * Cazuri clinice reale ale clinicii, descrise cu textele proprii ale echipei
 * (postările de pe pagina de Facebook). Fotografiile conțin înainte și după
 * în același cadru — de aceea NU se folosește componenta BeforeAfter.
 */

/* Cazuri mai vechi, la rezoluție mică (600–710 px), unele cu watermark de la
   aplicația de colaj folosită atunci. Le ținem într-o galerie secundară. */
const arhiva = [
  { src: '/media/cases/arhiva-01.jpg', alt: 'Caz clinic din arhiva Smile Boutique — înainte și după tratament' },
  { src: '/media/cases/arhiva-02.jpg', alt: 'Caz clinic din arhiva Smile Boutique — refacerea dinților frontali' },
  { src: '/media/cases/arhiva-03.jpg', alt: 'Caz clinic din arhiva Smile Boutique — lucrare protetică' },
  { src: '/media/cases/arhiva-04.jpg', alt: 'Caz clinic din arhiva Smile Boutique — tratament restaurator' },
  { src: '/media/cases/arhiva-05.jpg', alt: 'Caz clinic din arhiva Smile Boutique — rezultat estetic' },
]

export default function Cazuri() {
  usePageMeta(
    'Cazuri clinice — Înainte și după | Smile Boutique Călărași',
    'Cazuri reale tratate la Smile Boutique în Călărași: reabilitare orală pe implanturi, Hollywood Smile din zirconiu, fațete ceramice, reconstrucții și coroane. Fotografii înainte/după, publicate cu acordul pacienților.',
  )

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-azure-50">
        <div
          className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-azure-200/50 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-ember-200/40 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-site relative py-16 text-center md:py-24">
          <Reveal>
            <p className="eyebrow">Cazuri clinice — Înainte / După</p>
            <h1 className="h-display mx-auto mt-4 max-w-3xl text-4xl md:text-[56px]">
              Lucrări făcute în clinica noastră
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-azure-900/75">
              Mai jos sunt cazuri tratate la Smile Boutique în Călărași, descrise exact cum le-am povestit și
              pe pagina clinicii: ce am găsit, ce am făcut și cu ce am terminat. Fără retuș și fără promisiuni
              — fiecare gură are situația ei.
            </p>
            <p className="mx-auto mt-7 inline-flex items-center gap-2 rounded-full border border-azure-100 bg-white px-5 py-2.5 text-[13.5px] font-bold text-azure-900 shadow-soft">
              <span className="text-gold-500" aria-hidden="true">
                ★
              </span>
              {site.rating}/5 din {site.reviewCount} de recenzii Google
            </p>
          </Reveal>
        </div>
      </section>

      {/* Cazurile 01–03 */}
      <section className="section-pad">
        <div className="container-site space-y-20 md:space-y-28">
          <CaseCard
            number="01"
            chip="Implantologie"
            title="Reabilitare orală completă"
            description="Un caz complex, rezolvat pe etape: am pornit cu igienizarea orală — detartraj, air-flow și periaj profesional. A urmat tratamentul chirurgical, cu inserția a trei implanturi, apoi tratamentele endodontice realizate la microscop. Cariile au fost tratate prin reconstrucții din compozit dual, iar partea protetică s-a încheiat cu coroane dentare din zirconiu și lucrarea protetică pe implante."
            to="/servicii/implantologie"
            linkLabel="Despre implantologie"
            media={
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                <img
                  src="/media/cases/reabilitare-implanturi-1.jpg"
                  alt="Caz clinic Smile Boutique: arcadă înainte și după reabilitarea orală cu implanturi și coroane din zirconiu"
                  className="aspect-[4/5] w-full rounded-3xl object-cover shadow-soft"
                  loading="lazy"
                />
                <img
                  src="/media/cases/reabilitare-implanturi-2.jpg"
                  alt="Al doilea cadru din același caz de reabilitare orală: rezultatul protetic pe implante"
                  className="aspect-[4/5] w-full rounded-3xl object-cover shadow-soft"
                  loading="lazy"
                />
              </div>
            }
          />

          <CaseCard
            number="02"
            chip="Hollywood Smile"
            title="Transformare completă de zâmbet, pe 6 dinți"
            description="O lucrare protetică din zirconiu pe șase dinți frontali: eleganță, proporții echilibrate și un rezultat care se vede din prima. Estetică premium, aliniere și formă impecabile, un zâmbet luminos și natural — asta ne-am propus și asta se vede în fotografie."
            to="/servicii/estetica-dentara"
            linkLabel="Despre estetica dentară"
            reverse
            media={
              <img
                src="/media/cases/hollywood-smile-zirconiu.jpg"
                alt="Înainte și după: Hollywood Smile realizat printr-o lucrare din zirconiu pe șase dinți frontali"
                className="aspect-[4/5] w-full rounded-3xl object-cover shadow-lift"
                loading="lazy"
              />
            }
          />

          <CaseCard
            number="03"
            chip="Endodonție la microscop"
            title="Un dinte cu distrucție severă, salvat"
            description="Dintr-un dinte cu distrucție coronară severă am redat funcționalitatea și estetica printr-un plan complet de tratament: tratament de canal, pivot, reconstrucție de bont și, la final, coroană din zirconiu. Un dinte pe care mulți l-ar fi considerat pierdut."
            to="/servicii/endodontie-microscop"
            linkLabel="Despre endodonția la microscop"
            media={
              <img
                src="/media/cases/reconstructie-coroana-zirconiu.jpg"
                alt="Înainte și după: dinte cu distrucție coronară severă, refăcut prin tratament de canal, pivot și coroană din zirconiu"
                className="aspect-[4/5] w-full rounded-3xl object-cover shadow-lift"
                loading="lazy"
              />
            }
          />
        </div>
      </section>

      {/* Cazul 04 — bandă închisă, transformare estetică */}
      <section className="relative overflow-hidden bg-azure-950">
        <div
          className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-azure-600/30 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-40 -right-24 h-96 w-96 rounded-full bg-ember-600/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-site section-pad relative grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="font-display text-6xl font-semibold leading-none text-white/20" aria-hidden="true">
              04
            </p>
            <p className="mt-5">
              <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-[12px] font-bold uppercase tracking-[0.14em] text-teal-300">
                Estetică dentară
              </span>
            </p>
            <h2 className="h-display mt-3 text-3xl !text-white md:text-4xl">
              Transformare estetică, lucrare cu lucrare
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-white/75">
              În acest caz am combinat trei soluții diferite, fiecare potrivită dintelui ei: fațete din
              ceramică pe incisivii centrali, coroană din zirconiu și ceramică pe incisivul lateral și punte
              din zirconiu și ceramică pe canin și premolar. Rezultatul e un zâmbet armonios și natural,
              adaptat exact situației pacientului.
            </p>
            <Link
              to="/servicii/estetica-dentara"
              className="mt-6 inline-flex items-center gap-2 text-[15px] font-bold text-teal-300 transition hover:gap-3 hover:text-white"
            >
              Vezi serviciul de estetică dentară
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal delay={0.15}>
            <img
              src="/media/cases/fatete-ceramica-punte.jpg"
              alt="Înainte și după: fațete din ceramică pe incisivii centrali, coroană pe incisivul lateral și punte din zirconiu-ceramică"
              className="aspect-[4/5] w-full rounded-3xl object-cover shadow-lift"
              loading="lazy"
            />
          </Reveal>
        </div>
      </section>

      {/* Cazul 05 — zirconiu monolit */}
      <section className="section-pad">
        <div className="container-site">
          <CaseCard
            number="05"
            chip="Zirconiu monolit"
            title="Lucrări din zirconiu monolit"
            description="Zirconiul monolit e alegerea noastră când vrem în același timp rezistență și estetică: rezistență ridicată, potrivită chiar și pentru zonele laterale ale arcadelor; estetică naturală, cu un aspect translucid apropiat de dintele natural; și biocompatibilitate — prietenos cu gingiile și hipoalergenic."
            to="/servicii/protetica-zirconiu"
            linkLabel="Despre protetica pe zirconiu"
            reverse
            media={
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                <img
                  src="/media/cases/zirconiu-monolit.jpg"
                  alt="Rezultatul unei lucrări protetice din zirconiu monolit realizate la Smile Boutique"
                  className="aspect-[4/5] w-full rounded-3xl object-cover shadow-soft"
                  loading="lazy"
                />
                <img
                  src="/media/cases/before-after-frontali.jpg"
                  alt="Înainte și după la dinții frontali, după o lucrare protetică din zirconiu"
                  className="aspect-[4/5] w-full rounded-3xl object-cover shadow-soft"
                  loading="lazy"
                />
              </div>
            }
          />
        </div>
      </section>

      {/* Galerie secundară — cazuri de arhivă */}
      <section className="bg-azure-50 py-16 md:py-20">
        <div className="container-site">
          <Reveal>
            <p className="eyebrow">Din arhiva clinicii</p>
            <h2 className="h-display mt-3 max-w-2xl text-3xl md:text-4xl">Cazuri mai vechi</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-azure-900/70">
              Fotografii din primii ani ai clinicii. Sunt la o rezoluție mai mică decât cele de mai sus, dar
              rămân cazuri tratate de aceeași echipă.
            </p>
          </Reveal>
          <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {arhiva.map((item, i) => (
              <Reveal key={item.src} delay={Math.min(i * 0.06, 0.24)}>
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="aspect-square w-full rounded-2xl border border-azure-100 object-cover shadow-soft"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Notă despre fotografii și consimțământ */}
      {/* TODO_CLIENT: confirmați consimțământul GDPR scris pentru fiecare caz publicat */}
      <section className="section-pad">
        <div className="container-site">
          <Reveal>
            <div className="mx-auto flex max-w-3xl items-start gap-3.5 rounded-3xl border border-azure-100 bg-azure-50 px-6 py-5">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal-500" aria-hidden="true" />
              <p className="text-[13.5px] leading-relaxed text-azure-900/70">
                Fotografiile de pe această pagină sunt cazuri reale tratate în clinica noastră și sunt
                publicate cu acordul pacienților. Rezultatul unui tratament depinde de situația clinică a
                fiecărei persoane, așa că imaginile de mai sus nu reprezintă o promisiune de rezultat.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand
        title="Fiecare caz de mai sus a început cu o consultație"
        text="Sună-ne și hai să vedem împreună de ce ai nevoie."
      />
    </>
  )
}
