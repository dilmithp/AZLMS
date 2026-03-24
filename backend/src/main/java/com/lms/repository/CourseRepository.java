package com.lms.repository;

import com.lms.entity.Course;
import com.lms.entity.enums.CourseStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface CourseRepository extends JpaRepository<Course, UUID> {
    List<Course> findByStatus(CourseStatus status);
    List<Course> findByProgram_ProgramId(UUID programId);
}
