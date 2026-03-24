package com.lms.repository;

import com.lms.entity.Course;
import com.lms.entity.enums.CourseStatus;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface CourseRepository extends JpaRepository<Course, UUID> {
    
    @EntityGraph(attributePaths = {"program", "createdBy"})
    List<Course> findAll();

    @EntityGraph(attributePaths = {"program", "createdBy"})
    Optional<Course> findById(UUID id);

    @EntityGraph(attributePaths = {"program", "createdBy"})
    List<Course> findByStatus(CourseStatus status);
    
    @EntityGraph(attributePaths = {"program", "createdBy"})
    List<Course> findByProgram_ProgramId(UUID programId);
}

