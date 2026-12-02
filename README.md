# Koolituste kataloog Õpikeskus

Reacti rakendus, mis kuvab Õpikeskuse koolituste kataloogi. Koolitused on kirjutatud otse koodi sisse ja serverist andmeid ei laadita.

## Võimalused

- Päis koos navigatsiooni ja lemmikute arvuga
- Lehe pealkiri ja sissejuhatus
- Koolituste otsing nime järgi
- Filtreerimine kategooria järgi, koos otsinguga
- Koolituste lemmikuks märkimine ja ainult lemmikute kuvamine
- Populaarsete koolituste jaotis
- Jalus kontaktandmetega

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
│   ├── Catalog.jsx
│   ├── CategoryList.jsx
│   ├── CourseFilters.jsx
│   ├── Footer.jsx
│   ├── Header.jsx
│   ├── Main.jsx
│   ├── Navigation.jsx
│   └── PageHeading.jsx
├── context
│   ├── FavoritesContext.js
│   └── FavoritesProvider.jsx
├── data
│   └── courses.js
├── App.css
├── App.jsx
└── main.jsx
```

Kaardi ja nimekirja komponendid on kaustas `Course`, ülejäänud lehe osad ja filtrid kaustas `components`. Lemmikute kontekst on kaustas `context` ja koolituste andmed kaustas `data`.

## Komponentide hierarhia

```
App
└── FavoritesProvider
    ├── Header [C]
    │   └── Navigation
    ├── Main
    │   ├── PageHeading
    │   ├── Catalog [C]
    │   │   ├── CourseFilters
    │   │   ├── CategoryList
    │   │   └── CourseList
    │   │       └── CourseCard [C]
    │   └── PopularCourses
    │       └── CourseList
    │           └── CourseCard [C]
    └── Footer
```

`[C]` tähendab, et komponent kasutab lemmikute Contexti.

| Komponent           | Ülesanne                                                    | Propsid                                                                      |
| ------------------- | ----------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `App`               | Impordib andmed ja koondab lehe                             | puuduvad                                                                     |
| `FavoritesProvider` | Hoiab lemmikute olekut ja jagab seda kontekstiga            | `children`                                                                   |
| `Header`            | Kuvab ettevõtte nime, navigatsiooni ja lemmikute arvu       | puuduvad                                                                     |
| `Navigation`        | Lehesisesed lingid                                          | puuduvad                                                                     |
| `Main`              | Lehe põhisisu: pealkiri, kataloog ja populaarsed koolitused | `categories`, `courses`, `popularCourses`                                    |
| `PageHeading`       | Lehe pealkiri ja sissejuhatus                               | puuduvad                                                                     |
| `Catalog`           | Hoiab filtrite olekut ja filtreerib nimekirja               | `categories`, `courses`                                                      |
| `CourseFilters`     | Otsinguväli ja valik "Ainult lemmikud"                      | `search`, `onSearchChange`, `showOnlyFavorites`, `onShowOnlyFavoritesChange` |
| `CategoryList`      | Kategooriate nupud                                          | `categories`, `selectedCategory`, `onSelectCategory`                         |
| `CourseList`        | Käib koolitused läbi ja loob igaühe jaoks kaardi            | `courses`, `emptyMessage`                                                    |
| `CourseCard`        | Kuvab ühe koolituse ja lemmiku nupu                         | `id`, `category`, `title`, `description`, `duration`                         |
| `PopularCourses`    | Populaarsete koolituste pealkiri ja nimekiri                | `courses`                                                                    |
| `Footer`            | Kontaktandmed                                               | puuduvad                                                                     |

## Andmete liikumine

Koolituste andmed asuvad failis `src/data/courses.js`. `App` impordib need ja annab propsidena edasi komponendile `Main`, mis annab need edasi komponendile `Catalog`. `Catalog` filtreerib koolitused ja annab tulemuse komponendile `CourseList`. See käib massiivi läbi meetodiga `map` ja loob iga koolituse jaoks ühe `CourseCard` komponendi. Kaart saab propsidena koolituse andmed ja kuvab need oma JSX-is. Seetõttu on kõik kaardid sama kujundusega, aga sisu on igaühel erinev.

```
data/courses.js → App → Main → Catalog → CourseList → CourseCard
                         └──→ PopularCourses → CourseList → CourseCard
