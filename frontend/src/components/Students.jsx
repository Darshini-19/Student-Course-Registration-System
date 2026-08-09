import React, { useEffect, useState } from 'react';
import { getStudents, addStudent, deleteStudent } from '../api';

const Students = ({ user }) => {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    rollNo: '',
    name: '',
    email: '',
    degree: '',
    department: '',
    year: ''
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const isStaff = user?.role === 'STAFF';

  const fetchStudents = async () => {
    try {
      const res = await getStudents();
      setStudents(res.data);
    } catch (err) {
      console.error(err);
      setError('Error fetching students');
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isStaff) {
      alert('Only Staff members are allowed to add students');
      return;
    }

    setMessage('');
    setError('');

    if (!formData.rollNo || !formData.name || !formData.email || !formData.degree || !formData.department || !formData.year) {
      setError('Please fill in all fields');
      return;
    }

    try {
      await addStudent({
        ...formData,
        year: parseInt(formData.year)
      });
      setMessage('Student added successfully!');
      setFormData({ rollNo: '', name: '', email: '', degree: '', department: '', year: '' });
      fetchStudents();
    } catch (err) {
      console.error(err);
      setError('Failed to add student. Roll Number and Email must be unique.');
    }
  };

  const handleDelete = async (id) => {
    if (!isStaff) {
      alert('Only Staff members are allowed to delete students');
      return;
    }
    if (!window.confirm('Are you sure you want to delete this student?')) return;
    try {
      await deleteStudent(id);
      setMessage('Student deleted successfully');
      fetchStudents();
    } catch (err) {
      console.error(err);
      setError('Failed to delete student');
    }
  };

  return (
    <div className="module-container">
      <h2>Student Directory {isStaff ? '(Staff Management)' : '(Student View)'}</h2>

      {message && <div className="success-banner">{message}</div>}
      {error && <div className="error-banner">{error}</div>}

      {isStaff && (
        <div className="card form-card">
          <h3>Add New Student</h3>
          <form onSubmit={handleSubmit} className="form-grid">
            <div className="form-group">
              <label>Roll Number:</label>
              <input 
                type="text" 
                name="rollNo" 
                placeholder="e.g. 23CSR001" 
                value={formData.rollNo} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="form-group">
              <label>Name:</label>
              <input 
                type="text" 
                name="name" 
                placeholder="e.g. John Doe" 
                value={formData.name} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="form-group">
              <label>Email:</label>
              <input 
                type="email" 
                name="email" 
                placeholder="e.g. john@example.com" 
                value={formData.email} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="form-group">
              <label>Degree:</label>
              <input 
                type="text" 
                name="degree" 
                placeholder="e.g. B.E / B.Tech" 
                value={formData.degree} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="form-group">
              <label>Department:</label>
              <input 
                type="text" 
                name="department" 
                placeholder="e.g. Computer Science" 
                value={formData.department} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="form-group">
              <label>Year:</label>
              <input 
                type="number" 
                name="year" 
                placeholder="e.g. 1, 2, 3, 4" 
                min="1" 
                max="6" 
                value={formData.year} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">Add Student</button>
            </div>
          </form>
        </div>
      )}

      <div className="card table-card">
        <h3>Student List ({students.length})</h3>
        {students.length === 0 ? (
          <p className="no-data">No students registered yet.</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Roll No</th>
                <th>Name</th>
                <th>Email</th>
                <th>Degree</th>
                <th>Department</th>
                <th>Year</th>
                {isStaff && <th>Action</th>}
              </tr>
            </thead>
            <tbody>
              {students.map((st) => (
                <tr key={st.id}>
                  <td>{st.id}</td>
                  <td><span className="badge">{st.rollNo}</span></td>
                  <td>{st.name}</td>
                  <td>{st.email}</td>
                  <td>{st.degree}</td>
                  <td>{st.department}</td>
                  <td>Year {st.year}</td>
                  {isStaff && (
                    <td>
                      <button 
                        onClick={() => handleDelete(st.id)} 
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

export default Students;
