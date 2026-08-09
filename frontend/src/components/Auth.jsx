import React, { useState } from 'react';
import { staffLogin, staffSignup, studentLogin, studentSignup } from '../api';

const Auth = ({ onLoginSuccess }) => {
  const [role, setRole] = useState('STAFF'); // 'STAFF' or 'STUDENT'
  const [isSignup, setIsSignup] = useState(false);

  // Staff Form State
  const [staffData, setStaffData] = useState({
    staffId: '',
    name: '',
    email: '',
    password: '',
    department: ''
  });

  // Student Form State
  const [studentData, setStudentData] = useState({
    rollNo: '',
    name: '',
    email: '',
    password: '',
    degree: '',
    department: '',
    year: '1'
  });

  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleStaffChange = (e) => {
    setStaffData({ ...staffData, [e.target.name]: e.target.value });
  };

  const handleStudentChange = (e) => {
    setStudentData({ ...studentData, [e.target.name]: e.target.value });
  };

  const validateStaffEmail = (email) => {
    const trimmed = email.trim().toLowerCase();
    return trimmed.endsWith('@kongu.edu');
  };

  const validateStudentEmail = (email) => {
    const trimmed = email.trim().toLowerCase();
    return trimmed.includes('.kongu.edu') || trimmed.endsWith('@kongu.edu');
  };

  const handleStaffSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!validateStaffEmail(staffData.email)) {
      const msg = "you are not a staff of kec, only staff can login or signup here";
      alert(msg);
      setErrorMsg(msg);
      return;
    }

    try {
      if (isSignup) {
        await staffSignup(staffData);
        setSuccessMsg('Staff registration successful! Please log in.');
        setIsSignup(false);
      } else {
        const res = await staffLogin({
          email: staffData.email,
          password: staffData.password
        });
        onLoginSuccess(res.data);
      }
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.message || 'Authentication failed. Please check credentials.';
      if (msg.includes('kec') || msg.includes('staff')) {
        alert(msg);
      }
      setErrorMsg(msg);
    }
  };

  const handleStudentSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!validateStudentEmail(studentData.email)) {
      const msg = "you are not a student of kec, only student of kec can login or signup here";
      alert(msg);
      setErrorMsg(msg);
      return;
    }

    try {
      if (isSignup) {
        await studentSignup({
          ...studentData,
          year: parseInt(studentData.year)
        });
        setSuccessMsg('Student registration successful! Please log in.');
        setIsSignup(false);
      } else {
        const res = await studentLogin({
          identifier: studentData.rollNo || studentData.email,
          password: studentData.password
        });
        onLoginSuccess(res.data);
      }
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.message || 'Authentication failed. Please check your Roll No / Email and password.';
      if (msg.includes('kec') || msg.includes('student')) {
        alert(msg);
      }
      setErrorMsg(msg);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-header-top">
        <h1 className="college-title">KONGU ENGINEERING COLLEGE, PERUNDURAI</h1>
        <h2 className="portal-title">STUDENT COURSE REGISTRATION PORTAL</h2>
      </div>

      <div className="auth-card card">
        <div className="auth-role-tabs">
          <button 
            className={`auth-role-btn ${role === 'STAFF' ? 'active' : ''}`}
            onClick={() => { setRole('STAFF'); setErrorMsg(''); setSuccessMsg(''); }}
          >
            👨‍🏫 Staff Portal
          </button>
          <button 
            className={`auth-role-btn ${role === 'STUDENT' ? 'active' : ''}`}
            onClick={() => { setRole('STUDENT'); setErrorMsg(''); setSuccessMsg(''); }}
          >
            🎓 Student Portal
          </button>
        </div>

        <h3>{role === 'STAFF' ? 'Staff Login / Signup' : 'Student Login / Signup'}</h3>
        <p className="auth-subtitle">
          {isSignup ? 'Create your account to continue' : 'Sign in with your credentials'}
        </p>

        {successMsg && <div className="success-banner">{successMsg}</div>}
        {errorMsg && <div className="error-banner">{errorMsg}</div>}

        {role === 'STAFF' ? (
          /* Staff Form */
          <form onSubmit={handleStaffSubmit} className="auth-form">
            {isSignup && (
              <>
                <div className="form-group">
                  <label>Staff ID:</label>
                  <input 
                    type="text" 
                    name="staffId" 
                    placeholder="e.g. STF101" 
                    value={staffData.staffId} 
                    onChange={handleStaffChange} 
                    required 
                  />
                </div>
                <div className="form-group">
                  <label>Full Name:</label>
                  <input 
                    type="text" 
                    name="name" 
                    placeholder="e.g. Dr. Prasanna K.P." 
                    value={staffData.name} 
                    onChange={handleStaffChange} 
                    required 
                  />
                </div>
                <div className="form-group">
                  <label>Department:</label>
                  <input 
                    type="text" 
                    name="department" 
                    placeholder="e.g. CSE" 
                    value={staffData.department} 
                    onChange={handleStaffChange} 
                    required 
                  />
                </div>
              </>
            )}

            <div className="form-group">
              <label>Staff Email ID:</label>
              <input 
                type="email" 
                name="email" 
                placeholder="e.g. prasannakp.cse@kongu.edu" 
                value={staffData.email} 
                onChange={handleStaffChange} 
                required 
              />
            </div>

            <div className="form-group">
              <label>Password:</label>
              <input 
                type="password" 
                name="password" 
                placeholder="Enter password" 
                value={staffData.password} 
                onChange={handleStaffChange} 
                required 
              />
            </div>

            <button type="submit" className="btn btn-primary auth-submit-btn">
              {isSignup ? 'Sign Up as Staff' : 'Login as Staff'}
            </button>
          </form>
        ) : (
          /* Student Form */
          <form onSubmit={handleStudentSubmit} className="auth-form">
            <div className="form-group">
              <label>Student Roll Number:</label>
              <input 
                type="text" 
                name="rollNo" 
                placeholder="e.g. 23CSR001" 
                value={studentData.rollNo} 
                onChange={handleStudentChange} 
                required 
              />
            </div>

            {isSignup && (
              <>
                <div className="form-group">
                  <label>Full Name:</label>
                  <input 
                    type="text" 
                    name="name" 
                    placeholder="e.g. Darshini R" 
                    value={studentData.name} 
                    onChange={handleStudentChange} 
                    required 
                  />
                </div>
                <div className="form-group">
                  <label>Degree:</label>
                  <input 
                    type="text" 
                    name="degree" 
                    placeholder="e.g. B.E / B.Tech" 
                    value={studentData.degree} 
                    onChange={handleStudentChange} 
                    required 
                  />
                </div>
                <div className="form-group">
                  <label>Department:</label>
                  <input 
                    type="text" 
                    name="department" 
                    placeholder="e.g. CSE" 
                    value={studentData.department} 
                    onChange={handleStudentChange} 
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
                    value={studentData.year} 
                    onChange={handleStudentChange} 
                    required 
                  />
                </div>
              </>
            )}

            <div className="form-group">
              <label>Student Email ID:</label>
              <input 
                type="email" 
                name="email" 
                placeholder="e.g. darshinir.cse.kongu.edu" 
                value={studentData.email} 
                onChange={handleStudentChange} 
                required 
              />
            </div>

            <div className="form-group">
              <label>Password:</label>
              <input 
                type="password" 
                name="password" 
                placeholder="Enter password" 
                value={studentData.password} 
                onChange={handleStudentChange} 
                required 
              />
            </div>

            <button type="submit" className="btn btn-primary auth-submit-btn">
              {isSignup ? 'Sign Up as Student' : 'Login as Student'}
            </button>
          </form>
        )}

        <div className="auth-toggle">
          {isSignup ? (
            <p>Already have an account? <button type="button" onClick={() => setIsSignup(false)} className="btn-link">Login here</button></p>
          ) : (
            <p>Don't have an account? <button type="button" onClick={() => setIsSignup(true)} className="btn-link">Sign up here</button></p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Auth;
