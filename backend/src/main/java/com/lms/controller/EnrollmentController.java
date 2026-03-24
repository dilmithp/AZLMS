package com.lms.controller;

import com.lms.entity.Enrollment;
import com.lms.repository.EnrollmentRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/enrollments")
@RequiredArgsConstructor
@Tag(name = "Enrollments", description = "User course enrollments and progress tracking")
public class EnrollmentController {

    private final EnrollmentRepository enrollmentRepository;

    @PostMapping("/enroll")
    public ResponseEntity<Enrollment> enrollSingle(@RequestBody Enrollment request) {
        request.setEnrollmentId(UUID.randomUUID());
        return ResponseEntity.ok(enrollmentRepository.save(request));
    }

    @PostMapping("/bulk-enroll")
    public ResponseEntity<Void> bulkEnroll(@RequestBody List<Enrollment> requests) {
        // Mock bulk logic
        return ResponseEntity.ok().build();
    }

    @GetMapping("/my-courses")
    public ResponseEntity<Page<Enrollment>> getMyCourses(@RequestParam(defaultValue = "0") int page,
                                                         @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(enrollmentRepository.findAll(PageRequest.of(page, size)));
    }

    @PutMapping("/{enrollmentId}/progress")
    @Operation(summary = "Update lesson progress, bookmark position, and time spent")
    public ResponseEntity<Void> updateProgress(@PathVariable UUID enrollmentId, @RequestBody Map<String, Object> progressUpdate) {
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{enrollmentId}/resume")
    @Operation(summary = "Get last accessed lesson and bookmark position to resume")
    public ResponseEntity<Map<String, Object>> resumeCourse(@PathVariable UUID enrollmentId) {
        return ResponseEntity.ok(Map.of("lessonId", 1L, "bookmarkPosition", 120)); // Mock 120 seconds
    }
}
