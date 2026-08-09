package com.registration.system.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "registrations")
public class Registration {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    @JoinColumn(name = "student_id", nullable = false)
    private Student student;

    @ManyToOne(optional = false)
    @JoinColumn(name = "course_id", nullable = false)
    private Course course;

    @Column(name = "registered_by_staff")
    private String registeredByStaff;

    @Column(name = "registration_date", nullable = false)
    private LocalDate registrationDate;

    public Registration() {
        this.registrationDate = LocalDate.now();
    }

    public Registration(Student student, Course course, String registeredByStaff) {
        this.student = student;
        this.course = course;
        this.registeredByStaff = registeredByStaff;
        this.registrationDate = LocalDate.now();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Student getStudent() {
        return student;
    }

    public void setStudent(Student student) {
        this.student = student;
    }

    public Course getCourse() {
        return course;
    }

    public void setCourse(Course course) {
        this.course = course;
    }

    public String getRegisteredByStaff() {
        return registeredByStaff;
    }

    public void setRegisteredByStaff(String registeredByStaff) {
        this.registeredByStaff = registeredByStaff;
    }

    public LocalDate getRegistrationDate() {
        return registrationDate;
    }

    public void setRegistrationDate(LocalDate registrationDate) {
        this.registrationDate = registrationDate;
    }
}
