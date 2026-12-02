import CourseCard from './CourseCard';

function CourseList({ courses, emptyMessage = '' }) {
  if (courses.length === 0) {
    return <p className="empty-message">{emptyMessage}</p>;
  }

  return (
    <section className="course-list">
      {courses.map((course) => (
        <CourseCard
          key={course.id}
          id={course.id}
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
