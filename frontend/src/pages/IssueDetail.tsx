import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { issueService, Issue, IssueUpdate } from '../services/api';
import './IssueDetail.css';

const IssueDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [issue, setIssue] = useState<Issue | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [updateData, setUpdateData] = useState<IssueUpdate>({});

  useEffect(() => {
    if (id) {
      loadIssue();
    }
  }, [id]);

  const loadIssue = async () => {
    try {
      setLoading(true);
      const data = await issueService.getById(Number(id));
      setIssue(data);
      setUpdateData({
        status: data.status,
        priority: data.priority,
        category: data.category,
      });
    } catch (error) {
      console.error('Error loading issue:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    if (!issue) return;

    try {
      const updated = await issueService.update(issue.id, updateData);
      setIssue(updated);
      setEditing(false);
    } catch (error) {
      console.error('Error updating issue:', error);
      alert('Failed to update issue');
    }
  };

  const handleDelete = async () => {
    if (!issue) return;
    if (!window.confirm('Are you sure you want to delete this issue?')) return;

    try {
      await issueService.delete(issue.id);
      navigate('/issues');
    } catch (error) {
      console.error('Error deleting issue:', error);
      alert('Failed to delete issue');
    }
  };

  if (loading) {
    return <div className="loading">Loading issue...</div>;
  }

  if (!issue) {
    return <div className="error">Issue not found</div>;
  }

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

  return (
    <div className="issue-detail">
      <div className="issue-detail-header">
        <button onClick={() => navigate('/issues')} className="back-button">
          ← Back to Issues
        </button>
        <div className="header-actions">
          <button
            onClick={() => setEditing(!editing)}
            className="btn btn-secondary"
          >
            {editing ? 'Cancel' : 'Edit'}
          </button>
          {editing && (
            <button onClick={handleUpdate} className="btn btn-primary">
              Save Changes
            </button>
          )}
          <button onClick={handleDelete} className="btn btn-danger">
            Delete
          </button>
        </div>
      </div>

      <div className="issue-detail-content">
        <div className="issue-main">
          <h1>{issue.title}</h1>
          <div className="issue-badges">
            {issue.priority && (
              <span
                className="badge priority-badge"
                style={{ backgroundColor: getPriorityColor(issue.priority) }}
              >
                {issue.priority}
              </span>
            )}
            <span className="badge status-badge">{issue.status}</span>
            {issue.category && (
              <span className="badge category-badge">{issue.category}</span>
            )}
          </div>

          {issue.image_url && (
            <div className="issue-detail-image">
              <img
                src={`http://localhost:8000${issue.image_url}`}
                alt={issue.title}
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>
          )}

          <div className="issue-description">
            <h2>Description</h2>
            <p>{issue.description}</p>
          </div>

          {issue.location && (
            <div className="issue-info">
              <h3>📍 Location</h3>
              <p>{issue.location}</p>
            </div>
          )}

          {editing && (
            <div className="edit-section">
              <h2>Edit Issue</h2>
              <div className="form-group">
                <label>Status:</label>
                <select
                  value={updateData.status || issue.status}
                  onChange={(e) =>
                    setUpdateData({ ...updateData, status: e.target.value })
                  }
                >
                  <option value="open">Open</option>
                  <option value="in_progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
              <div className="form-group">
                <label>Priority:</label>
                <select
                  value={updateData.priority || issue.priority || ''}
                  onChange={(e) =>
                    setUpdateData({ ...updateData, priority: e.target.value })
                  }
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
            </div>
          )}
        </div>

        <div className="issue-sidebar">
          <div className="info-card">
            <h3>AI Predictions</h3>
            {issue.predicted_category && (
              <div className="info-item">
                <span className="info-label">Predicted Category:</span>
                <span className="info-value">{issue.predicted_category}</span>
              </div>
            )}
            {issue.predicted_priority && (
              <div className="info-item">
                <span className="info-label">Predicted Priority:</span>
                <span className="info-value">{issue.predicted_priority}</span>
              </div>
            )}
            {issue.confidence_score !== undefined && (
              <div className="info-item">
                <span className="info-label">Confidence:</span>
                <span className="info-value">
                  {(issue.confidence_score * 100).toFixed(1)}%
                </span>
              </div>
            )}
          </div>

          {issue.sentiment_label && (
            <div className="info-card">
              <h3>Sentiment Analysis</h3>
              <div className="info-item">
                <span className="info-label">Sentiment:</span>
                <span className="info-value">{issue.sentiment_label}</span>
              </div>
              {issue.sentiment_score !== undefined && (
                <div className="info-item">
                  <span className="info-label">Score:</span>
                  <span className="info-value">
                    {issue.sentiment_score.toFixed(3)}
                  </span>
                </div>
              )}
            </div>
          )}

          {issue.is_duplicate && (
            <div className="info-card warning">
              <h3>⚠️ Duplicate Detection</h3>
              <p>This issue may be a duplicate of issue #{issue.duplicate_of}</p>
            </div>
          )}

          <div className="info-card">
            <h3>Metadata</h3>
            <div className="info-item">
              <span className="info-label">Created:</span>
              <span className="info-value">
                {new Date(issue.created_at).toLocaleString()}
              </span>
            </div>
            {issue.updated_at && (
              <div className="info-item">
                <span className="info-label">Updated:</span>
                <span className="info-value">
                  {new Date(issue.updated_at).toLocaleString()}
                </span>
              </div>
            )}
            {issue.resolved_at && (
              <div className="info-item">
                <span className="info-label">Resolved:</span>
                <span className="info-value">
                  {new Date(issue.resolved_at).toLocaleString()}
                </span>
              </div>
            )}
          </div>

          {issue.reporter_name && (
            <div className="info-card">
              <h3>Reporter</h3>
              <div className="info-item">
                <span className="info-label">Name:</span>
                <span className="info-value">{issue.reporter_name}</span>
              </div>
              {issue.reporter_email && (
                <div className="info-item">
                  <span className="info-label">Email:</span>
                  <span className="info-value">{issue.reporter_email}</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default IssueDetail;
