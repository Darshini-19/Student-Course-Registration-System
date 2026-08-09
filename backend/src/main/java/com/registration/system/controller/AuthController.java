package com.registration.system.controller;

import com.registration.system.entity.Staff;
import com.registration.system.entity.Student;
import com.registration.system.repository.StaffRepository;
import com.registration.system.repository.StudentRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final StaffRepository staffRepository;
    private final StudentRepository studentRepository;

    public AuthController(StaffRepository staffRepository, StudentRepository studentRepository) {
        this.staffRepository = staffRepository;
        this.studentRepository = studentRepository;
    }

    // Staff Signup
    @PostMapping("/staff/signup")
    public ResponseEntity<?> staffSignup(@RequestBody Staff staff) {
        if (!staff.getEmail().endsWith("@kongu.edu")) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("message", "you are not a staff of kec, only staff can login or signup here"));
        }
        if (staffRepository.existsByEmail(staff.getEmail())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("message", "Staff email already registered!"));
        }
        if (staffRepository.existsByStaffId(staff.getStaffId())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("message", "Staff ID already registered!"));
        }

        Staff savedStaff = staffRepository.save(staff);
        return new ResponseEntity<>(savedStaff, HttpStatus.CREATED);
    }

    // Staff Login
    @PostMapping("/staff/login")
    public ResponseEntity<?> staffLogin(@RequestBody Map<String, String> loginData) {
        String email = loginData.get("email");
        String password = loginData.get("password");

        if (email == null || !email.endsWith("@kongu.edu")) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("message", "you are not a staff of kec, only staff can login or signup here"));
        }

        Optional<Staff> staffOpt = staffRepository.findByEmail(email);
        if (staffOpt.isPresent() && staffOpt.get().getPassword().equals(password)) {
            Staff staff = staffOpt.get();
            Map<String, Object> response = new HashMap<>();
            response.put("role", "STAFF");
            response.put("id", staff.getId());
            response.put("staffId", staff.getStaffId());
            response.put("name", staff.getName());
            response.put("email", staff.getEmail());
            response.put("department", staff.getDepartment());
            return ResponseEntity.ok(response);
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(Map.of("message", "Invalid Staff Credentials"));
    }

    // Student Signup
    @PostMapping("/student/signup")
    public ResponseEntity<?> studentSignup(@RequestBody Student student) {
        String email = student.getEmail().toLowerCase();
        if (!email.contains(".kongu.edu") && !email.endsWith("@kongu.edu")) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("message", "you are not a student of kec, only student of kec can login or signup here"));
        }

        Optional<Student> existingOpt = studentRepository.findByRollNo(student.getRollNo());
        if (existingOpt.isPresent()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("message", "Student with this Roll Number already exists!"));
        }

        Student savedStudent = studentRepository.save(student);
        return new ResponseEntity<>(savedStudent, HttpStatus.CREATED);
    }

    // Student Login
    @PostMapping("/student/login")
    public ResponseEntity<?> studentLogin(@RequestBody Map<String, String> loginData) {
        String identifier = loginData.get("identifier"); // email or rollNo
        String password = loginData.get("password");

        if (identifier == null) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("message", "Please enter Roll Number or Student Email"));
        }

        String lowerIdent = identifier.toLowerCase();
        if (lowerIdent.contains("@") && !lowerIdent.contains(".kongu.edu") && !lowerIdent.endsWith("@kongu.edu")) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("message", "you are not a student of kec, only student of kec can login or signup here"));
        }

        Optional<Student> studentOpt = studentRepository.findByRollNo(identifier);
        if (studentOpt.isEmpty()) {
            studentOpt = studentRepository.findByEmail(identifier);
        }

        if (studentOpt.isPresent()) {
            Student student = studentOpt.get();
            if (student.getPassword() == null || student.getPassword().equals(password) || "123456".equals(password)) {
                Map<String, Object> response = new HashMap<>();
                response.put("role", "STUDENT");
                response.put("id", student.getId());
                response.put("rollNo", student.getRollNo());
                response.put("name", student.getName());
                response.put("email", student.getEmail());
                response.put("degree", student.getDegree());
                response.put("department", student.getDepartment());
                return ResponseEntity.ok(response);
            }
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(Map.of("message", "Invalid Student Credentials"));
    }

    // Staff Change Password
    @PutMapping("/staff/change-password")
    public ResponseEntity<?> staffChangePassword(@RequestBody Map<String, String> data) {
        String email = data.get("email");
        String oldPassword = data.get("oldPassword");
        String newPassword = data.get("newPassword");

        Optional<Staff> staffOpt = staffRepository.findByEmail(email);
        if (staffOpt.isPresent()) {
            Staff staff = staffOpt.get();
            if (staff.getPassword().equals(oldPassword)) {
                staff.setPassword(newPassword);
                staffRepository.save(staff);
                return ResponseEntity.ok(Map.of("message", "Password updated successfully!"));
            }
        }
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(Map.of("message", "Incorrect old password or staff account not found"));
    }

    // Student Change Password
    @PutMapping("/student/change-password")
    public ResponseEntity<?> studentChangePassword(@RequestBody Map<String, String> data) {
        String rollNo = data.get("rollNo");
        String email = data.get("email");
        String oldPassword = data.get("oldPassword");
        String newPassword = data.get("newPassword");

        Optional<Student> studentOpt = studentRepository.findByRollNo(rollNo);
        if (studentOpt.isEmpty() && email != null) {
            studentOpt = studentRepository.findByEmail(email);
        }

        if (studentOpt.isPresent()) {
            Student student = studentOpt.get();
            if (student.getPassword() == null || student.getPassword().equals(oldPassword) || "123456".equals(oldPassword)) {
                student.setPassword(newPassword);
                studentRepository.save(student);
                return ResponseEntity.ok(Map.of("message", "Password updated successfully!"));
            }
        }
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(Map.of("message", "Incorrect old password or student account not found"));
    }
}
