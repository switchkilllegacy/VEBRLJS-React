# Koolituste kataloog Õpikeskus

Reacti rakendus, mis kuvab Õpikeskuse koolituste kataloogi. Koolitused on kirjutatud otse koodi sisse ja serverist andmeid ei laadita.

## Võimalused

- Päis koos navigatsiooniga
- Lehe pealkiri ja sissejuhatus
- Kategooriate nupud
- Kõigi koolituste nimekiri kaartidena
- Populaarsete koolituste jaotis
- Jalus kontaktandmetega

Kategooriate nupud on hetkel ainult kuvamiseks ja koolitusi veel ei filtreeri.

## Projekti käivitamine

```bash
cd koolituste-kataloog
npm install
npm run dev
```

Ava terminalis kuvatud aadress brauseris.

## Projekti struktuur

```
src
├── components
│   ├── Course
│   │   ├── CourseCard.jsx
│   │   ├── CourseList.jsx
│   │   └── PopularCourses.jsx
│   ├── CategoryList.jsx
│   ├── Footer.jsx
│   ├── Header.jsx
│   ├── Navigation.jsx
│   └── PageHeading.jsx
├── App.css
├── App.jsx
└── main.jsx
```

Koolitustega seotud komponendid on eraldi kaustas `Course`, ülejäänud lehe osad asuvad kaustas `components`.

## Komponentide hierarhia

```
App
├── Header
│   └── Navigation
├── main
│   ├── PageHeading
│   ├── CategoryList
│   ├── CourseList
│   │   └── CourseCard
│   └── PopularCourses
│       └── CourseList
│           └── CourseCard
└── Footer
```

`main` on tavaline HTML element, mitte eraldi komponent.

| Komponent        | Ülesanne                                         | Propsid                                        |
| ---------------- | ------------------------------------------------ | ---------------------------------------------- |
| `App`            | Hoiab koolituste andmeid ja koondab lehe         | puuduvad                                       |
| `Header`         | Kuvab ettevõtte nime ja sisaldab navigatsiooni   | puuduvad                                       |
| `Navigation`     | Lehesisesed lingid                               | puuduvad                                       |
| `PageHeading`    | Lehe pealkiri ja sissejuhatus                    | puuduvad                                       |
| `CategoryList`   | Kategooriate nupud                               | puuduvad                                       |
| `CourseList`     | Käib koolitused läbi ja loob igaühe jaoks kaardi | `courses`                                      |
| `CourseCard`     | Kuvab ühe koolituse andmed                       | `category`, `title`, `description`, `duration` |
| `PopularCourses` | Populaarsete koolituste pealkiri ja nimekiri     | `courses`                                      |
| `Footer`         | Kontaktandmed                                    | puuduvad                                       |

## Andmete liikumine

Koolituste massiiv asub komponendis `App`. Sealt antakse see propsina edasi komponendile `CourseList`, mis käib massiivi läbi meetodiga `map` ja loob iga koolituse jaoks ühe `CourseCard` komponendi. Kaart saab propsidena kategooria, pealkirja, kirjelduse ja kestuse ning kuvab need oma JSX-is. Seetõttu on kõik kaardid sama kujundusega, aga sisu on igaühel erinev.

Populaarsete koolituste jaoks luuakse `App` komponendis eraldi massiiv `popularCourses`, mis antakse edasi komponendile `PopularCourses`. See kasutab sama `CourseList` komponenti, nii et kaartide koodi ei pea kordama.

```
App
├── courses ──────────────> CourseList ──> CourseCard
└── popularCourses ──> PopularCourses ──> CourseList ──> CourseCard
```

## Kolme struktuuri võrdlus

Kõigi kolme lahenduse puhul on kasutajaliides sama: päis navigatsiooniga, pealkiri, kategooriad, koolituste kaardid ja jalus.

### A. Üks suur komponent

```
App
```

Kogu kasutajaliides on ühes komponendis. Päis, lingid, kategooriad, kaardid ja jalus on kõik kirjutatud otse `App` JSX-i sisse.

