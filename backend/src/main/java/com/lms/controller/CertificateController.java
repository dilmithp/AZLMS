package com.lms.controller;

import com.lms.entity.Certificate;
import com.lms.service.CertificateService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/certificates")
@RequiredArgsConstructor
@Tag(name = "Certificates", description = "Certificate management APIs")
public class CertificateController {

    private final CertificateService certificateService;

    @GetMapping("/my-certificates")
    @Operation(summary = "Get current user certificates")
    @PreAuthorize("hasAnyRole('LEARNER', 'AGENT', 'MANAGER', 'ADMIN')")
    public ResponseEntity<List<Certificate>> getMyCertificates() {
        // Hardcoded UUID for skeleton
        return ResponseEntity.ok(certificateService.getUserCertificates(UUID.randomUUID()));
    }

    @GetMapping("/{certificateId}/download")
    @Operation(summary = "Download certificate PDF")
    public ResponseEntity<String> downloadCertificate(@PathVariable UUID certificateId) {
        return ResponseEntity.ok(certificateService.getCertificatePdfUrl(certificateId));
    }

    @GetMapping("/{certificateId}/verify")
    @Operation(summary = "Verify certificate validity")
    public ResponseEntity<Boolean> verifyCertificate(@PathVariable UUID certificateId) {
        return ResponseEntity.ok(certificateService.verifyCertificate(certificateId));
    }
}
