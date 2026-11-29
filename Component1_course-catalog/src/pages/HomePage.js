import courses from "../data/courses";
import CourseCard from "../components/CourseCard";
import "../styles/Home.css";

function HomePage() {
  return (
    <div className="container">
      <h1>Course Catalogue</h1>

      <div className="course-grid">
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
          />
        ))}
      </div>
    </div>
  );
}

export default HomePage;