### B. Väga palju väikeseid komponente

```
App
├── Header
│   ├── Logo
│   └── Navigation
│       └── NavLink
├── Main
│   ├── PageTitle
│   ├── PageIntro
│   ├── CategoryList
│   │   └── CategoryButton
│   └── CourseList
│       └── CourseCard
│           ├── CourseCategory
│           ├── CourseTitle
│           ├── CourseDescription
│           └── CourseDuration
└── Footer
    └── ContactInfo
```

Iga väike element on eraldi komponent, näiteks kaardi pealkiri ja kestus.

### C. Vastutuse järgi jaotatud komponendid (valitud lahendus)

```
App
├── Header
│   └── Navigation
├── main
│   ├── PageHeading
│   ├── CategoryList
│   ├── CourseList
│   │   └── CourseCard
│   └── PopularCourses
└── Footer
```

Iga komponent vastab ühele nähtavale osale lehel ja sellel on üks selge ülesanne.

### Küsimused

**Millist lahendust on kõige lihtsam mõista?**
Lahendus C. Komponentide nimed vastavad sellele, mida lehel näha on. A on alguses lihtne, aga fail muutub kiiresti pikaks. B puhul tuleb ühe kaardi nägemiseks avada palju väikeseid faile.

**Kui lihtne on muuta ainult koolituste kuvamise osa?**
A puhul tuleb õige koht suurest failist üles otsida ja muutes võib kogemata puudutada ka teisi osi. B puhul tuleb muuta mitut väikest faili. C puhul piisab komponendist `CourseCard`, paigutuse muutmiseks komponendist `CourseList`.

**Kus tekib kõige tõenäolisemalt korduv kood?**
Lahenduses A, sest iga kaart, link ja kategooria tuleb eraldi välja kirjutada. C puhul on kordusi vähe, sest üks `CourseCard` kuvatakse kõigi koolituste jaoks.

**Milliseid komponente saab kasutada ka mujal?**
Lahenduses C saab `CourseList` ja `CourseCard` kasutada igal pool, kus on vaja koolitusi näidata. Rakenduses kasutab `CourseList` komponenti nii põhinimekiri kui ka `PopularCourses`. B puhul on enamik komponente, näiteks pealkiri, liiga lihtsad, et neid taaskasutada.

**Mis probleemid tekivad liiga paljude väikeste komponentidega?**
Propsid tuleb edastada läbi mitme taseme, faile on palju ja nimesid tuleb palju välja mõelda. Uuel lugejal on raske leida, kus mingi osa asub. Komponendid lisavad vahekihte, aga taaskasutust juurde ei tule.

**Millise lahenduse valisin ja miks?**
Valisin lahenduse C. Iga komponent vastab ühele osale lehel. `CourseCard` on ainus tõeliselt korduv osa ja koolituste kuvamist saab muuta ühes kohas, ilma et peaks teisi osi puutuma. Pealkirja ja kestust ei ole eraldi komponentideks tehtud, sest neid ei kasutata kuskil mujal kui kaardil.

## Populaarsete koolituste jaotis

Populaarsete koolituste jaoks ei loonud ma uut kaarti. Kasutasin olemasolevat `CourseList` komponenti, mis kuvab koolitused ükskõik millisest massiivist, mille talle propsina annan. Uus komponent `PopularCourses` lisab ainult pealkirja ja annab `CourseList` komponendile kolmest koolitusest koosneva massiivi. Jaotis asub `main` sees põhinimekirja all. Kuna mõlemad kohad kasutavad sama `CourseCard` komponenti, on kaartide kujundus ühtne ja kujundust saab muuta ühes kohas.

## Ekraanipildid

Koolituste kataloogi esialgne vaade:

![Koolituste kataloogi esialgne vaade](screenshots/esialgne.png)

Vaade koos populaarsete koolituste jaotisega:

![Koolituste kataloog populaarsete koolitustega](screenshots/populaarsed.png)
