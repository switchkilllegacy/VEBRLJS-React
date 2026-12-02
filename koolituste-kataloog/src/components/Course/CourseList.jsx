import CourseCard from './CourseCard';

function CourseList({ courses }) {
  return (
    <section className="course-list">
      {courses.map((course) => (
        <CourseCard
          key={course.id}
          category={course.category}
          title={course.title}
          description={course.description}
          duration={course.duration}
        />
      ))}
    </section>
  );
}

export default CourseList;
