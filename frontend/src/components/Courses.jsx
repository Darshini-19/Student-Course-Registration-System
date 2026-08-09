import React, { useEffect, useState } from 'react';
import { getCourses, addCourse, deleteCourse } from '../api';

const Courses = ({ user }) => {
  const [courses, setCourses] = useState([]);
  const [formData, setFormData] = useState({
    courseCode: '',
    courseName: '',
    instructor: '',
    credits: ''
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const isStaff = user?.role === 'STAFF';

  const fetchCourses = async () => {
    try {
      const res = await getCourses();
      setCourses(res.data);
    } catch (err) {
      console.error(err);
      setError('Error fetching courses');
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Staff adding a new course catalog entry
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isStaff) return;

    setMessage('');
    setError('');

    if (!formData.courseCode || !formData.courseName || !formData.instructor || !formData.credits) {
      setError('Please fill in all fields');
      return;
    }

    try {
      await addCourse({
        ...formData,
        credits: parseInt(formData.credits)
      });
      setMessage('Course added to catalog successfully!');
      setFormData({ courseCode: '', courseName: '', instructor: '', credits: '' });
      fetchCourses();
    } catch (err) {
      console.error(err);
      setError('Failed to add course. Course Code must be unique.');
    }
  };

  // Staff deleting a course entry
  const handleDelete = async (id) => {
    if (!isStaff) return;
    if (!window.confirm('Are you sure you want to delete this course from catalog?')) return;
    try {
      await deleteCourse(id);
      setMessage('Course deleted successfully');
      fetchCourses();
    } catch (err) {
      console.error(err);
      setError('Failed to delete course');
    }
  };

  return (
    <div className="module-container">
      <h2>Available Courses Catalog {isStaff ? '(Staff Management)' : '(Student View)'}</h2>

      {message && <div className="success-banner">{message}</div>}
      {error && <div className="error-banner">{error}</div>}

      {isStaff && (
        <div className="card form-card">
          <h3>Add New Course to Catalog</h3>
          <form onSubmit={handleSubmit} className="form-grid">
            <div className="form-group">
              <label>Course Code:</label>
              <input 
                type="text" 
                name="courseCode" 
                placeholder="e.g. CS101" 
                value={formData.courseCode} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="form-group">
              <label>Course Name:</label>
              <input 
                type="text" 
                name="courseName" 
                placeholder="e.g. Data Structures & Algorithms" 
                value={formData.courseName} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="form-group">
              <label>Instructor:</label>
              <input 
                type="text" 
                name="instructor" 
                placeholder="e.g. Prof. Alan Turing" 
                value={formData.instructor} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="form-group">
              <label>Credits:</label>
              <input 
                type="number" 
                name="credits" 
                placeholder="e.g. 3 or 4" 
                min="1" 
                max="10" 
                value={formData.credits} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">Add Course</button>
            </div>
          </form>
        </div>
      )}

      <div className="card table-card">
        <h3>Available Courses ({courses.length})</h3>
        {courses.length === 0 ? (
          <p className="no-data">No courses available yet.</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Code</th>
                <th>Course Name</th>
                <th>Instructor / Staff</th>
                <th>Credits</th>
                {isStaff && <th>Action</th>}
              </tr>
            </thead>
            <tbody>
              {courses.map((c) => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td><span className="badge">{c.courseCode}</span></td>
                  <td>{c.courseName}</td>
                  <td>{c.instructor}</td>
                  <td>{c.credits} Credits</td>
                  {isStaff && (
                    <td>
                      <button 
                        onClick={() => handleDelete(c.id)} 
                        className="btn btn-danger btn-sm"
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Courses;
