import React, { useState } from 'react';
import { dsaSheets } from '../data/mockData';
import { BookOpen, ChevronDown, ExternalLink, Code, Brain, Users, Terminal } from 'lucide-react';

const Prep = () => {
    const [activeTab, setActiveTab] = useState('dsa');
    const [expandedTopic, setExpandedTopic] = useState(null);

    const tabs = [
        { id: 'dsa', icon: <Code size={20} />, label: 'DSA Sheets' },
        { id: 'aptitude', icon: <Brain size={20} />, label: 'Aptitude' },
        { id: 'technical', icon: <Terminal size={20} />, label: 'Technical' },
        { id: 'hr', icon: <Users size={20} />, label: 'HR Interview' }
    ];

    const renderDSASheets = () => (
        <div className="prep-content">
            <div className="section-info">
                <h2>DSA Topic-wise Sheets</h2>
                <p>Master data structures and algorithms with curated problem lists.</p>
            </div>
            <div className="topic-list">
                {dsaSheets.map((sheet, index) => (
                    <div key={index} className={`topic-item glass-card ${expandedTopic === index ? 'expanded' : ''}`}>
                        <div
                            className="topic-header"
                            onClick={() => setExpandedTopic(expandedTopic === index ? null : index)}
                        >
                            <div className="topic-title">
                                <span className="topic-bullet"></span>
                                <h3>{sheet.topic}</h3>
                            </div>
                            <ChevronDown size={20} />
                        </div>

                        <div className="problem-list">
                            {sheet.problems.map((prob, pIndex) => (
                                <div key={pIndex} className="problem-card">
                                    <div className="prob-info">
                                        <span className={`difficulty ${prob.difficulty.toLowerCase()}`}>{prob.difficulty}</span>
                                        <h4>{prob.name}</h4>
                                    </div>
                                    <a href={prob.link} target="_blank" rel="noopener noreferrer" className="solve-link">
                                        Solve <ExternalLink size={14} />
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );

    const renderOtherNotes = (type) => (
        <div className="prep-content">
            <div className="section-info">
                <h2>{type.charAt(0).toUpperCase() + type.slice(1)} Preparation</h2>
                <p>Essential notes and practice questions for {type} rounds.</p>
            </div>
            <div className="notes-grid">
                <div className="note-card glass-card">
                    <h3>Key Concepts</h3>
                    <ul>
                        <li>Important topic 1 with brief explanation.</li>
                        <li>Practice set of common questions.</li>
                        <li>Tips for acing the round.</li>
                    </ul>
                </div>
                <div className="note-card glass-card">
                    <h3>Common Questions</h3>
                    <div className="question-item">
                        <strong>Q1: Example question title?</strong>
                        <p>Sample answer outline or key points to cover.</p>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <div className="prep-container">
            <div className="prep-tabs">
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                        onClick={() => setActiveTab(tab.id)}
                    >
                        {tab.icon}
                        <span>{tab.label}</span>
                    </button>
                ))}
            </div>

            <div className="tab-render-area">
                {activeTab === 'dsa' ? renderDSASheets() : renderOtherNotes(activeTab)}
            </div>

            <style>{`
        .prep-container {
          padding: 2rem;
          max-width: 1000px;
          margin: 0 auto;
        }
        .prep-tabs {
          display: flex;
          gap: 1rem;
          margin-bottom: 3rem;
          background: var(--glass-bg);
          padding: 0.5rem;
          border-radius: 12px;
          border: 1px solid var(--glass-border);
        }
        .tab-btn {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          padding: 1rem;
          border-radius: 10px;
          color: var(--text-muted);
          transition: all 0.3s;
        }
        .tab-btn:hover {
          background: rgba(255,255,255,0.05);
          color: var(--text-main);
        }
        .tab-btn.active {
          background: var(--primary);
          color: white;
        }
        .section-info {
          margin-bottom: 2rem;
        }
        .section-info h2 {
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }
        .section-info p {
          color: var(--text-muted);
        }
        .topic-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .topic-item {
          overflow: hidden;
          transition: max-height 0.3s ease;
        }
        .topic-header {
          padding: 1.25rem 1.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
        }
        .topic-title {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .topic-bullet {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--primary);
        }
        .problem-list {
          padding: 0 1.5rem 1.5rem 1.5rem;
          display: none;
          flex-direction: column;
          gap: 0.75rem;
        }
        .topic-item.expanded .problem-list {
          display: flex;
        }
        .topic-item.expanded .topic-header svg {
          transform: rotate(180deg);
        }
        .problem-card {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.75rem 1rem;
          background: rgba(255,255,255,0.03);
          border-radius: 8px;
          border: 1px solid var(--glass-border);
        }
        .prob-info {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .difficulty {
          font-size: 0.7rem;
          text-transform: uppercase;
          font-weight: bold;
          padding: 0.2rem 0.5rem;
          border-radius: 4px;
        }
        .difficulty.easy { color: #22c55e; background: rgba(34, 197, 94, 0.1); }
        .difficulty.medium { color: #f59e0b; background: rgba(245, 158, 11, 0.1); }
        .difficulty.hard { color: #ef4444; background: rgba(239, 68, 68, 0.1); }
        
        .solve-link {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          color: var(--primary);
          font-size: 0.9rem;
          font-weight: 500;
        }
        .notes-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }
        .note-card {
          padding: 1.5rem;
        }
        .note-card h3 {
          margin-bottom: 1rem;
          color: var(--primary);
        }
        .note-card ul {
          list-style: disc;
          padding-left: 1.25rem;
          color: var(--text-muted);
        }
        .note-card li {
          margin-bottom: 0.5rem;
        }
        .question-item {
          background: rgba(255,255,255,0.03);
          padding: 1rem;
          border-radius: 8px;
        }
      `}</style>
        </div>
    );
};

export default Prep;
