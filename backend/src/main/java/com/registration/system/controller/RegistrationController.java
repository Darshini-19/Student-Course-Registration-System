package com.registration.system.controller;

import com.registration.system.dto.RegistrationRequest;
import com.registration.system.entity.Registration;
import com.registration.system.service.RegistrationService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/registrations")
@CrossOrigin(origins = "*")
public class RegistrationController {

    private final RegistrationService registrationService;

    public RegistrationController(RegistrationService registrationService) {
        this.registrationService = registrationService;
    }

    @GetMapping
    public ResponseEntity<List<Registration>> getAllRegistrations() {
        return ResponseEntity.ok(registrationService.getAllRegistrations());
    }

    @PostMapping
    public ResponseEntity<Registration> registerStudent(@RequestBody RegistrationRequest request) {
        Registration registration = registrationService.registerStudent(
                request.getStudentId(), 
                request.getCourseId(),
                request.getRegisteredByStaff()
        );
        return new ResponseEntity<>(registration, HttpStatus.CREATED);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteRegistration(@PathVariable Long id) {
        registrationService.deleteRegistration(id);
        return ResponseEntity.noContent().build();
    }
}
