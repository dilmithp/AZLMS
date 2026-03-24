package com.lms.dto;

import com.lms.entity.enums.CourseStatus;
import com.lms.entity.enums.DifficultyLevel;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
public class CourseDto {
    private UUID courseId;
    private String title;
    private String description;
    private String thumbnailUrl;
    private Integer durationMinutes;
    private DifficultyLevel difficulty;
    private CourseStatus status;
    private Integer version;
    private LocalDateTime publishedAt;
    private LocalDateTime createdAt;
}
