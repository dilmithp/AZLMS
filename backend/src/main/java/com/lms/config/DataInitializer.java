package com.lms.config;

import com.lms.entity.*;
import com.lms.entity.Module;
import com.lms.entity.enums.*;
import com.lms.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.UUID;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final CourseRepository courseRepository;
    private final ProgramRepository programRepository;
    private final ModuleRepository moduleRepository;
    private final LessonRepository lessonRepository;
    private final BadgeRepository badgeRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(String... args) {
        if (userRepository.findByEmail("superadmin@lms.com").isPresent()) {
            log.info("Super Admin already exists. Checking for other demo data...");
            if (courseRepository.existsById(UUID.fromString("68c5f438-86f9-4c5f-9129-2bf749a9d951"))) {
                log.info("Demo courses already exist. Skipping full initialization.");
                return;
            }
        }

        log.info("Ensuring Super Admin and Sri Lankan Insurance demo data...");

        // 1. Create Users
        User superAdmin = User.builder()
                .email("superadmin@lms.com")
                .passwordHash(passwordEncoder.encode("SuperAdmin@123"))
                .firstName("Super")
                .lastName("Admin")
                .role(UserRole.SUPER_ADMIN)
                .status(UserStatus.ACTIVE)
                .totalXp(5000L)
                .build();
        userRepository.save(superAdmin);

        User arjuna = User.builder()
                .email("arjuna@lms.lk")
                .passwordHash(passwordEncoder.encode("Password123!"))
                .firstName("Arjuna")
                .lastName("Ranatunga")
                .role(UserRole.MANAGER)
                .status(UserStatus.ACTIVE)
                .build();
        userRepository.save(arjuna);

        User chamari = User.builder()
                .email("chamari@lms.lk")
                .passwordHash(passwordEncoder.encode("Password123!"))
                .firstName("Chamari")
                .lastName("Atapattu")
                .role(UserRole.TRAINER)
                .status(UserStatus.ACTIVE)
                .build();
        userRepository.save(chamari);

        User kasun = User.builder()
                .email("kasun@lms.lk")
                .passwordHash(passwordEncoder.encode("Password123!"))
                .firstName("Kasun")
                .lastName("Rajitha")
                .role(UserRole.AGENT)
                .status(UserStatus.ACTIVE)
                .manager(arjuna)
                .totalXp(1200L)
                .currentLevel(3)
                .loginStreak(5)
                .build();
        userRepository.save(kasun);

        // 2. Create Program
        Program insurancePro = Program.builder()
                .programId(UUID.fromString("8f7e6d5c-4b3a-2b1c-0d9e-8f7a6b5c4d32"))
                .title("Insurance Professional Certification")
                .description("Comprehensive certification for insurance agents in Sri Lanka.")
                .status(ProgramStatus.PUBLISHED)
                .build();
        programRepository.saveAndFlush(insurancePro);

        // 3. Create Courses
        Course lawCourse = Course.builder()
                .courseId(UUID.fromString("68c5f438-86f9-4c5f-9129-2bf749a9d951"))
                .title("Principles of Sri Lankan Insurance Law")
                .description("In-depth study of the legal framework governing insurance in Sri Lanka.")
                .difficulty(DifficultyLevel.INTERMEDIATE)
                .status(CourseStatus.PUBLISHED)
                .program(insurancePro)
                .createdBy(chamari)
                .publishedAt(LocalDateTime.now())
                .durationMinutes(120)
                .build();
        courseRepository.saveAndFlush(lawCourse);

        Course motorCourse = Course.builder()
                .courseId(UUID.fromString("7d9c8b7a-6f5e-4d3c-2b1a-0e9d8c7b6a5f"))
                .title("Motor Insurance & Claim Settlement SL")
                .description("Master the complexities of motor insurance policies and the claim settlement process.")
                .difficulty(DifficultyLevel.ADVANCED)
                .status(CourseStatus.PUBLISHED)
                .program(insurancePro)
                .createdBy(chamari)
                .publishedAt(LocalDateTime.now())
                .durationMinutes(180)
                .build();
        courseRepository.saveAndFlush(motorCourse);

        // 4. Create Modules & Lessons
        Module module1 = Module.builder()
                .course(lawCourse)
                .title("Legal Framework Overview")
                .orderIndex(1)
                .build();
        moduleRepository.saveAndFlush(module1);

        Lesson lesson1 = Lesson.builder()
                .module(module1)
                .title("Introduction to Insurance Act")
                .contentType(ContentType.VIDEO)
                .contentUrl("https://www.youtube.com/embed/S_B2Vd0_N2U")
                .durationSeconds(600)
                .orderIndex(1)
                .xpReward(50)
                .build();
        lessonRepository.save(lesson1);

        Lesson lesson2 = Lesson.builder()
                .module(module1)
                .title("Rights and Obligations")
                .contentType(ContentType.HTML5)
                .contentUrl("https://en.wikipedia.org/wiki/Insurance_in_Sri_Lanka")
                .durationSeconds(300)
                .orderIndex(2)
                .xpReward(30)
                .build();
        lessonRepository.save(lesson2);

        // 5. Create Badges
        Badge badge1 = Badge.builder()
                .name("Law Master")
                .description("Completed the Insurance Law course.")
                .iconUrl("shield-check")
                .badgeType(BadgeType.SKILL)
                .criteria(Map.of("xp", 500))
                .build();
        badgeRepository.save(badge1);

        Badge badge2 = Badge.builder()
                .name("Claim Expert")
                .description("Successfully settled mock motor claims.")
                .iconUrl("settings")
                .badgeType(BadgeType.MILESTONE)
                .criteria(Map.of("xp", 1000))
                .build();
        badgeRepository.save(badge2);

        log.info("Database seeding completed successfully.");
    }
}
