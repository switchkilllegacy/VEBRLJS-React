import PageHeading from './PageHeading';
import Catalog from './Catalog.jsx';
import PopularCourses from './Course/PopularCourses';

function Main({ categories, courses, popularCourses }) {
  return (
    <main className="container main-content" id="koolitused">
      <PageHeading />
      <Catalog categories={categories} courses={courses} />
      <PopularCourses courses={popularCourses} />
    </main>
  );
}

export default Main;
