import React from 'react';
import useStore from '../store/useStore';
import AddSubject from '../components/AddSubject';
import StudyAvailability from '../components/StudyAvailability';
import ScheduleList from '../components/ScheduleList';
import ProgressTracker from '../components/ProgressTracker';
import { Trash2, Sparkles, RefreshCw } from 'lucide-react';
import { generateSchedule } from '../utils/scheduler';

const Dashboard = () => {
    const { subjects, removeSubject, studyHours, setSchedule, schedule } = useStore();

    const handleGenerate = () => {
        const newSchedule = generateSchedule(subjects, studyHours);
        setSchedule(newSchedule);
    };

    return (
        <div className="container">
            <header style={{ marginBottom: '2rem', textAlign: 'center' }}>
                <h1 style={{ fontSize: '2.5rem', background: 'linear-gradient(to right, #818cf8, #c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '0.5rem' }}>
                    Smart Study Planner
                </h1>
                <p style={{ color: '#94a3b8' }}>Your personal AI-powered academic assistant</p>
            </header>

            <div className="grid">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <ProgressTracker />
                    <AddSubject />
                    <StudyAvailability />

                    <div className="card" style={{ textAlign: 'center' }}>
                        <button
                            className="btn"
                            onClick={handleGenerate}
                            style={{ width: '100%', justifyContent: 'center', padding: '1rem' }}
                            disabled={subjects.length === 0}
                        >
                            {schedule.length > 0 ? <RefreshCw size={20} /> : <Sparkles size={20} />}
                            {schedule.length > 0 ? 'Regenerate Study Plan' : 'Generate Study Plan'}
                        </button>
                        {subjects.length === 0 && (
                            <p style={{ fontSize: '0.75rem', color: '#ef4444', marginTop: '0.5rem' }}>
                                Add at least one subject to generate a plan.
                            </p>
                        )}
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="card">
                        <h3>My Subjects</h3>
                        {subjects.length === 0 ? (
                            <p style={{ color: '#64748b' }}>No subjects added yet.</p>
                        ) : (
                            <ul style={{ listStyle: 'none' }}>
                                {subjects.map((s) => (
                                    <li key={s.id} style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        padding: '0.75rem',
                                        backgroundColor: '#0f172a',
                                        borderRadius: '0.5rem',
                                        marginBottom: '0.5rem',
                                        borderLeft: `4px solid ${s.priority === 'High' ? '#ef4444' : s.priority === 'Medium' ? '#f59e0b' : '#10b981'}`
                                    }}>
                                        <div>
                                            <strong style={{ display: 'block', fontSize: '0.95rem' }}>{s.name}</strong>
                                            <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Deadline: {s.deadline}</span>
                                        </div>
                                        <button
                                            onClick={() => removeSubject(s.id)}
                                            style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    <ScheduleList />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
