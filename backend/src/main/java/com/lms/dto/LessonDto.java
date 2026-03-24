package com.lms.dto;

import com.lms.entity.enums.ContentType;
import lombok.Data;

@Data
public class LessonDto {
    private Long lessonId;
    private String title;
    private ContentType contentType;
    private String contentUrl;
    private Integer durationSeconds;
    private Integer orderIndex;
    private Integer xpReward;
}
