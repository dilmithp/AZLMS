package com.lms.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/analytics")
@RequiredArgsConstructor
@Tag(name = "Analytics", description = "System metrics and learner analytics")
public class AnalyticsController {

    @GetMapping("/admin/overview")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'ADMIN')")
    @Operation(summary = "Get admin system health overview")
    public ResponseEntity<Map<String, Object>> getAdminOverview() {
        return ResponseEntity.ok(Map.of("MAU", 1500, "DAU", 300, "coursesCompleted", 450));
    }

    @GetMapping("/manager/team")
    @PreAuthorize("hasAnyRole('MANAGER', 'SUPER_ADMIN')")
    @Operation(summary = "Get manager team analytics")
    public ResponseEntity<Map<String, Object>> getTeamAnalytics() {
        return ResponseEntity.ok(Map.of("teamCompliance", "85%", "skillGaps", "Java"));
    }

    @GetMapping("/learner/me")
    @PreAuthorize("hasAnyRole('LEARNER', 'MANAGER', 'ADMIN')")
    @Operation(summary = "Get personal learner analytics")
    public ResponseEntity<Map<String, Object>> getLearnerAnalytics() {
        return ResponseEntity.ok(Map.of("hoursSpent", 45, "xpEarned", 2000));
    }

    @GetMapping("/export")
    @PreAuthorize("hasAnyRole('MANAGER', 'ADMIN', 'SUPER_ADMIN')")
    @Operation(summary = "Export analytics report PDF/Excel")
    public ResponseEntity<byte[]> exportAnalytics(@RequestParam String format) {
        // mock byte array
        return ResponseEntity.ok(new byte[]{});
    }
}
