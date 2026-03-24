package com.lms.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "mentions")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Mention {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long mentionId;

    // We can just keep the IDs generic or map to post / comment specifically
    private String targetType; // POST or COMMENT
    private String targetId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "mentioned_user_id", nullable = false)
    private User mentionedUser;
}