```

## Propsid ja olek

Propsidega edastatakse andmeid ülevalt alla ja alamkomponent neid ei muuda. Olekuna hoitakse andmeid, mis muutuvad kasutaja tegevuse tulemusena.

| Olek                | Asukoht             | Tähendus                           |
| ------------------- | ------------------- | ---------------------------------- |
| `search`            | `Catalog`           | otsinguvälja tekst                 |
| `selectedCategory`  | `Catalog`           | valitud kategooria                 |
| `showOnlyFavorites` | `Catalog`           | kas kuvatakse ainult lemmikuid     |
| `favorites`         | `FavoritesProvider` | lemmikuks märgitud koolituste ID-d |

Kuvatav nimekiri `visibleCourses` ei ole olek. See arvutatakse igal renderdamisel olemasolevast olekust, seega ei saa see filtritega vastuollu minna. Otsing, kategooria ja lemmikute filter on eraldi olekud, seega üks ei lähtesta teist.

## Miks lemmikud on Contextis

Lemmikuid vajavad `Header` (arv), `Catalog` (ainult lemmikute vaade) ja `CourseCard` (nupp). Need asuvad komponendipuu eri harudes. Propsidega peaks lemmikud andma `App` komponendist läbi `Main`, `Catalog` ja `CourseList` komponentide, kuigi need ise lemmikuid kaardini viimiseks vaid edasi annaksid. Context teeb `favorites` ja `toggleFavorite` kättesaadavaks igale komponendile `FavoritesProvider` sees. Kui kaardil lemmikut muudetakse, uueneb ka päises olev arv kohe.

Olek luuakse endiselt `useState` abil komponendis `FavoritesProvider`, Context ainult jagab seda. Olekus hoitakse ainult ID-sid ja massiivi ei muudeta otse, vaid luuakse uus massiiv (`filter` või `[...favorites, id]`).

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
├── Main
│   ├── PageHeading
│   ├── CategoryList
│   ├── CourseList
│   │   └── CourseCard
│   └── PopularCourses
└── Footer
```

Iga komponent vastab ühele nähtavale osale lehel ja sellel on üks selge ülesanne. Lõplikus rakenduses on juurde tulnud `Catalog`, `CourseFilters` ja `FavoritesProvider`, aga jaotuse põhimõte on sama.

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

Populaarsete koolituste jaoks ei loonud ma uut kaarti. Kasutasin olemasolevat `CourseList` komponenti, mis kuvab koolitused ükskõik millisest massiivist, mille talle propsina annan. Uus komponent `PopularCourses` lisab ainult pealkirja ja annab `CourseList` komponendile kolmest koolitusest koosneva massiivi. Jaotis asub komponendis `Main` põhinimekirja all ja ei sõltu otsingust ega filtritest. Kuna mõlemad kohad kasutavad sama `CourseCard` komponenti, on kaartide kujundus ühtne ja lemmiku nupp töötab mõlemas kohas samamoodi.

## Ekraanipildid

Koolituste kataloogi vaade:

![Koolituste kataloogi vaade](koolituste-kataloog/document/screenshots/kataloog.png)

Populaarsete koolituste jaotis:

![Populaarsete koolituste jaotis](koolituste-kataloog/document/screenshots/populaarsed.png)

Otsing ja kategooriafilter:

![Koolituste vaade otsingu ja kategooriafiltriga](koolituste-kataloog/document/screenshots/otsing-ja-kategooria.png)

Lemmikute vaade ja lemmikute arv päises:

![Lemmikute vaade ja lemmikute arv päises](koolituste-kataloog/document/screenshots/lemmikud.png)

## Dokumentatsioon

Otsingu, kategooriafiltri, lemmikute ja Contexti ülesande vastused, komponentide skeem ja kaitsmise märkmed on eraldi dokumendis:

- [Andmete edastamine ja oleku haldamine Reactis](koolituste-kataloog/document/Andmete_edastamine.md)
