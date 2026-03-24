package com.lms.entity;

import com.lms.entity.enums.LeaderboardPeriod;
import com.lms.entity.enums.LeaderboardScopeType;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "leaderboards")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Leaderboard {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long leaderboardId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private LeaderboardScopeType scopeType;

    private String scopeId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private LeaderboardPeriod period;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "user_rank")
    private Integer rank;

    private Long xpTotal;

    @UpdateTimestamp
    private LocalDateTime updatedAt;
}
