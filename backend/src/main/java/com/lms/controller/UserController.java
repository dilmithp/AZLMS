package com.lms.controller;

import com.lms.entity.User;
import com.lms.entity.UserProfile;
import com.lms.repository.UserRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/users")
@RequiredArgsConstructor
@Tag(name = "Users", description = "User management and SCIM integration")
public class UserController {

    private final UserRepository userRepository;

    @GetMapping("/")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'ADMIN')")
    public ResponseEntity<Page<User>> getAllUsers(@RequestParam(defaultValue = "0") int page,
                                                  @RequestParam(defaultValue = "20") int size) {
        return ResponseEntity.ok(userRepository.findAll(PageRequest.of(page, size)));
    }

    @PostMapping(value = "/bulk-import", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPER_ADMIN')")
    @Operation(summary = "Batch create users from CSV")
    public ResponseEntity<String> bulkImport(@RequestPart MultipartFile file) {
        // mock logic
        return ResponseEntity.ok("Imported successfully");
    }

    @GetMapping("/me")
    public ResponseEntity<UserProfile> getCurrentProfile() {
        return ResponseEntity.ok(new UserProfile());
    }

    @PutMapping("/me/profile")
    public ResponseEntity<UserProfile> updateCurrentProfile(@RequestBody UserProfile profile) {
        return ResponseEntity.ok(profile);
    }

    @GetMapping("/{userId}/learning-summary")
    public ResponseEntity<Map<String, Object>> getLearningSummary(@PathVariable UUID userId) {
        return ResponseEntity.ok(Map.of("completed", 5, "inProgress", 2));
    }

    @GetMapping("/{userId}/badges")
    public ResponseEntity<List<Object>> getUserBadges(@PathVariable UUID userId) {
        return ResponseEntity.ok(List.of());
    }
}
