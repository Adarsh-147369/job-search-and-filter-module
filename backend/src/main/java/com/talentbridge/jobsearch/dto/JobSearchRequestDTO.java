package com.talentbridge.jobsearch.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.util.Set;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class JobSearchRequestDTO {
    private String keyword;
    private String department;
    private String location;
    private String jobType;
    private String experienceLevel;
    private Set<String> skills;
    private String salaryMin;
    private String salaryMax;
    private String sortBy = "postedDate";
    private String sortDirection = "DESC";
    private Integer page = 0;
    private Integer size = 10;
}