package com.lms.service;

import com.lms.entity.AuditLog;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.UUID;

public interface AuditService {
    void logActionAsync(UUID userId, String action, String entityType, String entityId, String oldVal, String newVal, String ipAddress);
    Page<AuditLog> getAuditLogs(Pageable pageable);
}
