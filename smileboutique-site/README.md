# Smile Boutique — site clinică dentară Călărași

Site de prezentare pentru **Smile Boutique**, clinică dentară din Călărași
(Str. Luceafărului, Bl. E3 · 0724 761 608).

**Stadiu: draft de lucru.** Conținutul a fost construit exclusiv din surse publice
(pagina de Facebook a clinicii + directoare medicale). Există date care lipsesc și
care trebuie confirmate de clinică înainte de lansare — vezi secțiunea
[Înainte de lansare](#înainte-de-lansare).

---

## Stack

React 19 · Vite · TypeScript · Tailwind CSS v4 · react-router-dom · lucide-react

```bash
npm install
npm run dev       # server de dezvoltare
npm run build     # tsc -b && vite build  →  dist/
npm run preview   # verifică build-ul de producție local
npm run lint      # oxlint
```

---

## De unde vine designul

Designul este **reutilizat intenționat** dintr-un proiect anterior (site-ul clinicii
DentaLine din Galați), la cererea explicită a clientului, pentru economie de timp.
Ce s-a păstrat: structura de componente, utilitarele CSS, ritmul vizual, tipografia
(Cormorant Garamond + Manrope), sistemul de animații.

Ce s-a schimbat integral: **paleta de culori** (rescrisă pe brandul Smile Boutique),
**tot conținutul**, **toate imaginile**, **logo-ul**, structura de rute și datele SEO.

---

## Structură

```
src/
  lib/site.ts          ← DATELE CENTRALE (contact, servicii, echipă, recenzii)
  lib/seo.ts           ← usePageMeta + BASE_URL
  lib/faq.ts           ← întrebări frecvente
  index.css            ← tema Tailwind v4 + utilitarele partajate
  components/          ← Header, Footer, Logo, CTABand, ServiceLayout, Reveal…
  pages/               ← paginile de nivel 1
  pages/servicii/      ← cele 11 pagini de serviciu
public/media/
  brand/  clinic/  team/  cases/  services/
```

`src/lib/site.ts` este sursa unică de adevăr pentru contact, servicii, echipă și
recenzii. **Nu hardcodați telefonul, adresa sau ratingul în pagini** — importați de acolo.

`BUILD-BRIEF.md` conține regulile de construcție și manifestul media complet.

---

## Paleta de brand

Extrasă din materialele existente ale clinicii (bannere, uniforme, semnalistică):

| Token | Hex de bază | Rol |
|---|---|---|
| `azure-*` | `#2E6DB4` / `#12263F` | primar — albastrul corporate din bannerele clinicii |
| `ember-*` | `#D0202A` | accent & CTA — roșul din logo |
| `teal-*` | `#3FBFB0` | detalii — turcoazul graficelor educaționale |
| `gold-*` | `#D4AF6A` | exclusiv rating/stele |

---

## Imagini

Toate fotografiile din `public/media/` sunt **fotografii reale ale clinicii**,
descărcate de pe pagina lor de Facebook și organizate pe categorii. Arhiva sursă
completă (40 de imagini, cu denumiri descriptive) se află în `../poze/`.

Două excepții marcate ca atare: `services/parodontologie.jpg` și
`services/ortodontie.jpg` sunt **imagini stock** publicate de clinică, nu cazuri proprii.

### Lipsuri de material foto
- un singur cadru de interior (`clinic/cabinet-unit-dentar.jpg`) — nu există recepție,
  sală de așteptare, sterilizare, aparatură;
- nicio fotografie de pedodonție (copii) și niciuna de igienizare/detartraj;
- niciun videoclip;
- `team/dr-tofan-dan.jpg` are doar 640×640.

Paginile afectate au fost construite tipografic, fără a forța imagini nepotrivite.

---

## Înainte de lansare

Căutați `TODO_CLIENT` în tot proiectul — marchează fiecare loc care are nevoie de
confirmare din partea clinicii.

### Blocante
1. **Denumire juridică, CUI, nr. Reg. Com.** — obligatorii în footer. Câmpurile
   `site.cui` și `site.regCom` sunt goale acum și se randează condiționat.
2. **Programul de lucru** — sursele publice se contrazic. Varianta implementată
   (ture alternante) vine de la medici-stomatologi.ro; Google afișează L–V 9–18.
3. **Consimțământ GDPR scris** pentru fotografiile de cazuri clinice de pe `/cazuri`.
4. **Codul poștal** — 910160 (Facebook) vs 910134 (Google, folosit în schema.org).
5. **Logo vectorial** — logo-ul din `Logo.tsx` și `favicon.svg` este o reconstrucție
   SVG după fotografia semnalisticii din clinică.
6. **Domeniul final** — înlocuiți `smileboutique.ro` în `src/lib/seo.ts`,
   `index.html`, `public/robots.txt`, `public/sitemap.xml`.
7. **Politica de confidențialitate** — draft, necesită revizuire juridică.

### Importante
8. Numele și rolurile pentru cei 3 membri ai echipei fără nume public
   (`unnamedTeam` în `site.ts`).
9. Specializarea completă a Dr. Tofan Dan (ecusonul era parțial lizibil).
10. Ședință foto pentru interiorul clinicii.
11. Listă de prețuri — **nu există niciun preț în site**, deliberat.
12. URL Instagram (`site.instagram` e gol → linkurile sociale se ascund automat).
13. Confirmare că 0724 761 608 are WhatsApp Business.
14. Tipul aparaturii radiologice și ortodontice oferite.

### Ce NU e în site, deliberat
Prețuri, ani de experiență, număr de pacienți, premii, certificări, parteneriate
(MedLife/tbi bank/asigurări), mărci de aparatură, garanții. Niciuna dintre aceste
informații nu a putut fi verificată din surse publice, deci nu a fost inventată.

---

## Formular de contact

`src/components/contact/ContactForm.tsx` este momentan doar front-end.
**TODO_CLIENT:** conectați-l la un backend sau serviciu de formulare și adăugați
o casetă de consimțământ GDPR înainte de a colecta date reale.
