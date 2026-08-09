import axios from 'axios';

const API_BASE_URL = 'http://localhost:8082/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Auth APIs
export const staffLogin = (data) => api.post('/auth/staff/login', data);
export const staffSignup = (data) => api.post('/auth/staff/signup', data);
export const studentLogin = (data) => api.post('/auth/student/login', data);
export const studentSignup = (data) => api.post('/auth/student/signup', data);
export const changeStaffPassword = (data) => api.put('/auth/staff/change-password', data);
export const changeStudentPassword = (data) => api.put('/auth/student/change-password', data);

// Dashboard APIs
export const getDashboardStats = () => api.get('/dashboard/stats');

// Student APIs
export const getStudents = () => api.get('/students');
export const addStudent = (studentData) => api.post('/students', studentData);
export const deleteStudent = (id) => api.delete(`/students/${id}`);

// Course APIs
export const getCourses = () => api.get('/courses');
export const addCourse = (courseData) => api.post('/courses', courseData);
export const deleteCourse = (id) => api.delete(`/courses/${id}`);

// Registration APIs
export const getRegistrations = () => api.get('/registrations');
export const registerCourse = (studentId, courseId, registeredByStaff) => 
  api.post('/registrations', { studentId, courseId, registeredByStaff });
export const deleteRegistration = (id) => api.delete(`/registrations/${id}`);

export default api;
