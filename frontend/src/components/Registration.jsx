import React, { useEffect, useState } from 'react';
import { getStudents, getCourses, getRegistrations, registerCourse, deleteRegistration } from '../api';

const Registration = ({ user }) => {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [registrations, setRegistrations] = useState([]);

  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [selectedCourseId, setSelectedCourseId] = useState('');

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const isStaff = user?.role === 'STAFF';

  const loadAllData = async () => {
    try {
      const [stRes, crRes, regRes] = await Promise.all([
        getStudents(),
        getCourses(),
        getRegistrations()
      ]);
      setStudents(stRes.data);
      setCourses(crRes.data);

      let regData = regRes.data;
      // If student is logged in, show student's registrations or all registrations with staff info
      if (!isStaff && user?.rollNo) {
        regData = regRes.data.filter(r => r.student?.rollNo === user.rollNo || r.student?.email === user.email);
      }
      setRegistrations(regData);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch registration data');
    }
  };

  useEffect(() => {
    loadAllData();
  }, []);

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!isStaff) {
      alert('Students are not allowed to register courses. Only staff can register students.');
      return;
    }

    setMessage('');
    setError('');

    if (!selectedStudentId || !selectedCourseId) {
      setError('Please select both a student and a course');
      return;
    }

    const staffInfo = user?.name ? `${user.name} (${user.email})` : (user?.email || 'Staff');

    try {
      await registerCourse(parseInt(selectedStudentId), parseInt(selectedCourseId), staffInfo);
      setMessage('Student successfully registered for course!');
      setSelectedStudentId('');
      setSelectedCourseId('');
      loadAllData();
    } catch (err) {
      console.error(err);
      const errMsg = err.response?.data?.message || 'Failed to register. Student may already be enrolled in this course.';
      setError(errMsg);
    }
  };

  const handleDeleteRegistration = async (id) => {
    if (!isStaff) {
      alert('Only staff can delete registrations');
      return;
    }

    if (!window.confirm('Are you sure you want to delete this registration?')) return;
    try {
      await deleteRegistration(id);
      setMessage('Registration removed');
      loadAllData();
    } catch (err) {
      console.error(err);
      setError('Failed to delete registration');
    }
  };

  return (
    <div className="module-container">
      <h2>Course Registrations {isStaff ? '(Staff Portal)' : '(Student View)'}</h2>

      {message && <div className="success-banner">{message}</div>}
      {error && <div className="error-banner">{error}</div>}

      {isStaff ? (
        <div className="card form-card">
          <h3>Register Student to Course</h3>
          <form onSubmit={handleRegister} className="form-grid">
            <div className="form-group">
              <label>Select Student:</label>
              <select 
                value={selectedStudentId} 
                onChange={(e) => setSelectedStudentId(e.target.value)}
                required
              >
                <option value="">-- Choose Student --</option>
                {students.map((st) => (
                  <option key={st.id} value={st.id}>
                    [{st.rollNo}] {st.name} ({st.email} - {st.degree})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Select Course:</label>
              <select 
                value={selectedCourseId} 
                onChange={(e) => setSelectedCourseId(e.target.value)}
                required
              >
                <option value="">-- Choose Course --</option>
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    [{c.courseCode}] {c.courseName} ({c.credits} Credits)
                  </option>
                ))}
              </select>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={students.length === 0 || courses.length === 0}>
                Register Student
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="card info-banner-card">
          <p>ℹ️ As a student, you can view your enrolled courses and the staff member who registered them. You cannot modify or delete registrations.</p>
        </div>
      )}

      <div className="card table-card">
        <h3>{isStaff ? `All Registrations (${registrations.length})` : `My Enrolled Courses (${registrations.length})`}</h3>
        {registrations.length === 0 ? (
          <p className="no-data">No active course registrations found.</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Reg ID</th>
                <th>Student Roll No</th>
                <th>Student Name</th>
                <th>Course Code</th>
                <th>Course Name</th>
                <th>Instructor / Staff Registered By</th>
                <th>Date</th>
                {isStaff && <th>Action</th>}
              </tr>
            </thead>
            <tbody>
              {registrations.map((reg) => (
                <tr key={reg.id}>
                  <td>#{reg.id}</td>
                  <td><span className="badge">{reg.student?.rollNo}</span></td>
                  <td><strong>{reg.student?.name}</strong></td>
                  <td><span className="badge">{reg.course?.courseCode}</span></td>
                  <td>{reg.course?.courseName}</td>
                  <td>{reg.registeredByStaff || reg.course?.instructor || 'Staff'}</td>
                  <td>{reg.registrationDate}</td>
                  {isStaff && (
                    <td>
                      <button 
                        onClick={() => handleDeleteRegistration(reg.id)} 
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

export default Registration;
