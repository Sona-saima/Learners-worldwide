import React, { useState, useEffect } from "react";
import "./CourseBox.css";

const CourseBox = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          "https://udemy-paid-courses-for-free-api.p.rapidapi.com/rapidapi/courses/search?page=1&page_size=10&query=python",
          {
            method: "GET",
            headers: {
              "X-RapidAPI-Key": " 5e8e0e11famsh18379f31ea699e1p1f5de6jsnc28883429903",
              "X-RapidAPI-Host": " udemy-paid-courses-for-free-api.p.rapidapi.com"
            }
          }
        );

        const data = await response.json();
        console.log("API Response:", data);
        setCourses(data.courses || []);
      } catch (error) {
        console.error("Error fetching courses:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) return <p>Loading courses...</p>;
  if (courses.length === 0) return <p>No courses found</p>;

  return (
    <div className="row gy-4">
      {courses.map((course, index) => (
        <div className="col-lg-3 col-md-6 mb-4" key={index}>
          <div className="card shadow-sm course-card">
            <img
              src={course.image || "https://via.placeholder.com/300x160"}
              alt={course.name}
              className="card-img-top"
            />
            <div className="card-body">
              <h6 className="card-title">{course.name}</h6>
              <p className="course-category">{course.category}</p>
              <p className="course-price">
                {course.sale_price_usd === 0 ? "FREE" : `$${course.sale_price_usd}`}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CourseBox;
