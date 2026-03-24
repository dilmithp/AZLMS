package com.lms.repository;

import com.lms.entity.Enrollment;
import com.lms.entity.enums.EnrollmentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface EnrollmentRepository extends JpaRepository<Enrollment, UUID> {
    List<Enrollment> findByUser_UserId(UUID userId);
    List<Enrollment> findByCourse_CourseId(UUID courseId);
    Optional<Enrollment> findByUser_UserIdAndCourse_CourseId(UUID userId, UUID courseId);
    List<Enrollment> findByStatus(EnrollmentStatus status);
}
