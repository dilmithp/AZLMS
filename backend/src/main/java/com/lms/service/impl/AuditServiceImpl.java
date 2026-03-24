package com.lms.service.impl;

import com.lms.entity.AuditLog;
import com.lms.repository.AuditLogRepository;
import com.lms.service.AuditService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuditServiceImpl implements AuditService {

    private final AuditLogRepository auditLogRepository;

    @Async
    @Override
    public void logActionAsync(UUID userId, String action, String entityType, String entityId, String oldVal, String newVal, String ipAddress) {
        log.debug("Async Audit Logging: action={} by user={}", action, userId);
        AuditLog auditLog = new AuditLog();
        auditLog.setLogId(UUID.randomUUID());
        auditLog.setAction(action);
        // Skeleton impl: assumes setting string fields
        auditLog.setIpAddress(ipAddress);
        auditLog.setTimestamp(LocalDateTime.now());
        auditLogRepository.save(auditLog);
    }

    @Override
    public Page<AuditLog> getAuditLogs(Pageable pageable) {
        return auditLogRepository.findAll(pageable);
    }
}
