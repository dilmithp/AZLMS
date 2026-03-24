package com.lms.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "reactions")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Reaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long reactionId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false)
    private String targetType; // POST or COMMENT

    @Column(nullable = false)
    private String targetId;

    @Column(nullable = false)
    private String reactionType; // e.g. LIKE, HEART
}
