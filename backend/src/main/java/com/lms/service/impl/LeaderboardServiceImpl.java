package com.lms.service.impl;

import com.lms.entity.Leaderboard;
import com.lms.entity.User;
import com.lms.entity.enums.LeaderboardScopeType;
import com.lms.service.LeaderboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.core.ZSetOperations.TypedTuple;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;
import java.util.Set;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class LeaderboardServiceImpl implements LeaderboardService {

    private final RedisTemplate<String, String> redisTemplate;

    @Override
    public void updateScore(LeaderboardScopeType scope, String scopeId, UUID userId, double increment) {
        String key = "leaderboard:" + scope.name() + ":" + scopeId;
        redisTemplate.opsForZSet().incrementScore(key, userId.toString(), increment);
        // We can publish to a WebSocket topic about leaderboard change here
    }

    @Override
    public Set<TypedTuple<String>> getTopUsers(LeaderboardScopeType scope, String scopeId, int topN) {
        String key = "leaderboard:" + scope.name() + ":" + scopeId;
        return redisTemplate.opsForZSet().reverseRangeWithScores(key, 0, topN - 1);
    }

    @Override
    public List<Leaderboard> getLeaderboard(String scope, UUID scopeId, String period) {
        // Returns mock data for now
        User u1 = new User(); u1.setFirstName("Sarah"); u1.setLastName("Jenkins");
        User u2 = new User(); u2.setFirstName("Michael"); u2.setLastName("Chen");
        User u3 = new User(); u3.setFirstName("Emma"); u3.setLastName("Rodriguez");

        return List.of(
            Leaderboard.builder().rank(1).user(u1).xpTotal(15400L).build(),
            Leaderboard.builder().rank(2).user(u2).xpTotal(14200L).build(),
            Leaderboard.builder().rank(3).user(u3).xpTotal(13800L).build()
        );
    }
}
