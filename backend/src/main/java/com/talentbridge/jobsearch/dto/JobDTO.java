package com.talentbridge.jobsearch.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDate;
import java.util.Set;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class JobDTO {
    private Long id;
    private String title;
    private String department;
    private String location;
    private String jobType;
    private String experienceLevel;
    private String salaryRange;
    private String description;
    private String requirements;
    private String benefits;
    private LocalDate postedDate;
    private LocalDate deadline;
    private String postedBy;
    private Boolean isActive;
    private Set<String> skills;
    private Integer applicationsCount;
}