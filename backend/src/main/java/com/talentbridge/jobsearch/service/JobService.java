package com.talentbridge.jobsearch.service;

import com.talentbridge.jobsearch.dto.*;
import com.talentbridge.jobsearch.entity.Job;
import com.talentbridge.jobsearch.repository.JobRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.HashSet;
import java.util.List;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class JobService {

    private final JobRepository jobRepository;

    public JobSearchResponseDTO searchJobs(JobSearchRequestDTO searchRequest) {
        log.info("Searching jobs with filters: {}", searchRequest);

        Sort sort = createSort(searchRequest.getSortBy(), searchRequest.getSortDirection());
        Pageable pageable = PageRequest.of(searchRequest.getPage(), searchRequest.getSize(), sort);

        Page<Job> jobPage;

        if (hasAdvancedFilters(searchRequest)) {
            jobPage = jobRepository.findWithFilters(
                    searchRequest.getKeyword(),
                    searchRequest.getDepartment(),
                    searchRequest.getLocation(),
                    searchRequest.getJobType(),
                    searchRequest.getExperienceLevel(),
                    LocalDate.now(),
                    pageable);
        } else if (searchRequest.getKeyword() != null && !searchRequest.getKeyword().trim().isEmpty()) {
            jobPage = jobRepository.findByKeyword(searchRequest.getKeyword().trim(), pageable);
        } else {
            jobPage = jobRepository.findByIsActiveTrue(pageable);
        }

        if (searchRequest.getSkills() != null && !searchRequest.getSkills().isEmpty()) {
            jobPage = filterBySkills(jobPage, searchRequest.getSkills(), pageable);
        }

        List<JobDTO> jobDTOs = jobPage.getContent().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());

        JobSearchResponseDTO response = new JobSearchResponseDTO();
        response.setJobs(jobDTOs);
        response.setTotalElements(jobPage.getTotalElements());
        response.setTotalPages(jobPage.getTotalPages());
        response.setCurrentPage(jobPage.getNumber());
        response.setPageSize(jobPage.getSize());
        response.setHasNext(jobPage.hasNext());
        response.setHasPrevious(jobPage.hasPrevious());

        log.info("Found {} jobs matching search criteria", jobPage.getTotalElements());
        return response;
    }

    public Optional<JobDTO> getJobById(Long id) {
        log.info("Fetching job with ID: {}", id);
        return jobRepository.findById(id).map(this::convertToDTO);
    }

    public JobSearchResponseDTO getAllJobs(int page, int size, String sortBy, String sortDirection) {
        log.info("Fetching all active jobs - page: {}, size: {}", page, size);

        Sort sort = createSort(sortBy, sortDirection);
        Pageable pageable = PageRequest.of(page, size, sort);
        Page<Job> jobPage = jobRepository.findByIsActiveTrue(pageable);

        List<JobDTO> jobDTOs = jobPage.getContent().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());

        JobSearchResponseDTO response = new JobSearchResponseDTO();
        response.setJobs(jobDTOs);
        response.setTotalElements(jobPage.getTotalElements());
        response.setTotalPages(jobPage.getTotalPages());
        response.setCurrentPage(jobPage.getNumber());
        response.setPageSize(jobPage.getSize());
        response.setHasNext(jobPage.hasNext());
        response.setHasPrevious(jobPage.hasPrevious());

        return response;
    }

    public FilterOptionsDTO getFilterOptions() {
        log.info("Fetching filter options");

        FilterOptionsDTO options = new FilterOptionsDTO();
        options.setDepartments(new HashSet<>(jobRepository.findAllDepartments()));
        options.setLocations(new HashSet<>(jobRepository.findAllLocations()));
        options.setJobTypes(new HashSet<>(jobRepository.findAllJobTypes()));
        options.setExperienceLevels(new HashSet<>(jobRepository.findAllExperienceLevels()));
        options.setSkills(new HashSet<>(jobRepository.findAllSkills()));

        return options;
    }

    public JobSearchResponseDTO getJobsByDepartment(String department, int page, int size) {
        log.info("Fetching jobs for department: {}", department);

        JobSearchRequestDTO searchRequest = new JobSearchRequestDTO();
        searchRequest.setDepartment(department);
        searchRequest.setPage(page);
        searchRequest.setSize(size);

        return searchJobs(searchRequest);
    }

    public List<JobDTO> getRecommendedJobs(Set<String> userSkills, String experienceLevel, int limit) {
        log.info("Getting recommended jobs for skills: {} and experience: {}", userSkills, experienceLevel);

        Pageable pageable = PageRequest.of(0, limit, Sort.by(Sort.Direction.DESC, "postedDate"));

        Page<Job> recommendedJobs;
        if (userSkills != null && !userSkills.isEmpty()) {
            recommendedJobs = jobRepository.findBySkillsIn(userSkills, pageable);
        } else {

            JobSearchRequestDTO searchRequest = new JobSearchRequestDTO();
            searchRequest.setExperienceLevel(experienceLevel);
            searchRequest.setSize(limit);
            return searchJobs(searchRequest).getJobs();
        }

        return recommendedJobs.getContent().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    private JobDTO convertToDTO(Job job) {
        JobDTO dto = new JobDTO();
        dto.setId(job.getId());
        dto.setTitle(job.getTitle());
        dto.setDepartment(job.getDepartment());
        dto.setLocation(job.getLocation());
        dto.setJobType(job.getJobType());
        dto.setExperienceLevel(job.getExperienceLevel());
        dto.setSalaryRange(job.getSalaryRange());
        dto.setDescription(job.getDescription());
        dto.setRequirements(job.getRequirements());
        dto.setBenefits(job.getBenefits());
        dto.setPostedDate(job.getPostedDate());
        dto.setDeadline(job.getDeadline());
        dto.setPostedBy(job.getPostedBy());
        dto.setIsActive(job.getIsActive());
        dto.setSkills(job.getSkills());
        dto.setApplicationsCount(job.getApplicationsCount());
        return dto;
    }

    private Sort createSort(String sortBy, String sortDirection) {
        Sort.Direction direction = "ASC".equalsIgnoreCase(sortDirection) ? Sort.Direction.ASC : Sort.Direction.DESC;

        String field = switch (sortBy != null ? sortBy.toLowerCase() : "posteddate") {
            case "title" -> "title";
            case "department" -> "department";
            case "deadline" -> "deadline";
            case "salary" -> "salaryRange";
            default -> "postedDate";
        };

        return Sort.by(direction, field);
    }

    private boolean hasAdvancedFilters(JobSearchRequestDTO searchRequest) {
        return searchRequest.getDepartment() != null ||
                searchRequest.getLocation() != null ||
                searchRequest.getJobType() != null ||
                searchRequest.getExperienceLevel() != null;
    }

    private Page<Job> filterBySkills(Page<Job> jobPage, Set<String> skills, Pageable pageable) {

        return jobPage;
    }
}