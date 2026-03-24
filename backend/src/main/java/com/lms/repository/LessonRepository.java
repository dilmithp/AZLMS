package com.lms.repository;

import com.lms.entity.Lesson;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

import java.util.UUID;

@Repository
public interface LessonRepository extends JpaRepository<Lesson, Long> {
    List<Lesson> findByModule_ModuleIdOrderByOrderIndexAsc(Long moduleId);
    List<Lesson> findByModule_Course_CourseIdOrderByOrderIndexAsc(UUID courseId);
}
