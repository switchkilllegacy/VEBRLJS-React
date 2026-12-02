# Andmete edastamine ja oleku haldamine Reactis

[Tagasi avalehele](../../README.md)

Selles dokumendis on otsingu, kategooriafiltri, lemmikute ja Contexti ülesande vastused. Rakendust täiendati olemasoleva lahenduse peal, uut rakendust ei loodud.

## 1. Olemasoleva lahenduse analüüs

Enne muudatusi olid rakenduse olulised osad järgmised:

- Koolituste andmed olid komponendis `App` ja need anti propsidena edasi.
- Koolituste nimekirja kuvas `CourseList`.
- Ühte koolitust kuvas `CourseCard`.
- Rakenduse päis oli `Header`.

Kõik andmed liikusid propsidena ülevalt alla ja rakenduses ei olnud olekut. Muudatuste käigus viidi andmed faili `src/data/courses.js`, lisati `Main`, `Catalog` ja `CourseFilters` ning `CourseCard` sai juurde propsi `id`, sest lemmiku märkimiseks peab kaart teadma oma koolituse identifikaatorit.

## 2. Komponentide skeem

Tärniga `[C]` märgitud komponendid kasutavad lemmikute konteksti.

```
App
└── FavoritesProvider        hoiab lemmikute olekut ja jagab konteksti
    ├── Header [C]           loeb favorites, kuvab lemmikute arvu
    │   └── Navigation
    ├── Main
    │   ├── PageHeading
    │   ├── Catalog [C]      olek: search, selectedCategory, showOnlyFavorites
    │   │   │                loeb favorites, filtreerib nimekirja
    │   │   ├── CourseFilters    otsinguväli ja "Ainult lemmikud"
    │   │   ├── CategoryList     kategooria valik
    │   │   └── CourseList       saab filtreeritud koolitused
    │   │       └── CourseCard [C]   loeb favorites, kasutab toggleFavorite
    │   └── PopularCourses
    │       └── CourseList
    │           └── CourseCard [C]
    └── Footer
```

## 3. Propsid ja olek

**Propsidega edastatavad andmed:**

| Komponent        | Propsid                                                                      |
| ---------------- | ---------------------------------------------------------------------------- |
| `Main`           | `categories`, `courses`, `popularCourses`                                    |
| `Catalog`        | `categories`, `courses`                                                      |
| `CourseFilters`  | `search`, `onSearchChange`, `showOnlyFavorites`, `onShowOnlyFavoritesChange` |
| `CategoryList`   | `categories`, `selectedCategory`, `onSelectCategory`                         |
| `CourseList`     | `courses`, `emptyMessage`                                                    |
| `CourseCard`     | `id`, `category`, `title`, `description`, `duration`                         |
| `PopularCourses` | `courses`                                                                    |

**Olekuna hallatavad andmed:**

| Olek                | Asukoht             | Tähendus                           |
| ------------------- | ------------------- | ---------------------------------- |
| `search`            | `Catalog`           | otsinguvälja tekst                 |
| `selectedCategory`  | `Catalog`           | valitud kategooria                 |
| `showOnlyFavorites` | `Catalog`           | kas kuvatakse ainult lemmikuid     |
| `favorites`         | `FavoritesProvider` | lemmikuks märgitud koolituste ID-d |

Kuvatavat nimekirja `visibleCourses` ei hoita olekus. See arvutatakse igal renderdamisel olemasolevast olekust, seega ei saa nimekiri filtritega vastuollu minna. Otsing, kategooria ja lemmikute filter on eraldi olekud, seega üks ei lähtesta teist.

## 4. Main eraldi komponendina

Õpetaja tagasiside põhjal tehti lehe põhisisu eraldi komponendiks `Main`. Varem oli `main` lihtsalt HTML element komponendis `App`. Nüüd on `App` lühike: ta impordib andmed, ümbritseb lehe komponendiga `FavoritesProvider` ja annab andmed edasi komponendile `Main`.

```jsx
<FavoritesProvider>
  <div className="app" id="avaleht">
    <Header />
    <Main
      categories={categories}
      courses={courses}
      popularCourses={popularCourses}
    />
    <Footer />
  </div>
</FavoritesProvider>
```

