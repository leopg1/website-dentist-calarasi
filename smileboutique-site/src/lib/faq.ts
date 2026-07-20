/**
 * Întrebări frecvente — afișate pe pagina de Contact.
 *
 * ⚠️ Răspunsurile sunt formulate strict pe baza serviciilor confirmate public
 * (vezi BRIEF-CLINICA-SMILE-BOUTIQUE.md). NU conțin prețuri, promisiuni de
 * decontare sau parteneriate — nimic din toate acestea nu e confirmat.
 * TODO_CLIENT: de revizuit împreună cu clinica înainte de lansare.
 */

export type FaqItem = { q: string; a: string }

export const faqItems: FaqItem[] = [
  {
    q: 'Cât costă o consultație?',
    a: 'Sună-ne la 0724 761 608 pentru tariful actual. La consultație primești evaluarea completă și planul de tratament, cu opțiunile și costurile explicate pe înțelesul tău, înainte să începem ceva.',
  },
  {
    q: 'Tratamentele dor?',
    a: 'Lucrăm cu anestezie locală și în ritmul tău. Pacienții ne scriu în recenzii despre „cea mai minunată și excelentă interacțiune cu medicul stomatolog" — tocmai pentru că ne ocupăm de durere înainte să devină o problemă.',
  },
  {
    q: 'Tratați și copii?',
    a: 'Da. Pedodonția este una dintre specialitățile clinicii, iar prima vizită o tratăm ca pe o vizită de acomodare: fără grabă și fără proceduri pentru care cel mic nu e pregătit.',
  },
  {
    q: 'Trebuie să fac radiografia în altă parte?',
    a: 'Nu — radiologia dentară se face la noi în clinică, în timpul consultației. Diagnosticul corect începe cu imaginea corectă.',
  },
  {
    q: 'Cât durează un implant dentar?',
    a: 'Inserarea implantului durează de regulă sub o oră. Integrarea în os cere câteva luni, după care se montează lucrarea protetică finală. Calendarul exact ți-l dăm la consultație, după radiografie.',
  },
  {
    q: 'De ce zirconiu și nu metalo-ceramică?',
    a: 'Zirconiul monolit are rezistență ridicată (merge inclusiv în zonele laterale ale arcadelor), un aspect translucid apropiat de dintele natural și este biocompatibil — prietenos cu gingiile și hipoalergenic.',
  },
]

/** Subsetul afișat pe pagina de Contact, lângă formular. */
export const contactFaq = faqItems.slice(0, 4)
