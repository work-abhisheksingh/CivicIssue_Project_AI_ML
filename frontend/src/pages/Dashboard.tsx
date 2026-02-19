import React, { useState, useEffect } from 'react';
import { issueService } from '../services/api';
import './Dashboard.css';

interface Stats {
  total_issues: number;
  by_status: Record<string, number>;
  by_category: Record<string, number>;
  by_priority: Record<string, number>;
}

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setLoading(true);
      const data = await issueService.getStats();
      setStats(data);
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  if (!stats) {
    return <div className="error">Failed to load statistics</div>;
  }

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>Total Issues</h3>
            <p className="stat-value">{stats.total_issues}</p>
          </div>
        </div>
      </div>

      <div className="charts-section">
        <div className="chart-card">
          <h2>Issues by Status</h2>
          <div className="chart">
            {Object.entries(stats.by_status).map(([status, count]) => (
              <div key={status} className="chart-item">
                <div className="chart-label">{status}</div>
                <div className="chart-bar-container">
                  <div
                    className="chart-bar"
                    style={{
                      width: `${(count / stats.total_issues) * 100}%`,
                      backgroundColor: getStatusColor(status),
                    }}
                  >
                    {count}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-card">
          <h2>Issues by Category</h2>
          <div className="chart">
            {Object.entries(stats.by_category).map(([category, count]) => (
              <div key={category} className="chart-item">
                <div className="chart-label">{category}</div>
                <div className="chart-bar-container">
                  <div
                    className="chart-bar"
                    style={{
                      width: `${(count / stats.total_issues) * 100}%`,
                    }}
                  >
                    {count}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-card">
          <h2>Issues by Priority</h2>
          <div className="chart">
            {Object.entries(stats.by_priority).map(([priority, count]) => (
              <div key={priority} className="chart-item">
                <div className="chart-label">{priority}</div>
                <div className="chart-bar-container">
                  <div
                    className="chart-bar"
                    style={{
                      width: `${(count / stats.total_issues) * 100}%`,
                      backgroundColor: getPriorityColor(priority),
                    }}
                  >
                    {count}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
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

const getPriorityColor = (priority: string) => {
  switch (priority.toLowerCase()) {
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

export default Dashboard;
