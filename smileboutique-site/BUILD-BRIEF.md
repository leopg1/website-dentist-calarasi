# Smile Boutique — brief de construcție (pentru agenții care scriu paginile)

**Proiect:** site React 19 + Vite + TypeScript + Tailwind v4 + react-router-dom + lucide-react
pentru **Smile Boutique — Clinică Dentară Călărași**.

Designul este preluat 1:1 dintr-un proiect anterior (DentaLine): **aceleași utilitare CSS,
aceleași componente, același ritm vizual**. Voi schimbați DOAR conținutul, imaginile și
paleta (deja schimbată global). **NU reproiectați nimic.**

---

## 1. Sursa de conținut — OBLIGATORIU

`../BRIEF-CLINICA-SMILE-BOUTIQUE.md` — brief complet cu date de contact, servicii, echipă,
recenzii reale și **textele de marketing verbatim ale clinicii** (secțiunea 7 — refolosiți-le).

`src/lib/site.ts` — datele centrale (contact, servicii, echipă, testimoniale, statistici).
**Importați de acolo. NU hardcodați telefonul, adresa, ratingul, numele.**

### ⛔ Regula de aur: NU INVENTAȚI DATE
Clinica are o prezență online subțire. Multe lucruri **nu se știu** și nu au voie să fie
inventate. Concret, **NU** scrieți nicăieri:
- prețuri sau tarife (nimic public nu e cunoscut);
- ani de experiență, număr de pacienți, număr de implanturi, procente, „peste X ani";
- premii, certificări, acreditări, apartenențe profesionale;
- parteneriate (MedLife, tbi bank, bănci, asigurări, rate) — **nu există niciunul confirmat**;
- mărci de aparatură (Zumax, Straumann, Invisalign etc.) — dotarea nu e cunoscută;
- nume de medici în afara celor 3 din `site.ts`;
- garanții („garanție 10 ani"), promisiuni de rezultat, superlative medicale.

Ce ESTE confirmat și se poate folosi liber: cele 11 servicii, zirconiul monolit cu cele 3
argumente (rezistență / estetică naturală / biocompatibilitate), endodonția la microscop,
igienizarea (detartraj + air-flow + periaj profesional), cazurile clinice descrise în postări,
ratingul 4,8★ din 89 de recenzii, cele 3 nume de medici, contactul, programul.

Dacă aveți nevoie de o informație care lipsește: **reformulați ca să nu fie nevoie de ea**.
Dacă e absolut necesară, lăsați un comentariu `{/* TODO_CLIENT: ... */}` în cod și scrieți
textul prudent, fără cifră.

---

## 2. Utilitare CSS predefinite — folosiți-le, nu reinventați

- `container-site` — container max-w-7xl centrat
- `section-pad` — padding vertical standard
- `eyebrow` — etichetă mică uppercase, roșu brand, deasupra titlurilor
- `h-display` — titluri serif (adăugați mărimea: `text-4xl md:text-5xl`)
- `card-surface` — card alb rotunjit cu bordură + umbră
- `btn-primary` (roșu brand), `btn-secondary` (contur), `btn-ghost-light` (pe fundal închis)
- `nav-link`, `quote-serif`

### Paleta (deja aplicată global — folosiți DOAR aceste nume)
| Token | Rol | Notă |
|---|---|---|
| `azure-50…950` | **primar** — albastrul corporate din bannerele clinicii | `azure-950` = fundaluri închise, `azure-50` = secțiuni alternante |
| `ember-50…900` | **accent/CTA** — roșul din logo | `ember-600` = butoane, `ember-600` = eyebrow |
| `teal-50…900` | detalii, iconuri secundare | turcoazul graficelor „Știai că…" |
| `gold-400/500` | doar rating/stele | |
| `cream`, `ink` | fundal body / text | |

⚠️ Nu există `plum` sau `coral` — au fost redenumite. Nu folosiți `blue-*`/`slate-*` din Tailwind.

---

## 3. Componente partajate (import din `src/components/`)

- `Reveal` — animație la scroll: `<Reveal delay={0.1}>…</Reveal>`
- `SectionHeading` — `{eyebrow, title, intro, align, light}`
- `CTABand` — banda finală de conversie; puneți-o la finalul fiecărei pagini care NU folosește `ServiceLayout`
- `ServiceLayout` — **OBLIGATORIU** pentru paginile de servicii:
  `{slug, metaTitle, metaDescription, eyebrow, title, intro, heroImage, heroImageAlt, highlights?, ctaTitle?, badge?, children}`
- `BeforeAfter` — slider; **cere două fișiere separate înainte/după — NU avem așa ceva, deci NU îl folosiți**
- `usePageMeta(title, description)` din `src/lib/seo.ts` — apelați-l în FIECARE pagină fără `ServiceLayout`
- `VideoLoop`, `CaseVideo` — **NU le folosiți, clinica nu are videoclipuri**

**NU modificați:** `App.tsx`, `lib/site.ts`, `lib/seo.ts`, `lib/faq.ts`, `index.css`,
`Header`, `Footer`, `Logo`, `CTABand`, `Reveal`, `SectionHeading`, `ServiceLayout`,
sau paginile altui agent.

---

## 4. Manifest media — folosiți DOAR aceste fișiere

Toate sunt fotografii **reale** ale clinicii, descărcate de pe Facebook-ul lor.

### `/media/clinic/`
| Fișier | Ce e | Rezoluție |
|---|---|---|
| `hero-colaj.jpg` | **cel mai bun cadru** — colaj orizontal: echipa (5 persoane) + logo pe perete + medic la microscop + cabinet | 3138×1336 |
| `cabinet-unit-dentar.jpg` | interiorul cabinetului cu unit dentar, colegă în prim-plan | 1600×1068 |

### `/media/team/`
| Fișier | Ce e | Rezoluție |
|---|---|---|
| `dr-cristina-paraschiv.jpg` | portret studio, uniformă gri, fundal antracit — **fondatoarea** | 1655×2048 |
| `dr-moraru-roxana.jpg` | portret în cabinet, uniformă bleumarin | 1066×1600 |
| `dr-tofan-dan.jpg` | portret masculin, uniformă bleumarin | 640×640 ⚠️ mic |
| `medic-portret-2.jpg` | portret feminin, uniformă bleumarin, fundal alb | 1834×2048 |
| `asistenta-1.jpg` | portret, uniformă verde fistic | 2048×1367 |
| `asistenta-2.jpg` | portret, păr roz, uniformă verde | 2048×1367 |
| `echipa-candid.jpg` | **echipa râzând în cabinet** — cel mai cald cadru | 1600×1068 |
| `echipa-colaj.jpg` | colaj: cabinet + două portrete | 2048×1365 |
| `portret-arhiva-a.jpg`, `portret-arhiva-b.jpg` | portrete de arhivă (2018), stil diferit — folosiți cu reținere | ~1200×1800 |

### `/media/cases/` — cazuri clinice reale (înainte/după în aceeași imagine)
| Fișier | Ce arată |
|---|---|
| `reabilitare-implanturi-1.jpg` / `-2.jpg` | reabilitare orală completă, 3 implanturi + coroane zirconiu (1206×1507) |
| `hollywood-smile-zirconiu.jpg` | before/after — lucrare zirconiu pe 6 dinți frontali |
| `reconstructie-coroana-zirconiu.jpg` | before/after — dinte cu distrucție severă → canal + pivot + coroană |
| `fatete-ceramica-punte.jpg` | before/after — fațete ceramică + coroană + punte |
| `zirconiu-monolit.jpg` | banner clinicii cu rezultat zirconiu monolit |
| `before-after-frontali.jpg` | before/after frontali |
| `caz-vertical.jpg` | cadru vertical 720×1280 (miniatură reel) |
| `arhiva-01…05.jpg` | cazuri mai vechi, 600–710px ⚠️ mici; unele au watermark „FramaticApp" |

⚠️ **Cazurile clinice sunt fotografii intraorale de pacienți.** Pe pagina `/cazuri` puneți
o notă că sunt publicate cu acordul pacienților. (Consimțământul GDPR e în sarcina clinicii —
vezi TODO din brief.)

### `/media/services/`
| Fișier | Ce e |
|---|---|
| `radiografie-mare.jpg` | radiografie panoramică parțială, 960×748 — cea mai bună |
| `radiografie-1.jpg`, `-2.jpg`, `-3.jpg` | radiografii retroalveolare, mici (326–483px) |
| `parodontologie.jpg` | **stock** — gingie inflamată |
| `ortodontie.jpg` | **stock** — tânără cu aparat dentar |
| `educational-irigator.jpg` | grafic educațional al clinicii despre irigatorul oral |

### `/media/brand/`
`logo-semnalistica.jpg` (logo fizic pe perete), `tagline-confident-smile.jpg`,
`banner-zirconiu.jpg` (bannere de marketing ale clinicii).

### ⚠️ Ce NU avem — proiectați în jurul lipsei
- **fotografii de recepție / sală de așteptare / sterilizare / aparatură** — există UN singur
  cadru de interior. Nu construiți galerii de clinică.
- **niciun videoclip.**
- **nicio fotografie de pedodonție** (copii) și **niciuna de igienizare/detartraj**.
- perechi separate înainte/după (sunt combinate într-o singură imagine).

Pentru secțiunile unde lipsește imaginea potrivită: folosiți layout tipografic (carduri, liste
de pași, citate mari, fundal `azure-950`) în loc să forțați o poză nepotrivită. Este preferabil
un bloc bine compus fără imagine decât o imagine care induce în eroare.

---

## 5. Reguli tehnice

1. **Limba: română, cu diacritice corecte**, pentru tot textul vizibil.
2. **Accesibilitate:** un singur `<h1>` per pagină, ierarhie H1→H2→H3, alt-uri descriptive
   în română, text pe imagini doar cu overlay `bg-azure-950/60` sau mai închis.
3. **Responsive mobile-first:** verificați mental 375 / 768 / 1280px. Fără overflow orizontal.
4. **Imagini:** `loading="lazy"` (mai puțin hero), `object-cover`, aspect-ratio fix ca să nu
   sară layoutul. Portretele de echipă: `object-cover object-top`.
5. **Animații:** doar `Reveal` + micro-hover (`hover:-translate-y-1 transition`).
6. **Ton editorial:** cald, direct, la persoana a II-a („îți", „te"). Fraze scurte. Fără
   jargon medical nejustificat — și fără limbaj publicitar gonflat.
7. La final rulați din `smileboutique-site/`: `npx tsc -b --noEmit` — zero erori pe fișierele voastre.
