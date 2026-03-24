package com.lms.controller;

import com.lms.entity.Badge;
import com.lms.entity.Challenge;
import com.lms.entity.Leaderboard;
import com.lms.entity.RewardItem;
import com.lms.repository.BadgeRepository;
import com.lms.repository.ChallengeRepository;
import com.lms.repository.LeaderboardRepository;
import com.lms.repository.RewardItemRepository;
import com.lms.service.LeaderboardService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/gamification")
@RequiredArgsConstructor
@Tag(name = "Gamification", description = "Gamification, Badges, XP, Leaderboard APIs")
public class GamificationController {

    private final LeaderboardService leaderboardService;
    private final BadgeRepository badgeRepository;
    private final ChallengeRepository challengeRepository;
    private final RewardItemRepository rewardItemRepository;

    @GetMapping("/leaderboard")
    @Operation(summary = "Get global or scoped leaderboard")
    @org.springframework.cache.annotation.Cacheable(value = "leaderboard", key = "#scope + '_' + #period + '_' + #page")
    public ResponseEntity<List<Leaderboard>> getLeaderboard(
            @RequestParam(defaultValue = "GLOBAL") String scope,
            @RequestParam(defaultValue = "ALL_TIME") String period,
            @RequestParam(defaultValue = "0") int page) {
        return ResponseEntity.ok(leaderboardService.getLeaderboard(scope, null, period));
    }

    @GetMapping("/my-stats")
    @Operation(summary = "Get current user XP, level, badges, rank")
    public ResponseEntity<Map<String, Object>> getMyStats() {
        return ResponseEntity.ok(Map.of(
            "level", 5, 
            "xp", 2500, 
            "rank", "Gold Tier",
            "coursesDone", 12,
            "hoursLearned", 45.2,
            "badgesCount", 8,
            "streakDays", 5
        ));
    }

    @GetMapping("/badges")
    @Operation(summary = "Get all available badges")
    public ResponseEntity<List<Badge>> getAllBadges() {
        return ResponseEntity.ok(badgeRepository.findAll());
    }

    @GetMapping("/challenges")
    @Operation(summary = "List active challenges")
    public ResponseEntity<List<Challenge>> getActiveChallenges() {
        return ResponseEntity.ok(challengeRepository.findAll());
    }

    @PostMapping("/challenges/{id}/join")
    public ResponseEntity<Void> joinChallenge(@PathVariable Long id) {
        return ResponseEntity.ok().build();
    }

    @GetMapping("/rewards")
    public ResponseEntity<List<RewardItem>> getRewards() {
        return ResponseEntity.ok(rewardItemRepository.findAll());
    }

    @PostMapping("/rewards/{id}/redeem")
    public ResponseEntity<Void> redeemReward(@PathVariable Long id) {
        return ResponseEntity.ok().build();
    }
}
