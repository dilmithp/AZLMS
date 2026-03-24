package com.lms.scheduler;

import com.lms.service.NotificationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class SmartNudgeScheduler {

    private final NotificationService notificationService;

    // Run every day at 9 AM
    @Scheduled(cron = "0 0 9 * * ?")
    public void sendDailyNudges() {
        log.info("Starting daily smart nudges...");
        // TODO: Identify at-risk learners, streak preservation candidates
        // notificationService.sendNotification(userId, "System", "IN_APP", "Don't break your streak!", "Log in today to keep your streak alive!");
        log.info("Daily smart nudges completed.");
    }
}
