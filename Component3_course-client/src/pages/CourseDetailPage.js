import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

function CourseDetailPage() {
  const { id } = useParams();

  const [course, setCourse] = useState(null);

  useEffect(() => {
    loadCourse();
  }, []);

  const loadCourse = async () => {
    try {
      const response =
        await api.get(`/courses/${id}`);

      setCourse(response.data);

    } catch (error) {
      console.error(error);
    }
  };

  if (!course) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      <h1>{course.title}</h1>

      <p>
        <strong>Description:</strong>
        {" "}
        {course.description}
      </p>

      <p>
        <strong>Instructor:</strong>
        {" "}
        {course.instructor}
      </p>

      <p>
        <strong>Duration:</strong>
        {" "}
        {course.duration}
      </p>

      <p>
        <strong>Category:</strong>
        {" "}
        {course.category}
      </p>
    </div>
  );
}

export default CourseDetailPage;