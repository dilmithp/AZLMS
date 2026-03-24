package com.lms.service.impl;

import com.lms.entity.enums.NotificationChannel;
import com.lms.service.NotificationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class NotificationServiceImpl implements NotificationService {

    private final JavaMailSender mailSender;
    private final SimpMessagingTemplate messagingTemplate;

    @Override
    @Async
    public void sendNotification(UUID userId, String title, String body, NotificationChannel preferredChannel) {
        log.info("Sending notification to User {} via {}: {}", userId, preferredChannel, title);
        
        switch (preferredChannel) {
            case EMAIL:
                sendEmail("user@example.com", title, body); // real implementation fetches user email
                break;
            case IN_APP:
            case PUSH:
                messagingTemplate.convertAndSend("/topic/user/" + userId + "/notifications", title + ": " + body);
                break;
            case SMS:
                // Twilio logic here
                break;
        }
    }

    private void sendEmail(String to, String subject, String text) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(to);
        message.setSubject(subject);
        message.setText(text);
        mailSender.send(message);
    }
}
