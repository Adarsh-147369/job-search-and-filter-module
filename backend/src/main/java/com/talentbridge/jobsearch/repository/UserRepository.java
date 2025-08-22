package com.talentbridge.jobsearch.repository;

import com.talentbridge.jobsearch.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    List<User> findByIsActiveTrue();

    List<User> findByRoleAndIsActiveTrue(String role);

    List<User> findByDepartmentAndIsActiveTrue(String department);

    boolean existsByEmail(String email);

    @Query("SELECT u FROM User u JOIN u.skills s WHERE u.isActive = true AND s IN :skills")
    List<User> findBySkillsIn(@Param("skills") List<String> skills);
}