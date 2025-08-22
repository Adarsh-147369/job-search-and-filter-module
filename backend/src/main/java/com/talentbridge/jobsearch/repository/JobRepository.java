package com.talentbridge.jobsearch.repository;

import com.talentbridge.jobsearch.entity.Job;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Set;

@Repository
public interface JobRepository extends JpaRepository<Job, Long> {

    Page<Job> findByIsActiveTrue(Pageable pageable);

    @Query("SELECT j FROM Job j WHERE j.isActive = true AND " +
            "(LOWER(j.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "LOWER(j.description) LIKE LOWER(CONCAT('%', :keyword, '%')))")
    Page<Job> findByKeyword(@Param("keyword") String keyword, Pageable pageable);

    @Query("SELECT j FROM Job j WHERE j.isActive = true " +
            "AND (:keyword IS NULL OR LOWER(j.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(j.description) LIKE LOWER(CONCAT('%', :keyword, '%'))) "
            +
            "AND (:department IS NULL OR j.department = :department) " +
            "AND (:location IS NULL OR j.location = :location) " +
            "AND (:jobType IS NULL OR j.jobType = :jobType) " +
            "AND (:experienceLevel IS NULL OR j.experienceLevel = :experienceLevel) " +
            "AND j.deadline >= :currentDate")
    Page<Job> findWithFilters(
            @Param("keyword") String keyword,
            @Param("department") String department,
            @Param("location") String location,
            @Param("jobType") String jobType,
            @Param("experienceLevel") String experienceLevel,
            @Param("currentDate") LocalDate currentDate,
            Pageable pageable);

    @Query("SELECT DISTINCT j.department FROM Job j WHERE j.isActive = true ORDER BY j.department")
    List<String> findAllDepartments();

    @Query("SELECT DISTINCT j.location FROM Job j WHERE j.isActive = true ORDER BY j.location")
    List<String> findAllLocations();

    @Query("SELECT DISTINCT j.jobType FROM Job j WHERE j.isActive = true ORDER BY j.jobType")
    List<String> findAllJobTypes();

    @Query("SELECT DISTINCT j.experienceLevel FROM Job j WHERE j.isActive = true ORDER BY j.experienceLevel")
    List<String> findAllExperienceLevels();

    @Query("SELECT DISTINCT s FROM Job j JOIN j.skills s WHERE j.isActive = true ORDER BY s")
    List<String> findAllSkills();

    @Query("SELECT j FROM Job j JOIN j.skills s WHERE j.isActive = true AND s IN :skills")
    Page<Job> findBySkillsIn(@Param("skills") Set<String> skills, Pageable pageable);

    Page<Job> findByPostedByAndIsActiveTrue(String postedBy, Pageable pageable);

    Long countByIsActiveTrue();

    @Query("SELECT j FROM Job j WHERE j.isActive = true AND j.deadline BETWEEN :startDate AND :endDate")
    List<Job> findJobsExpiringSoon(@Param("startDate") LocalDate startDate, @Param("endDate") LocalDate endDate);
}