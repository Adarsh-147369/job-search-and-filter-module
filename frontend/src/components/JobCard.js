import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, DollarSign, Users, Calendar } from 'lucide-react';
import { format } from 'date-fns';

const JobCard = ({ job }) => {
  const formatDate = (dateString) => {
    try {
      return format(new Date(dateString), 'MMM dd, yyyy');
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

  const truncateText = (text, maxLength = 120) => {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + '...';
  };

  return (
    <div className="job-card">
      <div className="job-card-header">
        <div className="job-title-section">
          <Link to={`/jobs/${job.id}`} className="job-title">
            {job.title}
          </Link>
          <div className="job-meta">
            <span className="job-department">
              <Users size={14} />
              {job.department}
            </span>
            <span 
              className="job-experience-level"
              style={{ color: getExperienceLevelColor(job.experienceLevel) }}
            >
              {job.experienceLevel}
            </span>
          </div>
        </div>

        <div className="job-actions">
          <span className="applications-count">
            {job.applicationsCount} applications
          </span>
        </div>
      </div>

      <div className="job-card-body">
        <div className="job-details">
          <div className="job-detail-item">
            <MapPin size={16} />
            <span>{job.location}</span>
          </div>
          <div className="job-detail-item">
            <Clock size={16} />
            <span>{job.jobType}</span>
          </div>
          {job.salaryRange && (
            <div className="job-detail-item">
              <DollarSign size={16} />
              <span>{job.salaryRange}</span>
            </div>
          )}
          <div className="job-detail-item">
            <Calendar size={16} />
            <span>Posted {formatDate(job.postedDate)}</span>
          </div>
        </div>

        <div className="job-description">
          <p>{truncateText(job.description)}</p>
        </div>

        {job.skills && job.skills.length > 0 && (
          <div className="job-skills">
            <div className="skills-label">Required Skills:</div>
            <div className="skills-list">
              {job.skills.slice(0, 4).map((skill, index) => (
                <span key={index} className="skill-tag">
                  {skill}
                </span>
              ))}
              {job.skills.length > 4 && (
                <span className="skill-tag more">
                  +{job.skills.length - 4} more
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="job-card-footer">
        <div className="deadline-info">
          <span className="deadline-text">
            Deadline: {formatDate(job.deadline)}
          </span>
        </div>

        <div className="job-card-actions">
          <Link to={`/jobs/${job.id}`} className="btn btn-primary">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default JobCard;