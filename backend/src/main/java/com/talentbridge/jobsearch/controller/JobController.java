package com.talentbridge.jobsearch.controller;

import com.talentbridge.jobsearch.dto.*;
import com.talentbridge.jobsearch.service.JobService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;
import java.util.Set;

@RestController
@RequestMapping("/api/jobs")
@RequiredArgsConstructor
@Slf4j
@Validated
@CrossOrigin(origins = "http://localhost:3000")
public class JobController {

    private final JobService jobService;

    @PostMapping("/search")
    public ResponseEntity<JobSearchResponseDTO> searchJobs(@Valid @RequestBody JobSearchRequestDTO searchRequest) {
        log.info("Received job search request: {}", searchRequest);

        try {
            JobSearchResponseDTO response = jobService.searchJobs(searchRequest);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Error searching jobs", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping
    public ResponseEntity<JobSearchResponseDTO> getAllJobs(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "postedDate") String sortBy,
            @RequestParam(defaultValue = "DESC") String sortDirection) {

        log.info("Fetching all jobs - page: {}, size: {}, sortBy: {}, sortDirection: {}",
                page, size, sortBy, sortDirection);

        try {
            JobSearchResponseDTO response = jobService.getAllJobs(page, size, sortBy, sortDirection);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Error fetching all jobs", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<JobDTO> getJobById(@PathVariable Long id) {
        log.info("Fetching job with ID: {}", id);

        try {
            return jobService.getJobById(id)
                    .map(job -> ResponseEntity.ok(job))
                    .orElse(ResponseEntity.notFound().build());
        } catch (Exception e) {
            log.error("Error fetching job with ID: {}", id, e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/department/{department}")
    public ResponseEntity<JobSearchResponseDTO> getJobsByDepartment(
            @PathVariable String department,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        log.info("Fetching jobs for department: {}", department);

        try {
            JobSearchResponseDTO response = jobService.getJobsByDepartment(department, page, size);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Error fetching jobs for department: {}", department, e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/filters")
    public ResponseEntity<FilterOptionsDTO> getFilterOptions() {
        log.info("Fetching filter options");

        try {
            FilterOptionsDTO options = jobService.getFilterOptions();
            return ResponseEntity.ok(options);
        } catch (Exception e) {
            log.error("Error fetching filter options", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @PostMapping("/recommendations")
    public ResponseEntity<List<JobDTO>> getRecommendedJobs(
            @RequestBody RecommendationRequestDTO request) {

        log.info("Getting job recommendations for user with skills: {}", request.getSkills());

        try {
            List<JobDTO> recommendations = jobService.getRecommendedJobs(
                    request.getSkills(),
                    request.getExperienceLevel(),
                    request.getLimit() != null ? request.getLimit() : 5);
            return ResponseEntity.ok(recommendations);
        } catch (Exception e) {
            log.error("Error getting job recommendations", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/search/{keyword}")
    public ResponseEntity<JobSearchResponseDTO> searchJobsByKeyword(
            @PathVariable String keyword,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        log.info("Searching jobs by keyword: {}", keyword);

        try {
            JobSearchRequestDTO searchRequest = new JobSearchRequestDTO();
            searchRequest.setKeyword(keyword);
            searchRequest.setPage(page);
            searchRequest.setSize(size);

            JobSearchResponseDTO response = jobService.searchJobs(searchRequest);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Error searching jobs by keyword: {}", keyword, e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
}