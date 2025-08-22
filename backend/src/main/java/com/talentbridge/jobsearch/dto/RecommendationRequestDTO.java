package com.talentbridge.jobsearch.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.util.Set;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RecommendationRequestDTO {
    private Set<String> skills;
    private String experienceLevel;
    private Integer limit;
}