package com.lms.service;

import com.lms.entity.Certificate;
import java.util.List;
import java.util.UUID;

public interface CertificateService {
    Certificate generateCertificate(UUID userId, UUID courseId);
    List<Certificate> getUserCertificates(UUID userId);
    Certificate getCertificate(UUID certificateId);
    String getCertificatePdfUrl(UUID certificateId);
    boolean verifyCertificate(UUID certificateId);
}
