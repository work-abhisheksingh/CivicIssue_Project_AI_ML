import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home: React.FC = () => {
  return (
    <div className="home">
      <div className="hero-section">
        <h1 className="hero-title">नगर समस्या प्रबंधन</h1>
        <h2 className="hero-title-english">Civic Issue Management System</h2>
        <p className="hero-subtitle">
          AI/ML-powered platform for reporting and managing civic issues in India
          <br />
          भारत में नागरिक समस्याओं की रिपोर्टिंग और प्रबंधन के लिए AI/ML-संचालित प्लेटफॉर्म
        </p>
        <div className="hero-actions">
          <Link to="/issues/new" className="btn btn-primary">
            समस्या रिपोर्ट करें / Report Issue
          </Link>
          <Link to="/issues" className="btn btn-secondary">
            सभी समस्याएं देखें / View All Issues
          </Link>
        </div>
      </div>

      <div className="features-section">
        <h2 className="section-title">विशेषताएं / Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3>AI-संचालित वर्गीकरण</h3>
            <h4>AI-Powered Categorization</h4>
            <p>
              Machine learning models के साथ स्वचालित रूप से समस्याओं को वर्गीकृत करें
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>प्राथमिकता भविष्यवाणी</h3>
            <h4>Priority Prediction</h4>
            <p>
              समस्या की सामग्री और संदर्भ के आधार पर बुद्धिमान प्राथमिकता भविष्यवाणी
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💭</div>
            <h3>भावना विश्लेषण</h3>
            <h4>Sentiment Analysis</h4>
            <p>
              समस्या विवरण से नागरिकों की भावनाओं का विश्लेषण करें
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>डुप्लिकेट पहचान</h3>
            <h4>Duplicate Detection</h4>
            <p>
              स्वचालित रूप से डुप्लिकेट या समान समस्याओं का पता लगाएं और चिह्नित करें
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
