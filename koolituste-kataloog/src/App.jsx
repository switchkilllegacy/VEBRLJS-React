import FavoritesProvider from './context/FavoritesProvider';
import Header from './components/Header';
import Main from './components/Main';
import Footer from './components/Footer';
import { categories, courses } from './data/courses';
import './App.css';

function App() {
  const popularCourses = [courses[0], courses[1], courses[2]];

  return (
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
  );
}

export default App;
