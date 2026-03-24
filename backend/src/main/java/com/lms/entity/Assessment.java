package com.lms.entity;

import com.lms.entity.enums.AssessmentType;
import jakarta.persistence.*;
import lombok.*;

import java.util.UUID;

@Entity
@Table(name = "assessments")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Assessment {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID assessmentId;

    // Relates to either Course or Lesson
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "course_id")
    private Course course;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "lesson_id")
    private Lesson lesson;

    @Column(nullable = false)
    private String title;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private AssessmentType type;

    private Integer passScore;

    private Integer timeLimitMinutes;

    @Builder.Default
    private Integer maxAttempts = 1;

    @Builder.Default
    private Boolean randomizeQuestions = false;

    @Builder.Default
    private Boolean shuffleAnswers = false;

    @Builder.Default
    private Boolean showResultsImmediately = true;
}
