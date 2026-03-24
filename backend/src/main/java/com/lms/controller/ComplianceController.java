package com.lms.controller;

import com.lms.entity.AuditLog;
import com.lms.entity.ComplianceCourse;
import com.lms.repository.ComplianceCourseRepository;
import com.lms.service.AuditService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/compliance")
@RequiredArgsConstructor
@Tag(name = "Compliance", description = "Compliance tracker APIs")
public class ComplianceController {

    private final ComplianceCourseRepository complianceCourseRepository;
    private final AuditService auditService;

    @GetMapping("/my-compliance")
    @Operation(summary = "Get user compliance status matrix")
    public ResponseEntity<List<ComplianceCourse>> getMyCompliance() {
        return ResponseEntity.ok(complianceCourseRepository.findAll());
    }

    @GetMapping("/team-compliance")
    @Operation(summary = "Get team compliance status matrix for managers")
    @PreAuthorize("hasAnyRole('MANAGER', 'ADMIN', 'SUPER_ADMIN')")
    public ResponseEntity<List<ComplianceCourse>> getTeamCompliance() {
        return ResponseEntity.ok(complianceCourseRepository.findAll());
    }

    @GetMapping("/audit-logs")
    @Operation(summary = "Get audit logs for super admins")
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    public ResponseEntity<Page<AuditLog>> getAuditLogs(@RequestParam(defaultValue = "0") int page,
                                                       @RequestParam(defaultValue = "20") int size) {
        return ResponseEntity.ok(auditService.getAuditLogs(PageRequest.of(page, size)));
    }
}