`Main` sisaldab semantilist elementi `main` ja selle sees komponente `PageHeading`, `Catalog` ning `PopularCourses`. Nii on iga lehe osa eraldi komponent ja `App` ei pea teadma, mis põhisisu sees toimub.

## 5. Otsing ja filtreerimine

Filtrite olek asub komponendis `Catalog`, sest otsingut ja kategooriat vajavad nii filtrid kui ka koolituste nimekiri. Nende ühine vanem on `Catalog`.

```jsx
const [search, setSearch] = useState('');
const [selectedCategory, setSelectedCategory] = useState('Kõik');
const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);
```

Kuvatav nimekiri arvutatakse nende olekute põhjal:

```jsx
const visibleCourses = courses.filter((course) => {
  const matchesSearch = course.title
    .toLowerCase()
    .includes(search.trim().toLowerCase());
  const matchesCategory =
    selectedCategory === 'Kõik' || course.category === selectedCategory;
  const matchesFavorite = !showOnlyFavorites || favorites.includes(course.id);

  return matchesSearch && matchesCategory && matchesFavorite;
});
```

Iga koolituse kohta kontrollitakse kolme tingimust ja koolitus jääb nimekirja ainult siis, kui kõik kolm kehtivad. Otsing leiab koolituse ka osalise nime järgi, sest kasutatakse meetodit `includes` ja tekst viiakse väiketähtedeks. Kui nimekiri jääb tühjaks, näitab `CourseList` teadet `emptyMessage`.

Otsinguväli on seotud olekuga: `value={search}` näitab praegust teksti ja `onChange` uuendab olekut iga tähe juures. Kategooria nupud kutsuvad `onSelectCategory(category)`, mis on tegelikult `setSelectedCategory`. Kuna otsing ja kategooria on eraldi olekud, ei lähtesta üks teist.

## 6. Lemmikute lisamine ja eemaldamine

`FavoritesProvider` hoiab massiivi koolituste ID-dega ja funktsiooni `toggleFavorite`:

```jsx
function toggleFavorite(courseId) {
  if (favorites.includes(courseId)) {
    setFavorites(favorites.filter((id) => id !== courseId));
  } else {
    setFavorites([...favorites, courseId]);
  }
}
```

Kui koolitus on juba lemmik, eemaldatakse see massiivist meetodiga `filter`. Kui ei ole, tehakse uus massiiv, kus on vanad ID-d ja uus ID juures. Olekut ei muudeta otse, sest React märkab muutust ainult siis, kui massiiv on uus.

`CourseCard` loeb konteksti funktsiooniga `useContext` ja otsustab nupu teksti selle põhjal, kas ID on lemmikute seas:

```jsx
const { favorites, toggleFavorite } = useContext(FavoritesContext);
const isFavorite = favorites.includes(id);
```

`Header` kasutab sama konteksti ja kuvab `favorites.length`. Kui kaardil nuppu vajutatakse, muutub olek Provideris, React renderdab konteksti kasutavad komponendid uuesti ja päise arv uueneb kohe.

## 7. Miks lemmikud on Contextis

Lemmikuid vajavad `Header` (arv), `Catalog` (ainult lemmikute vaade) ja `CourseCard` (nupp). Need asuvad komponendipuu eri harudes. Propsidega peaks lemmikud andma `App` komponendist läbi `Main`, `Catalog` ja `CourseList` komponentide. `CourseList` ei kasuta lemmikuid ise, ta annaks need ainult edasi. Seda nimetatakse props drilling'uks.

Context teeb `favorites` ja `toggleFavorite` kättesaadavaks igale komponendile `FavoritesProvider` sees. Kui `CourseCard` muudab lemmikuid, renderdatakse konteksti kasutavad komponendid uuesti ja päises olev arv uueneb kohe.

Context ei asenda `useState`-i. Olek luuakse endiselt `useState`-iga komponendis `FavoritesProvider`, Context ainult jagab seda.

**Failid:**

- `src/context/FavoritesContext.js` loob konteksti `createContext`-iga.
- `src/context/FavoritesProvider.jsx` hoiab olekut ja annab väärtuse edasi.
- Kontekst ja Provider on eraldi failides, sest projekti ESLint lubab komponendi failist eksportida ainult komponente.

