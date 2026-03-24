package com.lms.service.impl;

import com.lms.entity.Leaderboard;
import com.lms.entity.User;
import com.lms.entity.enums.LeaderboardScopeType;
import com.lms.service.LeaderboardService;
import org.springframework.stereotype.Service;
import org.springframework.data.redis.core.ZSetOperations.TypedTuple;

import java.util.Collections;
import java.util.List;
import java.util.Set;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class LeaderboardServiceImpl implements LeaderboardService {

    private final ConcurrentHashMap<String, Double> mockScores = new ConcurrentHashMap<>();

    @Override
    public void updateScore(LeaderboardScopeType scope, String scopeId, UUID userId, double increment) {
        String key = "leaderboard:" + scope.name() + ":" + scopeId + ":" + userId;
        mockScores.merge(key, increment, Double::sum);
    }

    @Override
    public Set<TypedTuple<String>> getTopUsers(LeaderboardScopeType scope, String scopeId, int topN) {
        return Collections.emptySet();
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
