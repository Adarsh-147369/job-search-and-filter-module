import React, { useState, useEffect } from 'react';
import { useQuery } from 'react-query';
import { jobService } from '../services/api';
import SearchFilters from './SearchFilters';
import JobList from './JobList';
import Pagination from './Pagination';
import LoadingSpinner from './LoadingSpinner';
import { Search } from 'lucide-react';

const JobSearch = () => {
  const [searchFilters, setSearchFilters] = useState({
    keyword: '',
    department: '',
    location: '',
    jobType: '',
    experienceLevel: '',
    skills: [],
    salaryMin: '',
    salaryMax: '',
    sortBy: 'postedDate',
    sortDirection: 'DESC',
    page: 0,
    size: 10
  });

  const [showFilters, setShowFilters] = useState(true);


  const {
    data: jobsData,
    isLoading: isLoadingJobs,
    error: jobsError,
    refetch: refetchJobs
  } = useQuery(
    ['jobs', searchFilters],
    () => jobService.searchJobs(searchFilters),
    {
      keepPreviousData: true,
      staleTime: 30000, 
    }
  );

  const {
    data: filterOptions,
    isLoading: isLoadingFilters
  } = useQuery(
    'filterOptions',
    jobService.getFilterOptions,
    {
      staleTime: 5 * 60 * 1000, 
    }
  );

  const handleSearch = (filters) => {
    setSearchFilters({
      ...searchFilters,
      ...filters,
      page: 0
    });
  };

  const handlePageChange = (newPage) => {
    setSearchFilters({
      ...searchFilters,
      page: newPage
    });
  };

  const handleSortChange = (sortBy, sortDirection) => {
    setSearchFilters({
      ...searchFilters,
      sortBy,
      sortDirection,
      page: 0
    });
  };

  const handleQuickSearch = (event) => {
    if (event.key === 'Enter') {
      handleSearch({ keyword: event.target.value });
    }
  };

  if (isLoadingFilters) {
    return <LoadingSpinner />;
  }

  return (
    <div className="job-search">
      <div className="job-search-header">
        <h1 className="page-title">Find Your Next Opportunity</h1>
        <p className="page-subtitle">
          Explore internal job openings and advance your career within our organization
        </p>

        {}
        <div className="quick-search">
          <div className="search-input-group">
            <Search size={20} className="search-icon" />
            <input
              type="text"
              placeholder="Search jobs by title, skills, or keywords..."
              className="quick-search-input"
              onKeyPress={handleQuickSearch}
              defaultValue={searchFilters.keyword}
            />
          </div>
        </div>
      </div>

      <div className="job-search-content">
        {}
        <aside className={`job-search-sidebar ${showFilters ? 'visible' : 'hidden'}`}>
          <div className="sidebar-header">
            <h2>Filters</h2>
            <button 
              className="toggle-filters-btn mobile-only"
              onClick={() => setShowFilters(!showFilters)}
            >
              {showFilters ? 'Hide' : 'Show'} Filters
            </button>
          </div>

          {filterOptions && (
            <SearchFilters
              filterOptions={filterOptions}
              currentFilters={searchFilters}
              onSearch={handleSearch}
              onReset={() => {
                const resetFilters = {
                  keyword: '',
                  department: '',
                  location: '',
                  jobType: '',
                  experienceLevel: '',
                  skills: [],
                  salaryMin: '',
                  salaryMax: '',
                  sortBy: 'postedDate',
                  sortDirection: 'DESC',
                  page: 0,
                  size: 10
                };
                setSearchFilters(resetFilters);
              }}
            />
          )}
        </aside>

        {}
        <main className="job-search-main">
          {}
          <div className="results-header">
            <div className="results-info">
              {jobsData && (
                <p className="results-count">
                  Showing {jobsData.jobs?.length || 0} of {jobsData.totalElements || 0} jobs
                  {searchFilters.keyword && (
                    <span> for "{searchFilters.keyword}"</span>
                  )}
                </p>
              )}
            </div>

            <div className="results-controls">
              <button 
                className="toggle-filters-btn desktop-hidden"
                onClick={() => setShowFilters(!showFilters)}
              >
                {showFilters ? 'Hide' : 'Show'} Filters
              </button>

              <div className="sort-controls">
                <label>Sort by:</label>
                <select
                  value={`${searchFilters.sortBy}-${searchFilters.sortDirection}`}
                  onChange={(e) => {
                    const [sortBy, sortDirection] = e.target.value.split('-');
                    handleSortChange(sortBy, sortDirection);
                  }}
                  className="sort-select"
                >
                  <option value="postedDate-DESC">Newest First</option>
                  <option value="postedDate-ASC">Oldest First</option>
                  <option value="title-ASC">Title A-Z</option>
                  <option value="title-DESC">Title Z-A</option>
                  <option value="deadline-ASC">Deadline Soon</option>
                  <option value="deadline-DESC">Deadline Later</option>
                </select>
              </div>
            </div>
          </div>

          {}
          {isLoadingJobs ? (
            <LoadingSpinner />
          ) : jobsError ? (
            <div className="error-message">
              <p>Error loading jobs: {jobsError.message}</p>
              <button onClick={refetchJobs} className="retry-btn">
                Try Again
              </button>
            </div>
          ) : (
            <>
              <JobList jobs={jobsData?.jobs || []} />

              {jobsData && jobsData.totalPages > 1 && (
                <Pagination
                  currentPage={jobsData.currentPage}
                  totalPages={jobsData.totalPages}
                  onPageChange={handlePageChange}
                  hasNext={jobsData.hasNext}
                  hasPrevious={jobsData.hasPrevious}
                />
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default JobSearch;