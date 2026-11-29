import { Link } from "react-router-dom";
import "../styles/CourseCard.css";

function CourseCard({ course }) {
  return (
    <div className="course-card">
      <img src={course.image} alt={course.title} />

      <h3>{course.title}</h3>

      <p>{course.shortDescription}</p>

      <p>
        <strong>Hours:</strong> {course.hours}
      </p>

      <Link to={`/course/${course.id}`}>
        <button>View Details</button>
      </Link>
    </div>
  );
}

export default CourseCard;