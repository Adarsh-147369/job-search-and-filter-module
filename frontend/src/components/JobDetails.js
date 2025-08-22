import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from 'react-query';
import { jobService } from '../services/api';
import LoadingSpinner from './LoadingSpinner';
import { ArrowLeft, MapPin, Clock, DollarSign, Users, Calendar, Briefcase } from 'lucide-react';
import { format } from 'date-fns';

const JobDetails = () => {
  const { id } = useParams();

  const { data: job, isLoading, error } = useQuery(
    ['job', id],
    () => jobService.getJobById(id),
    {
      enabled: !!id,
    }
  );

  const formatDate = (dateString) => {
    try {
      return format(new Date(dateString), 'MMMM dd, yyyy');
    } catch (error) {
      return dateString;
    }
  };

  const getExperienceLevelColor = (level) => {
    const colors = {
      'Entry Level': '#10b981',
      'Mid Level': '#f59e0b', 
      'Senior Level': '#ef4444',
      'Executive': '#8b5cf6'
    };
    return colors[level] || '#6b7280';
  };

  if (isLoading) return <LoadingSpinner />;

  if (error || !job) {
    return (
      <div className="job-details-error">
        <h2>Job Not Found</h2>
        <p>The job you're looking for doesn't exist or has been removed.</p>
        <Link to="/" className="btn btn-primary">
          <ArrowLeft size={16} />
          Back to Job Search
        </Link>
      </div>
    );
  }

  return (
    <div className="job-details">
      <div className="job-details-header">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} />
          Back to Search
        </Link>
      </div>

      <div className="job-details-content">
        <div className="job-header">
          <div className="job-title-section">
            <h1 className="job-title">{job.title}</h1>
            <div className="job-meta">
              <span className="job-department">
                <Users size={16} />
                {job.department}
              </span>
              <span 
                className="job-experience-level"
                style={{ color: getExperienceLevelColor(job.experienceLevel) }}
              >
                <Briefcase size={16} />
                {job.experienceLevel}
              </span>
            </div>
          </div>

          <div className="job-actions">
            <button className="btn btn-primary apply-btn">
              Apply Now
            </button>
          </div>
        </div>

        <div className="job-info-grid">
          <div className="job-info-item">
            <MapPin size={20} />
            <div>
              <label>Location</label>
              <span>{job.location}</span>
            </div>
          </div>

          <div className="job-info-item">
            <Clock size={20} />
            <div>
              <label>Job Type</label>
              <span>{job.jobType}</span>
            </div>
          </div>

          {job.salaryRange && (
            <div className="job-info-item">
              <DollarSign size={20} />
              <div>
                <label>Salary</label>
                <span>{job.salaryRange}</span>
              </div>
            </div>
          )}

          <div className="job-info-item">
            <Calendar size={20} />
            <div>
              <label>Posted Date</label>
              <span>{formatDate(job.postedDate)}</span>
            </div>
          </div>

          <div className="job-info-item">
            <Calendar size={20} />
            <div>
              <label>Application Deadline</label>
              <span>{formatDate(job.deadline)}</span>
            </div>
          </div>

          <div className="job-info-item">
            <Users size={20} />
            <div>
              <label>Applications</label>
              <span>{job.applicationsCount} received</span>
            </div>
          </div>
        </div>

        <div className="job-content">
          <section className="job-section">
            <h2>Job Description</h2>
            <div className="section-content">
              <p>{job.description}</p>
            </div>
          </section>

          {job.requirements && (
            <section className="job-section">
              <h2>Requirements</h2>
              <div className="section-content">
                <p>{job.requirements}</p>
              </div>
            </section>
          )}

          {job.benefits && (
            <section className="job-section">
              <h2>Benefits</h2>
              <div className="section-content">
                <p>{job.benefits}</p>
              </div>
            </section>
          )}

          {job.skills && job.skills.length > 0 && (
            <section className="job-section">
              <h2>Required Skills</h2>
              <div className="section-content">
                <div className="skills-grid">
                  {job.skills.map((skill, index) => (
                    <span key={index} className="skill-tag large">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </section>
          )}
        </div>

        <div className="job-details-footer">
          <div className="apply-section">
            <h3>Ready to Apply?</h3>
            <p>Join our team and take the next step in your career journey.</p>
            <button className="btn btn-primary btn-large apply-btn">
              Apply for this Position
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;