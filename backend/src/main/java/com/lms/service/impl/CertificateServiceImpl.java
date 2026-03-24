package com.lms.service.impl;

import com.lms.entity.Certificate;
import com.lms.exception.ResourceNotFoundException;
import com.lms.repository.CertificateRepository;
import com.lms.service.CertificateService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class CertificateServiceImpl implements CertificateService {

    private final CertificateRepository certificateRepository;

    @Override
    @org.springframework.scheduling.annotation.Async
    public Certificate generateCertificate(UUID userId, UUID courseId) {
        log.info("Generating certificate for user {} and course {}", userId, courseId);
        // Skeleton impl: generating PDF with iText, uploading to S3
        Certificate cert = new Certificate();
        cert.setCertificateId(UUID.randomUUID());
        cert.setCertificateNumber("CERT-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        cert.setIssuedAt(LocalDateTime.now());
        cert.setPdfUrl("https://s3.amazonaws.com/lms-bucket/certs/" + cert.getCertificateNumber() + ".pdf");
        return certificateRepository.save(cert);
    }

    @Override
    public List<Certificate> getUserCertificates(UUID userId) {
        // Find by User is a mock here since we just use findAll for skeleton, actual implementation needs Custom Repo method
        return certificateRepository.findAll(); 
    }

    @Override
    public Certificate getCertificate(UUID certificateId) {
        return certificateRepository.findById(certificateId)
                .orElseThrow(() -> new ResourceNotFoundException("Certificate not found"));
    }

    @Override
    public String getCertificatePdfUrl(UUID certificateId) {
        return getCertificate(certificateId).getPdfUrl();
    }

    @Override
    public boolean verifyCertificate(UUID certificateId) {
        return certificateRepository.existsById(certificateId);
    }
}
