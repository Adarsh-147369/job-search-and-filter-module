import React, { useState, useEffect } from 'react';
import { X, DollarSign, MapPin, Users, Clock } from 'lucide-react';
import Select from 'react-select';

const SearchFilters = ({ filterOptions, currentFilters, onSearch, onReset }) => {
  const [filters, setFilters] = useState(currentFilters);

  useEffect(() => {
    setFilters(currentFilters);
  }, [currentFilters]);

  const handleInputChange = (field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(filters);
  };

  const handleReset = () => {
    onReset();
  };

  const skillOptions = filterOptions.skills?.map(skill => ({
    value: skill,
    label: skill
  })) || [];

  const selectedSkills = filters.skills?.map(skill => ({
    value: skill,
    label: skill
  })) || [];

  const customSelectStyles = {
    control: (provided) => ({
      ...provided,
      minHeight: '38px',
      border: '1px solid #e2e8f0',
      borderRadius: '6px',
      boxShadow: 'none',
      '&:hover': {
        borderColor: '#cbd5e0'
      }
    }),
    multiValue: (provided) => ({
      ...provided,
      backgroundColor: '#e2e8f0',
      borderRadius: '4px'
    }),
    multiValueLabel: (provided) => ({
      ...provided,
      color: '#2d3748',
      fontSize: '14px'
    })
  };

  return (
    <form onSubmit={handleSubmit} className="search-filters">
      {/* Department Filter */}
      <div className="filter-group">
        <label className="filter-label">
          <Users size={16} />
          Department
        </label>
        <select
          value={filters.department || ''}
          onChange={(e) => handleInputChange('department', e.target.value)}
          className="filter-select"
        >
          <option value="">All Departments</option>
          {filterOptions.departments?.map(dept => (
            <option key={dept} value={dept}>{dept}</option>
          ))}
        </select>
      </div>

      {/* Location Filter */}
      <div className="filter-group">
        <label className="filter-label">
          <MapPin size={16} />
          Location
        </label>
        <select
          value={filters.location || ''}
          onChange={(e) => handleInputChange('location', e.target.value)}
          className="filter-select"
        >
          <option value="">All Locations</option>
          {filterOptions.locations?.map(location => (
            <option key={location} value={location}>{location}</option>
          ))}
        </select>
      </div>

      {/* Job Type Filter */}
      <div className="filter-group">
        <label className="filter-label">
          <Clock size={16} />
          Job Type
        </label>
        <select
          value={filters.jobType || ''}
          onChange={(e) => handleInputChange('jobType', e.target.value)}
          className="filter-select"
        >
          <option value="">All Types</option>
          {filterOptions.jobTypes?.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      {/* Experience Level Filter */}
      <div className="filter-group">
        <label className="filter-label">
          Experience Level
        </label>
        <select
          value={filters.experienceLevel || ''}
          onChange={(e) => handleInputChange('experienceLevel', e.target.value)}
          className="filter-select"
        >
          <option value="">All Levels</option>
          {filterOptions.experienceLevels?.map(level => (
            <option key={level} value={level}>{level}</option>
          ))}
        </select>
      </div>

      {/* Skills Filter */}
      <div className="filter-group">
        <label className="filter-label">
          Required Skills
        </label>
        <Select
          isMulti
          options={skillOptions}
          value={selectedSkills}
          onChange={(selected) => {
            const skills = selected ? selected.map(option => option.value) : [];
            handleInputChange('skills', skills);
          }}
          placeholder="Select skills..."
          className="skills-select"
          styles={customSelectStyles}
          closeMenuOnSelect={false}
        />
      </div>

      {/* Salary Range Filter */}
      <div className="filter-group">
        <label className="filter-label">
          <DollarSign size={16} />
          Salary Range
        </label>
        <div className="salary-inputs">
          <input
            type="number"
            placeholder="Min"
            value={filters.salaryMin || ''}
            onChange={(e) => handleInputChange('salaryMin', e.target.value)}
            className="salary-input"
            min="0"
            step="1000"
          />
          <span className="salary-separator">-</span>
          <input
            type="number"
            placeholder="Max"
            value={filters.salaryMax || ''}
            onChange={(e) => handleInputChange('salaryMax', e.target.value)}
            className="salary-input"
            min="0"
            step="1000"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="filter-actions">
        <button type="submit" className="btn btn-primary">
          Apply Filters
        </button>
        <button type="button" onClick={handleReset} className="btn btn-secondary">
          <X size={16} />
          Reset
        </button>
      </div>
    </form>
  );
};

export default SearchFilters;