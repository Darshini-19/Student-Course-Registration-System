package com.registration.system.controller;

import com.registration.system.service.CourseService;
import com.registration.system.service.RegistrationService;
import com.registration.system.service.StudentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "*")
public class DashboardController {

    private final StudentService studentService;
    private final CourseService courseService;
    private final RegistrationService registrationService;

    public DashboardController(StudentService studentService,
                               CourseService courseService,
                               RegistrationService registrationService) {
        this.studentService = studentService;
        this.courseService = courseService;
        this.registrationService = registrationService;
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Long>> getDashboardStats() {
        Map<String, Long> stats = new HashMap<>();
        stats.put("totalStudents", studentService.getCount());
        stats.put("totalCourses", courseService.getCount());
        stats.put("totalRegistrations", registrationService.getCount());
        return ResponseEntity.ok(stats);
    }
}
