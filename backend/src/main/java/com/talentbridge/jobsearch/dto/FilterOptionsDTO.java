package com.talentbridge.jobsearch.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.util.Set;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class FilterOptionsDTO {
    private Set<String> departments;
    private Set<String> locations;
    private Set<String> jobTypes;
    private Set<String> experienceLevels;
    private Set<String> skills;
}