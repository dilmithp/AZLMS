package com.lms.repository;

import com.lms.entity.User;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface UserRepository extends JpaRepository<User, UUID> {
    
    @EntityGraph(attributePaths = {"manager"})
    Optional<User> findById(UUID id);

    @EntityGraph(attributePaths = {"manager"})
    Optional<User> findByEmail(String email);
    
    Boolean existsByEmail(String email);
}
