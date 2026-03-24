package com.lms.service;

import com.lms.entity.Notification;
import com.lms.entity.enums.NotificationChannel;
import java.util.UUID;

public interface NotificationService {
    void sendNotification(UUID userId, String title, String body, NotificationChannel preferredChannel);
}
