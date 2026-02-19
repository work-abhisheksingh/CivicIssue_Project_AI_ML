import React from 'react';
import { Link } from 'react-router-dom';
import { Issue } from '../services/api';
import './IssueCard.css';

interface IssueCardProps {
  issue: Issue;
}

const IssueCard: React.FC<IssueCardProps> = ({ issue }) => {
  const getPriorityColor = (priority?: string) => {
    switch (priority?.toLowerCase()) {
      case 'critical':
        return '#dc3545';
      case 'high':
        return '#fd7e14';
      case 'medium':
        return '#ffc107';
      case 'low':
        return '#28a745';
      default:
        return '#6c757d';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'resolved':
        return '#28a745';
      case 'in_progress':
        return '#007bff';
      case 'closed':
        return '#6c757d';
      default:
        return '#ffc107';
    }
  };

  return (
    <Link to={`/issues/${issue.id}`} className="issue-card">
      {issue.image_url && (
        <div className="issue-card-image">
          <img
            src={`http://localhost:8000${issue.image_url}`}
            alt={issue.title}
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        </div>
      )}
      <div className="issue-card-header">
        <h3 className="issue-card-title">{issue.title}</h3>
        <div className="issue-card-badges">
          {issue.priority && (
            <span
              className="badge priority-badge"
              style={{ backgroundColor: getPriorityColor(issue.priority) }}
            >
              {issue.priority}
            </span>
          )}
          <span
            className="badge status-badge"
            style={{ backgroundColor: getStatusColor(issue.status) }}
          >
            {issue.status}
          </span>
        </div>
      </div>
      <p className="issue-card-description">
        {issue.description.length > 150
          ? `${issue.description.substring(0, 150)}...`
          : issue.description}
      </p>
      <div className="issue-card-footer">
        <div className="issue-card-meta">
          {issue.category && (
            <span className="meta-item">📁 {issue.category}</span>
          )}
          {issue.location && (
            <span className="meta-item">📍 {issue.location}</span>
          )}
          {issue.sentiment_label && (
            <span className="meta-item">
              {issue.sentiment_label === 'positive' && '😊'}
              {issue.sentiment_label === 'negative' && '😞'}
              {issue.sentiment_label === 'neutral' && '😐'}
              {issue.sentiment_label}
            </span>
          )}
        </div>
        <div className="issue-card-date">
          {new Date(issue.created_at).toLocaleDateString()}
        </div>
      </div>
      {issue.is_duplicate && (
        <div className="duplicate-warning">
          ⚠️ Possible duplicate issue
        </div>
      )}
    </Link>
  );
};

export default IssueCard;
