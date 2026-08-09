import React, { useState } from 'react';
import { changeStaffPassword, changeStudentPassword } from '../api';

const ChangePassword = ({ user }) => {
  const [passwords, setPasswords] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const isStaff = user?.role === 'STAFF';

  const handleChange = (e) => {
    setPasswords({ ...passwords, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    if (passwords.newPassword !== passwords.confirmPassword) {
      setError('New passwords do not match!');
      return;
    }

    if (passwords.newPassword.length < 4) {
      setError('New password must be at least 4 characters long.');
      return;
    }

    try {
      if (isStaff) {
        await changeStaffPassword({
          email: user.email,
          oldPassword: passwords.oldPassword,
          newPassword: passwords.newPassword
        });
      } else {
        await changeStudentPassword({
          rollNo: user.rollNo,
          email: user.email,
          oldPassword: passwords.oldPassword,
          newPassword: passwords.newPassword
        });
      }

      setMessage('Password updated successfully!');
      alert('Password updated successfully!');
      setPasswords({ oldPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      console.error(err);
      const errMsg = err.response?.data?.message || 'Failed to change password. Please check your current password.';
      setError(errMsg);
    }
  };

  return (
    <div className="module-container">
      <h2>Change Password</h2>

      {message && <div className="success-banner">{message}</div>}
      {error && <div className="error-banner">{error}</div>}

      <div className="card form-card" style={{ maxWidth: '500px', margin: '0 auto' }}>
        <h3>Update Account Password</h3>
        <p className="auth-subtitle">
          Logged in as: <strong>{user?.name}</strong> ({isStaff ? `Staff ID: ${user?.staffId || user?.email}` : `Roll No: ${user?.rollNo}`})
        </p>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Current Password:</label>
            <input 
              type="password" 
              name="oldPassword" 
              placeholder="Enter current password" 
              value={passwords.oldPassword} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label>New Password:</label>
            <input 
              type="password" 
              name="newPassword" 
              placeholder="Enter new password" 
              value={passwords.newPassword} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label>Confirm New Password:</label>
            <input 
              type="password" 
              name="confirmPassword" 
              placeholder="Confirm new password" 
              value={passwords.confirmPassword} 
              onChange={handleChange} 
              required 
            />
          </div>

          <button type="submit" className="btn btn-primary auth-submit-btn">
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChangePassword;
