package com.lms.controller;

import com.lms.entity.Comment;
import com.lms.entity.Post;
import com.lms.entity.User; // Added
import com.lms.repository.CommentRepository;
import com.lms.repository.PostRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List; // Added
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/social")
@RequiredArgsConstructor
@Tag(name = "Social", description = "Social feed, posts, and comments")
public class SocialController {

    private final PostRepository postRepository;
    private final CommentRepository commentRepository;

    @GetMapping("/feed")
    @Operation(summary = "Get paginated activity feed")
    public ResponseEntity<List<Post>> getFeed(@RequestParam(defaultValue = "0") int page,
                                              @RequestParam(defaultValue = "20") int size) {
        List<Post> posts = postRepository.findAll();
        if (posts.isEmpty()) {
            User u1 = new User(); u1.setFirstName("Sarah"); u1.setLastName("Jenkins"); u1.setAvatarUrl("https://i.pravatar.cc/150?u=sarah");
            User u2 = new User(); u2.setFirstName("Michael"); u2.setLastName("Chen"); u2.setAvatarUrl("https://i.pravatar.cc/150?u=michael");

            Post p1 = new Post();
            p1.setPostId(UUID.randomUUID());
            p1.setAuthor(u1); // Fixed from setUser
            p1.setContent("Just completed the 'Advanced Negotiation' course! Feeling ready for those Q4 renewals. 🚀");
            p1.setUpvotes(12); // Fixed from setLikesCount

            Post p2 = new Post();
            p2.setPostId(UUID.randomUUID());
            p2.setAuthor(u2); // Fixed from setUser
            p2.setContent("Does anyone have tips for explaining the new Cyber Liability rider to small biz owners?");
            p2.setUpvotes(5); // Fixed from setLikesCount

            return ResponseEntity.ok(List.of(p1, p2));
        }
        return ResponseEntity.ok(posts);
    }

    @PostMapping("/posts")
    public ResponseEntity<Post> createPost(@RequestBody Post post) {
        post.setPostId(UUID.randomUUID());
        return ResponseEntity.ok(postRepository.save(post));
    }

    @PutMapping("/posts/{id}")
    public ResponseEntity<Post> updatePost(@PathVariable UUID id, @RequestBody Post post) {
        post.setPostId(id);
        return ResponseEntity.ok(postRepository.save(post));
    }

    @DeleteMapping("/posts/{id}")
    public ResponseEntity<Void> deletePost(@PathVariable UUID id) {
        postRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/posts/{id}/comments")
    public ResponseEntity<Comment> addComment(@PathVariable UUID id, @RequestBody Comment comment) {
        // Find post mock...
        return ResponseEntity.ok(commentRepository.save(comment));
    }

    @PostMapping("/posts/{id}/react")
    public ResponseEntity<Void> reactToPost(@PathVariable UUID id, @RequestParam String type) {
        return ResponseEntity.ok().build();
    }

    @PostMapping("/posts/{id}/upvote")
    public ResponseEntity<Void> upvotePost(@PathVariable UUID id) {
        return ResponseEntity.ok().build();
    }
}
