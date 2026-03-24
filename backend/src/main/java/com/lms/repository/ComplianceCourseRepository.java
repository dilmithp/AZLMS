package com.lms.repository;

import com.lms.entity.ComplianceCourse;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ComplianceCourseRepository extends JpaRepository<ComplianceCourse, Long> {
}
