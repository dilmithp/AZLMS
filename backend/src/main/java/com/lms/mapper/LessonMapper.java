package com.lms.mapper;

import com.lms.dto.LessonDto;
import com.lms.entity.Lesson;
import org.mapstruct.Mapper;
import org.mapstruct.MappingConstants;
import org.mapstruct.ReportingPolicy;

@Mapper(unmappedTargetPolicy = ReportingPolicy.IGNORE, componentModel = MappingConstants.ComponentModel.SPRING)
public interface LessonMapper {
    Lesson toEntity(LessonDto lessonDto);
    LessonDto toDto(Lesson lesson);
}
