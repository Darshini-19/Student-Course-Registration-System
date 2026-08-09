package com.registration.system.service;

import com.registration.system.entity.Course;
import com.registration.system.entity.Registration;
import com.registration.system.entity.Student;
import com.registration.system.repository.CourseRepository;
import com.registration.system.repository.RegistrationRepository;
import com.registration.system.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RegistrationService {

    private final RegistrationRepository registrationRepository;
    private final StudentRepository studentRepository;
    private final CourseRepository courseRepository;

    public RegistrationService(RegistrationRepository registrationRepository,
                               StudentRepository studentRepository,
                               CourseRepository courseRepository) {
        this.registrationRepository = registrationRepository;
        this.studentRepository = studentRepository;
        this.courseRepository = courseRepository;
    }

    public List<Registration> getAllRegistrations() {
        return registrationRepository.findAll();
    }

    public Registration registerStudent(Long studentId, Long courseId, String registeredByStaff) {
        if (registrationRepository.existsByStudentIdAndCourseId(studentId, courseId)) {
            throw new RuntimeException("Student is already registered for this course");
        }

        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found with id: " + studentId));

        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found with id: " + courseId));

        String staffInfo = (registeredByStaff != null && !registeredByStaff.trim().isEmpty()) 
                ? registeredByStaff 
                : "System Admin";

        Registration registration = new Registration(student, course, staffInfo);
        return registrationRepository.save(registration);
    }

    public void deleteRegistration(Long id) {
        registrationRepository.deleteById(id);
    }

    public long getCount() {
        return registrationRepository.count();
    }
}
