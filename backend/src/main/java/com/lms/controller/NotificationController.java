package com.lms.controller;

import com.lms.entity.Notification;
import com.lms.repository.NotificationRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/notifications")
@RequiredArgsConstructor
@Tag(name = "Notifications", description = "User notification management")
public class NotificationController {

    private final NotificationRepository notificationRepository;

    @GetMapping("/")
    @Operation(summary = "Get paginated notifications")
    public ResponseEntity<Page<Notification>> getNotifications(@RequestParam(defaultValue = "0") int page,
                                                               @RequestParam(defaultValue = "20") int size) {
        return ResponseEntity.ok(notificationRepository.findAll(PageRequest.of(page, size)));
    }

    @PutMapping("/{id}/read")
    public ResponseEntity<Void> markAsRead(@PathVariable UUID id) {
        return ResponseEntity.ok().build();
    }

    @PutMapping("/read-all")
    public ResponseEntity<Void> markAllAsRead() {
        return ResponseEntity.ok().build();
    }

    @GetMapping("/preferences")
    public ResponseEntity<Map<String, Boolean>> getPreferences() {
        return ResponseEntity.ok(Map.of("EMAIL", true, "PUSH", true, "SMS", false));
    }

    @PutMapping("/preferences")
    public ResponseEntity<Void> updatePreferences(@RequestBody Map<String, Boolean> prefs) {
        return ResponseEntity.ok().build();
    }
}
