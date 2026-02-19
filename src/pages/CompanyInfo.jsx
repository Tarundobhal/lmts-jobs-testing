import React, { useState } from 'react';
import { companies } from '../data/mockData';
import { Building2, Info, GraduationCap, ClipboardList, BookOpen } from 'lucide-react';

const CompanyInfo = () => {
    const [selectedCompany, setSelectedCompany] = useState(companies[0]);

    return (
        <div className="company-container">
            <div className="company-sidebar glass-card">
                <h3>Top Companies</h3>
                <div className="company-list">
                    {companies.map(company => (
                        <button
                            key={company.id}
                            className={`company-item ${selectedCompany.id === company.id ? 'active' : ''}`}
                            onClick={() => setSelectedCompany(company)}
                        >
                            <Building2 size={18} />
                            <span>{company.name}</span>
                        </button>
                    ))}
                </div>
            </div>

            <div className="company-detail-view">
                <div className="detail-header glass-card">
                    <h1>{selectedCompany.name} Recruitment Process</h1>
                    <p>Detailed insights into the hiring workflow and requirements.</p>
                </div>

                <div className="detail-grid">
                    <div className="detail-card glass-card">
                        <div className="card-title">
                            <ClipboardList size={22} color="var(--primary)" />
                            <h3>Exam Pattern</h3>
                        </div>
                        <p>{selectedCompany.examPattern}</p>
                    </div>

                    <div className="detail-card glass-card">
                        <div className="card-title">
                            <BookOpen size={22} color="var(--primary)" />
                            <h3>Syllabus</h3>
                        </div>
                        <p>{selectedCompany.syllabus}</p>
                    </div>

                    <div className="detail-card glass-card">
                        <div className="card-title">
                            <GraduationCap size={22} color="var(--primary)" />
                            <h3>Eligibility</h3>
                        </div>
                        <p>{selectedCompany.eligibility}</p>
                    </div>

                    <div className="detail-card glass-card">
                        <div className="card-title">
                            <Info size={22} color="var(--primary)" />
                            <h3>Preparation Strategy</h3>
                        </div>
                        <p>Focus on foundational concepts. Practice mock tests and previous year papers. Brush up on core subjects like OS, DBMS, and CN.</p>
                    </div>
                </div>
            </div>

            <style>{`
        .company-container {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 2rem;
          padding: 2rem;
          height: calc(100vh - 70px);
        }
        .company-sidebar {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .company-list {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .company-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1rem;
          border-radius: 8px;
          color: var(--text-muted);
          transition: all 0.2s;
          width: 100%;
          text-align: left;
        }
        .company-item:hover {
          background: rgba(255,255,255,0.05);
          color: var(--text-main);
        }
        .company-item.active {
          background: var(--primary);
          color: white;
        }
        .company-detail-view {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          overflow-y: auto;
        }
        .detail-header {
          padding: 2rem;
        }
        .detail-header h1 {
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }
        .detail-header p {
          color: var(--text-muted);
        }
        .detail-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
          gap: 1.5rem;
        }
        .detail-card {
          padding: 1.5rem;
        }
        .card-title {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1rem;
          font-size: 1.1rem;
        }
        .detail-card p {
          color: var(--text-muted);
          line-height: 1.6;
        }
      `}</style>
        </div>
    );
};

export default CompanyInfo;
