/**
 * ⚠️ DRAFT — NU PUBLICAȚI CA ATARE.
 *
 * Textul de mai jos este o schiță de politică de confidențialitate redactată pe baza
 * datelor publice ale clinicii. Prelucrarea datelor medicale (categorie specială,
 * art. 9 GDPR) impune formulări validate juridic, iar o parte din informațiile
 * obligatorii (CUI, nr. Reg. Com., împuternicit/hosting, durate exacte de stocare,
 * eventual DPO) lipsesc încă.
 *
 * TODO_CLIENT: acest document trebuie revizuit și avizat de un jurist / consultant
 * GDPR înainte de lansarea site-ului. Toate marcajele TODO_CLIENT din fișier
 * semnalează locuri unde e nevoie de o informație sau o validare de la clinică.
 */

import type { ReactNode } from 'react'
import { Info } from 'lucide-react'
import { site } from '../lib/site'
import { usePageMeta } from '../lib/seo'
import Reveal from '../components/Reveal'

function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-2xl font-semibold text-azure-950 md:text-3xl">{title}</h2>
      <div className="mt-3.5 space-y-3.5 text-[15.5px] leading-relaxed text-azure-900/75">
        {children}
      </div>
    </section>
  )
}

function Li({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-2.5">
      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400" aria-hidden="true" />
      <span>{children}</span>
    </li>
  )
}

