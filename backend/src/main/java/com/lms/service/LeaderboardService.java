package com.lms.service;

import com.lms.entity.Leaderboard;
import com.lms.entity.enums.LeaderboardScopeType;
import org.springframework.data.redis.core.ZSetOperations.TypedTuple;

import java.util.List;
import java.util.Set;
import java.util.UUID;

public interface LeaderboardService {
    void updateScore(LeaderboardScopeType scope, String scopeId, UUID userId, double increment);
    Set<TypedTuple<String>> getTopUsers(LeaderboardScopeType scope, String scopeId, int topN);
    List<Leaderboard> getLeaderboard(String scope, UUID scopeId, String period);
}
