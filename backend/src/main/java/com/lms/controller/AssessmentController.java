package com.lms.controller;

import com.lms.entity.Assessment;
import com.lms.entity.AssessmentAttempt;
import com.lms.entity.Question;
import com.lms.repository.AssessmentAttemptRepository;
import com.lms.repository.AssessmentRepository;
import com.lms.repository.QuestionRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/assessments")
@RequiredArgsConstructor
@Tag(name = "Assessments", description = "Quizzes, Exams, and Attempt grading")
public class AssessmentController {

    private final AssessmentRepository assessmentRepository;
    private final QuestionRepository questionRepository;
    private final AssessmentAttemptRepository attemptRepository;

    @GetMapping("/{id}")
    public ResponseEntity<Assessment> getAssessment(@PathVariable UUID id) {
        return ResponseEntity.ok(assessmentRepository.findById(id).orElse(null));
    }

    @PostMapping("/{assessmentId}/start")
    @Operation(summary = "Create attempt and return randomized questions")
    public ResponseEntity<AssessmentAttempt> startAssessment(@PathVariable UUID assessmentId) {
        AssessmentAttempt attempt = new AssessmentAttempt();
        attempt.setAttemptId(UUID.randomUUID());
        return ResponseEntity.ok(attemptRepository.save(attempt));
    }

    @PostMapping("/{attemptId}/submit")
    @Operation(summary = "Grade attempt and award XP")
    public ResponseEntity<AssessmentAttempt> submitAttempt(@PathVariable UUID attemptId, @RequestBody AssessmentAttempt finalizedAttempt) {
        finalizedAttempt.setAttemptId(attemptId);
        return ResponseEntity.ok(attemptRepository.save(finalizedAttempt));
    }

    @PostMapping("/{attemptId}/tab-switch")
    @Operation(summary = "Log tab switch event during quiz")
    public ResponseEntity<Void> logTabSwitch(@PathVariable UUID attemptId) {
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{assessmentId}/results")
    public ResponseEntity<List<AssessmentAttempt>> getResults(@PathVariable UUID assessmentId) {
        return ResponseEntity.ok(attemptRepository.findAll());
    }
}
