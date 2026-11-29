import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function CoursesPage() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      const response = await api.get("/courses");

      setCourses(response.data);

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h1>Courses</h1>

      {courses.map((course) => (
        <div
          key={course._id}
          style={{
            border: "1px solid #ddd",
            margin: "10px",
            padding: "10px"
          }}
        >
          <h3>{course.title}</h3>

          <p>{course.description}</p>

          <p>
            Instructor: {course.instructor}
          </p>

          <Link to={`/course/${course._id}`}>
            View Details
          </Link>
        </div>
      ))}
    </div>
  );
}

export default CoursesPage;