package com.lms.entity;

import com.lms.entity.enums.DeadlineType;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "compliance_courses")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ComplianceCourse {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long complianceId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "course_id", nullable = false)
    private Course course;

    @Builder.Default
    private Boolean isMandatory = true;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private DeadlineType deadlineType;

    private Integer recurrenceDays;
}
