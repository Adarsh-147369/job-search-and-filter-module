package com.talentbridge.jobsearch.repository;

import com.talentbridge.jobsearch.entity.Application;
import com.talentbridge.jobsearch.entity.Job;
import com.talentbridge.jobsearch.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {

    Page<Application> findByUser(User user, Pageable pageable);

    Page<Application> findByJob(Job job, Pageable pageable);

    List<Application> findByStatus(String status);

    Optional<Application> findByUserAndJob(User user, Job job);

    boolean existsByUserAndJob(User user, Job job);

    Long countByJob(Job job);

    Long countByStatus(String status);

    List<Application> findByUserAndStatus(User user, String status);

    @Query("SELECT a.status, COUNT(a) FROM Application a GROUP BY a.status")
    List<Object[]> getApplicationStatistics();
}