export default function Confidentialitate() {
  usePageMeta(
    'Politica de confidențialitate — Smile Boutique Călărași',
    'Cum prelucrează Smile Boutique datele tale personale: ce colectăm prin formularul de programare, temeiul legal, durata stocării și drepturile tale GDPR.',
  )

  return (
    <>
      {/* Antet */}
      <section className="relative overflow-hidden bg-azure-50">
        <div
          className="pointer-events-none absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full bg-azure-200/50 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-site relative py-14 md:py-20">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">Informații legale</p>
            <h1 className="h-display mt-3 text-4xl md:text-5xl">Politica de confidențialitate</h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-azure-900/70">
              Îți respectăm datele personale la fel cum îți respectăm zâmbetul: cu grijă și
              transparență. Mai jos găsești ce date prelucrăm, de ce, cât timp le păstrăm și ce
              drepturi ai asupra lor.
            </p>
            <p className="mt-4 text-[13.5px] font-semibold text-azure-900/50">
              Ultima actualizare: iulie 2026
            </p>
          </Reveal>
        </div>
      </section>

      {/* Conținut */}
      <section className="section-pad">
        <div className="container-site">
          <Reveal className="mx-auto max-w-3xl">
            <div className="flex items-start gap-3.5 rounded-3xl border border-azure-200 bg-azure-50 p-5 text-[14.5px] leading-relaxed text-azure-900/80">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-azure-500" aria-hidden="true" />
              <p>
                <strong className="font-bold text-azure-950">Notă:</strong> acest document este o
                versiune de lucru. Varianta finală urmează să fie completată cu datele de
                identificare ale operatorului și avizată de un consilier juridic înainte de
                publicare.
              </p>
            </div>

            <div className="mt-12 space-y-12">
              <LegalSection title="1. Cine este operatorul de date">
                <p>
                  Operatorul datelor tale cu caracter personal este{' '}
                  <strong className="font-bold text-azure-950">{site.legalName}</strong> („
                  {site.name}"), cu sediul / punctul de lucru în {site.address}.
                </p>
                {/* TODO_CLIENT: completați CUI și Reg. Com. în src/lib/site.ts — sunt obligatorii aici. */}
                {site.cui || site.regCom ? (
                  <ul className="space-y-2">
                    {site.cui ? <Li>CUI: {site.cui}</Li> : null}
                    {site.regCom ? <Li>Nr. Registrul Comerțului: {site.regCom}</Li> : null}
                  </ul>
                ) : null}
                <p>
                  Ne poți contacta pentru orice aspect legat de datele tale la{' '}
                  <a
                    href={`mailto:${site.email}`}
                    className="font-bold text-ember-600 underline underline-offset-2 transition hover:text-ember-700"
                  >
                    {site.email}
                  </a>{' '}
                  sau la{' '}
                  <a
                    href={site.phoneHref}
                    className="font-bold text-ember-600 underline underline-offset-2 transition hover:text-ember-700"
                  >
                    {site.phone}
                  </a>
                  .
                </p>
              </LegalSection>

              <LegalSection title="2. Ce date colectăm">
                <p>
                  <strong className="font-bold text-azure-950">Prin formularul de pe site</strong> —
                  colectăm doar datele pe care ni le oferi tu:
                </p>
                <ul className="space-y-2">
                  <Li>numele și prenumele;</Li>
                  <Li>numărul de telefon;</Li>
                  <Li>adresa de e-mail (opțional);</Li>
                  <Li>serviciul pentru care ne scrii și conținutul mesajului tău (opțional).</Li>
                </ul>
                <p>
                  Te rugăm să nu incluzi în câmpul de mesaj detalii despre starea ta de sănătate.
                  Formularul servește exclusiv la stabilirea unei programări; discutăm situația
                  medicală la consultație.
                </p>
                <p>
                  <strong className="font-bold text-azure-950">În cabinet</strong> — atunci când
                  devii pacient, prelucrăm și date privind sănătatea (istoric medical, diagnostic,
                  plan de tratament, radiografii și fotografii intraorale). Acestea sunt date dintr-o
                  categorie specială, protejate suplimentar, și sunt prelucrate strict în legătură cu
                  actul medical.
                </p>
                {/* TODO_CLIENT: de completat cu evidențele efectiv ținute în clinică (fișă pacient pe hârtie/soft, software de gestiune, aplicația SmileSIM dacă e folosită). */}
              </LegalSection>

              <LegalSection title="3. În ce scop folosim datele">
                <ul className="space-y-2">
                  <Li>gestionarea cererii tale de programare și contactarea ta pentru confirmare;</Li>
                  <Li>acordarea serviciilor stomatologice și ținerea evidenței medicale;</Li>
                  <Li>
                    îndeplinirea obligațiilor legale care ne revin ca furnizor de servicii medicale
                    (inclusiv fiscale și de arhivare).
                  </Li>
                </ul>
                <p>
                  Nu folosim datele din formular în scop de marketing, nu trimitem newslettere
                  nesolicitate și nu vindem datele nimănui.
                </p>
              </LegalSection>

              <LegalSection title="4. Temeiul legal al prelucrării">
                <ul className="space-y-2">
                  <Li>
                    <strong className="font-bold text-azure-950">Consimțământul tău</strong> — art. 6
                    alin. (1) lit. (a) GDPR — pentru datele trimise prin formularul de contact,
                    exprimat prin bifarea căsuței de acord. Îl poți retrage oricând.
                  </Li>
                  <Li>
                    <strong className="font-bold text-azure-950">Executarea unui contract</strong> —
                    art. 6 alin. (1) lit. (b) GDPR — pentru serviciile stomatologice pe care ni le
                    soliciți.
                  </Li>
                  <Li>
                    <strong className="font-bold text-azure-950">Scopuri medicale</strong> — art. 9
                    alin. (2) lit. (h) GDPR — pentru datele privind sănătatea, prelucrate în scop de
                    diagnostic și tratament, sub obligația de confidențialitate a personalului
                    medical.
                  </Li>
                  <Li>
                    <strong className="font-bold text-azure-950">Obligația legală</strong> — art. 6
                    alin. (1) lit. (c) GDPR — acolo unde legislația medicală, fiscală sau de arhivare
                    ne impune păstrarea unor documente.
                  </Li>
                </ul>
                {/* TODO_CLIENT: temeiurile de mai sus trebuie validate de jurist în raport cu evidențele reale ale clinicii. */}
              </LegalSection>

              <LegalSection title="5. Fotografiile de cazuri clinice">
                <p>
                  Fotografiile „înainte și după" publicate pe acest site și pe paginile noastre de
                  social media aparțin unor pacienți reali și sunt publicate{' '}
                  <strong className="font-bold text-azure-950">
                    exclusiv pe baza consimțământului scris, prealabil și explicit
                  </strong>{' '}
                  al persoanelor în cauză. Consimțământul este liber exprimat, separat de acordul
                  pentru tratament, și poate fi retras oricând: la cerere, retragem imaginea de pe
                  site și de pe canalele noastre.
                </p>
                <p>
                  Imaginile sunt intraorale sau de detaliu și nu sunt însoțite de numele, datele de
                  contact sau alte informații care ar putea identifica pacientul.
                </p>
                {/* TODO_CLIENT: confirmați că există consimțământ scris arhivat pentru FIECARE fotografie de caz publicată; altfel imaginile trebuie retrase înainte de lansare. */}
              </LegalSection>

              <LegalSection title="6. Cui transmitem datele">
                <p>
                  Nu vindem și nu închiriem datele tale. Le putem transmite doar către categorii
                  limitate de destinatari: furnizorul serviciilor de găzduire a site-ului,
                  laboratoare de tehnică dentară colaboratoare (strict pentru realizarea lucrării
                  tale), contabilitate, precum și autorități publice, atunci când legea ne obligă.
                </p>
                {/* TODO_CLIENT: de listat nominal împuterniciții (hosting, soft de gestiune pacienți, laborator, contabilitate) și de încheiat acordurile art. 28 GDPR. */}
              </LegalSection>

              <LegalSection title="7. Cât timp păstrăm datele">
                <ul className="space-y-2">
                  <Li>
                    datele din formularul de contact: doar cât e necesar pentru a-ți răspunde și a
                    stabili programarea, dacă nu devii pacient al clinicii;
                  </Li>
                  <Li>
                    documentația medicală: pe durata prevăzută de reglementările aplicabile
                    furnizorilor de servicii medicale;
                  </Li>
                  <Li>
                    documentele financiar-contabile: pe durata impusă de legislația fiscală și de
                    arhivare.
                  </Li>
                </ul>
                {/* TODO_CLIENT: de înlocuit formulările generice cu termenele concrete, după verificarea juridică. */}
              </LegalSection>

              <LegalSection title="8. Drepturile tale">
                <p>Conform GDPR, în legătură cu datele tale ai:</p>
                <ul className="space-y-2">
                  <Li>dreptul de acces la date și de a primi o copie a acestora;</Li>
                  <Li>dreptul la rectificarea datelor inexacte sau incomplete;</Li>
                  <Li>dreptul la ștergerea datelor („dreptul de a fi uitat");</Li>
                  <Li>dreptul la restricționarea prelucrării;</Li>
                  <Li>dreptul la portabilitatea datelor;</Li>
                  <Li>dreptul de a te opune prelucrării;</Li>
                  <Li>dreptul de a-ți retrage oricând consimțământul, fără efect retroactiv.</Li>
                </ul>
                <p>
                  Îți poți exercita aceste drepturi printr-o simplă solicitare la adresa de e-mail
                  sau la telefonul din secțiunea 1. Îți răspundem în termenele prevăzute de
                  regulament. Reține că unele drepturi pot fi limitate acolo unde legea ne obligă să
                  păstrăm documentația medicală.
                </p>
              </LegalSection>

              <LegalSection title="9. Cookie-uri">
                <p>
                  Site-ul folosește cookie-uri strict necesare pentru funcționarea corectă a
                  paginilor. Harta încorporată de pe pagina de contact este furnizată de Google și
                  poate seta propriile cookie-uri în momentul în care o încarci; în acest caz se
                  aplică și politica de confidențialitate a furnizorului respectiv.
                </p>
                <p>
                  Îți poți șterge sau bloca oricând cookie-urile din setările browserului. Blocarea
                  celor strict necesare poate afecta funcționarea site-ului.
                </p>
                {/* TODO_CLIENT: dacă se adaugă instrumente de analiză sau pixeli de publicitate (Google Analytics, Meta Pixel), este obligatoriu un banner de consimțământ și o listă detaliată a cookie-urilor. */}
              </LegalSection>

              <LegalSection title="10. Dreptul de a depune o plângere">
                <p>
                  Dacă apreciezi că îți prelucrăm datele în mod nelegal, te rugăm să ne scrii mai
                  întâi nouă — de cele mai multe ori lucrurile se rezolvă direct. Ai însă și dreptul
                  de a depune o plângere la Autoritatea Națională de Supraveghere a Prelucrării
                  Datelor cu Caracter Personal (ANSPDCP) —{' '}
                  <a
                    href="https://www.dataprotection.ro"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-ember-600 underline underline-offset-2 transition hover:text-ember-700"
                  >
                    www.dataprotection.ro
                  </a>
                  , precum și dreptul de a te adresa instanței de judecată.
                </p>
              </LegalSection>

              <LegalSection title="11. Modificări ale acestei politici">
                <p>
                  Putem actualiza această politică atunci când se schimbă modul în care lucrăm cu
                  datele sau legislația aplicabilă. Versiunea în vigoare este întotdeauna cea
                  publicată pe această pagină, cu data ultimei actualizări afișată la început.
                </p>
              </LegalSection>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
