package com.registration.system.dto;

public class RegistrationRequest {

    private Long studentId;
    private Long courseId;
    private String registeredByStaff;

    public RegistrationRequest() {
    }

    public RegistrationRequest(Long studentId, Long courseId, String registeredByStaff) {
        this.studentId = studentId;
        this.courseId = courseId;
        this.registeredByStaff = registeredByStaff;
    }

    public Long getStudentId() {
        return studentId;
    }

    public void setStudentId(Long studentId) {
        this.studentId = studentId;
    }

    public Long getCourseId() {
        return courseId;
    }

    public void setCourseId(Long courseId) {
        this.courseId = courseId;
    }

    public String getRegisteredByStaff() {
        return registeredByStaff;
    }

    public void setRegisteredByStaff(String registeredByStaff) {
        this.registeredByStaff = registeredByStaff;
    }
}
