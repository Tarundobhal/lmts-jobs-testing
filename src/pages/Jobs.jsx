import React, { useState } from 'react';
import { jobs } from '../data/mockData';
import { Search, MapPin, Briefcase, Filter } from 'lucide-react';

const Jobs = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('All');

    const filteredJobs = jobs.filter(job => {
        const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.company.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filterType === 'All' || job.type === filterType;
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="jobs-container">
            <div className="jobs-header">
                <h1>Find Your Dream Job</h1>
                <p>Browse through hundreds of opportunities curated for you.</p>
            </div>

            <div className="search-bar-container glass-card">
                <div className="search-input-group">
                    <Search size={20} className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search by role or company..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="filter-group">
                    <Filter size={20} />
                    <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
                        <option value="All">All Types</option>
                        <option value="Full-time">Full-time</option>
                        <option value="Internship">Internship</option>
                        <option value="Contract">Contract</option>
                    </select>
                </div>
            </div>

            <div className="jobs-grid">
                {filteredJobs.map(job => (
                    <div key={job.id} className="job-card glass-card">
                        <div className="job-card-header">
                            <h3>{job.title}</h3>
                            <span className="job-type-badge">{job.type}</span>
                        </div>
                        <p className="job-company">{job.company}</p>

                        <div className="job-meta">
                            <span><MapPin size={16} /> {job.location}</span>
                            <span><Briefcase size={16} /> {job.salary}</span>
                        </div>

                        <p className="job-desc">{job.description}</p>

                        <div className="job-card-footer">
                            <span className="job-posted">{job.postedAt}</span>
                            <button className="apply-btn">Apply Now</button>
                        </div>
                    </div>
                ))}
            </div>

            <style>{`
        .jobs-container {
          padding: 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }
        .jobs-header {
          margin-bottom: 2rem;
        }
        .jobs-header h1 {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
          background: linear-gradient(90deg, #fff, var(--text-muted));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .search-bar-container {
          display: flex;
          gap: 1rem;
          padding: 1rem 1.5rem;
          margin-bottom: 2rem;
          align-items: center;
        }
        .search-input-group {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .search-input-group input {
          background: transparent;
          border: none;
          color: white;
          width: 100%;
          outline: none;
          font-size: 1rem;
        }
        .filter-group {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding-left: 1rem;
          border-left: 1px solid var(--glass-border);
        }
        .filter-group select {
          background: transparent;
          color: white;
          border: none;
          outline: none;
          cursor: pointer;
        }
        .filter-group select option {
          background: var(--bg-card);
        }
        .jobs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 1.5rem;
        }
        .job-card {
          padding: 1.5rem;
          transition: transform 0.2s, background 0.2s;
        }
        .job-card:hover {
          transform: translateY(-5px);
          background: rgba(255, 255, 255, 0.05);
        }
        .job-card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 0.5rem;
        }
        .job-type-badge {
          font-size: 0.75rem;
          background: var(--primary);
          padding: 0.25rem 0.75rem;
          border-radius: 20px;
        }
        .job-company {
          color: var(--primary);
          font-weight: 500;
          margin-bottom: 1rem;
        }
        .job-meta {
          display: flex;
          gap: 1rem;
          color: var(--text-muted);
          font-size: 0.85rem;
          margin-bottom: 1rem;
        }
        .job-meta span {
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }
        .job-desc {
          font-size: 0.95rem;
          color: var(--text-muted);
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }
        .job-card-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid var(--glass-border);
          padding-top: 1rem;
        }
        .job-posted {
          font-size: 0.85rem;
          color: var(--text-muted);
        }
        .apply-btn {
          background: var(--primary);
          color: white;
          padding: 0.5rem 1.25rem;
          border-radius: 8px;
          font-weight: 500;
          transition: background 0.2s;
        }
        .apply-btn:hover {
          background: var(--primary-hover);
        }
      `}</style>
        </div>
    );
};

export default Jobs;
