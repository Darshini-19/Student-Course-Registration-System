package com.registration.system.repository;

import com.registration.system.entity.Registration;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RegistrationRepository extends JpaRepository<Registration, Long> {
    boolean existsByStudentIdAndCourseId(Long studentId, Long courseId);
    List<Registration> findByStudentId(Long studentId);
    List<Registration> findByCourseId(Long courseId);
}