Olekus hoitakse ainult koolituste ID-sid, mitte terveid koolitusi.

## 8. Populaarsed koolitused ja lemmikud

`PopularCourses` kasutab sama `CourseList` ja `CourseCard` komponenti nagu põhinimekiri. Seetõttu on kaartide kujundus ühtne ja lemmiku nupp töötab mõlemas kohas samamoodi. Kuna lemmikud on salvestatud koolituse ID järgi, on sama koolitus märgitud lemmikuks ka siis, kui märkisid selle populaarsete koolituste jaotises ja leiad selle hiljem põhinimekirjast.

Populaarsed koolitused ei sõltu otsingust ega filtritest, sest `PopularCourses` asub komponendist `Catalog` väljaspool ja saab oma massiivi otse komponendilt `Main`. See hoiab jaotise lihtsana ja alati nähtavana.

## 9. Testimine

Kasutusjuhud, mida rakenduses kontrolliti:

| Kasutusjuht                                     | Tulemus                                           |
| ----------------------------------------------- | ------------------------------------------------- |
| Otsin nimekirjas olevat koolitust (`andmete`)   | leitakse sobivad koolitused ka osalise nime järgi |
| Otsin koolitust, mida ei ole (`olematu`)        | kuvatakse teade                                   |
| Valin kategooria ja kasutan otsingut            | mõlemad tingimused kehtivad                       |
| Muudan kategooriat                              | otsingutekst jääb alles                           |
| Muudan otsingut                                 | valitud kategooria jääb alles                     |
| Märgin mitu koolitust lemmikuks                 | päise arv suureneb kohe                           |
| Eemaldan ühe lemmiku                            | päise arv väheneb kohe                            |
| Avan ainult lemmikute vaate                     | kuvatakse ainult lemmikud                         |
| Võrdlen päise arvu nimekirjaga                  | arvud klapivad                                    |
| Märgin lemmiku populaarsete koolituste jaotises | sama koolitus on märgitud ka põhinimekirjas       |

## 10. Ekraanipildid

### Otsing ja kategooriafilter

![Koolituste vaade otsingu ja kategooriafiltriga](screenshots/otsing-ja-kategooria.png)

### Lemmikute vaade ja lemmikute arv päises

![Lemmikute vaade ja lemmikute arv päises](screenshots/lemmikud.png)

## 11. Kaitsmise märkmed

**Kus luuakse ja muudetakse otsingu ning kategooria olekut?**
Need luuakse failis `Catalog.jsx` funktsiooniga `useState`. Muutmise funktsioonid `setSearch` ja `setSelectedCategory` antakse propsidena komponentidele `CourseFilters` ja `CategoryList`, kus neid kutsutakse sündmuste käsitlejates (`onChange` ja `onClick`).

**Miks Reacti olekut ei muudeta otse?**
Otsene muutmine ei anna Reactile teada, et komponenti tuleb uuesti renderdada. Massiivi puhul võrdleb React viidet, seega `push` jätaks viite samaks. Seetõttu luuakse uus massiiv, kasutades `[...favorites, id]` või `filter`.

**Kus luuakse Context ja Provider?**
Context luuakse failis `FavoritesContext.js`, Provider asub failis `FavoritesProvider.jsx`. `App` ümbritseb sellega päise, põhisisu ja jaluse.

**Kuidas komponent saab konteksti väärtuse kätte?**
`const { favorites, toggleFavorite } = useContext(FavoritesContext);`. React leiab komponendipuus lähima Provideri ja tagastab selle `value`.

**Miks lemmikuid ei edastata enam propsidena?**
Vahepealsed komponendid, näiteks `Main` ja `CourseList`, ei vaja neid andmeid. Context ühendab andmed otse komponentidega, kes neid kasutavad.

**Väikese muudatuse näited:**

- Uus filter: lisa `Catalog` komponenti uus olek ja uus tingimus `visibleCourses` arvutusse, näiteks `const matchesPopular = !onlyPopular || course.popular;`.
- Lemmikute loend päises: impordi `courses`, leia `courses.filter((course) => favorites.includes(course.id))` ja kuva pealkirjad `map`-iga.
