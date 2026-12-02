import CourseList from './CourseList';

function PopularCourses({ courses }) {
  return (
    <section className="popular-section">
      <h2>Populaarsed koolitused</h2>
      <CourseList courses={courses} />
    </section>
  );
}

export default PopularCourses;
