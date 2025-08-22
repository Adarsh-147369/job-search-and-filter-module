import React from 'react';
import JobCard from './JobCard';

const JobList = ({ jobs }) => {
  if (!jobs || jobs.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-content">
          <h3>No jobs found</h3>
          <p>Try adjusting your search filters to find more opportunities.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="job-list">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
};

export default JobList;