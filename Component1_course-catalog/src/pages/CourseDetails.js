import { useParams } from "react-router-dom";
import courses from "../data/courses";
import "../styles/Details.css";

function CourseDetails() {
  const { id } = useParams();

  const course = courses.find(
    (c) => c.id === parseInt(id)
  );

  if (!course) {
    return <h2>Course not found</h2>;
  }

  return (
    <div className="details-container">
      <h1>{course.title}</h1>

      <img
        src={course.image}
        alt={course.title}
      />

      <p>{course.description}</p>

      <h3>Modules</h3>

      <ul>
        {course.modules.map((module, index) => (
          <li key={index}>{module}</li>
        ))}
      </ul>

      <button className="enrol-btn">
        Enrol Now
      </button>
    </div>
  );
}

export default CourseDetails;