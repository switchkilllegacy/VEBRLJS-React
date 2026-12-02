import Header from './components/Header';
import PageHeading from './components/PageHeading';
import CategoryList from './components/CategoryList';
import CourseList from './components/Course/CourseList';
import PopularCourses from './components/Course/PopularCourses';
import Footer from './components/Footer';
import './App.css';

function App() {
  const courses = [
    {
      id: 1,
      category: 'Programmeerimine',
      title: 'Veebiarenduse alused',
      description: 'Õpi looma veebilehti HTML-i, CSS-i ja JavaScriptiga.',
      duration: '24 tundi',
    },
    {
      id: 2,
      category: 'Andmeanalüüs',
      title: 'Andmete analüüs Pythoniga',
      description: 'Andmete töötlemine ja lihtsam visualiseerimine.',
      duration: '30 tundi',
    },
    {
      id: 3,
      category: 'Disain',
      title: 'Kasutajaliidese kujundamine',
      description: 'Hea kasutajaliidese põhimõtted ja lihtsad prototüübid.',
      duration: '18 tundi',
    },
    {
      id: 4,
      category: 'Programmeerimine',
      title: 'Reacti sissejuhatus',
      description: 'Komponendid ja nende kasutamine veebirakenduses.',
      duration: '20 tundi',
    },
    {
      id: 5,
      category: 'Andmeanalüüs',
      title: 'Andmete visualiseerimine',
      description: 'Graafikute ja diagrammide loomine andmetest.',
      duration: '16 tundi',
    },
    {
      id: 6,
      category: 'Disain',
      title: 'Veebilehe kujunduse alused',
      description: 'Värvid, tüpograafia ja lehe paigutus.',
      duration: '12 tundi',
    },
  ];

  const popularCourses = [courses[0], courses[1], courses[2]];

  return (
    <div className="app">
      <Header />
      <main className="container main-content" id="koolitused">
        <PageHeading />
        <CategoryList />
        <CourseList courses={courses} />
        <PopularCourses courses={popularCourses} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
