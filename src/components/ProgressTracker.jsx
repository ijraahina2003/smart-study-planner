import React from 'react';
import useStore from '../store/useStore';
import { Target, CheckCircle, Clock } from 'lucide-react';

const ProgressTracker = () => {
    const { schedule } = useStore();

    if (schedule.length === 0) return null;

    const totalTasks = schedule.length;
    const completedTasks = schedule.filter(t => t.completed).length;
    const progress = Math.round((completedTasks / totalTasks) * 100);

    const totalHours = schedule.reduce((acc, t) => acc + t.hours, 0);
    const completedHours = schedule.filter(t => t.completed).reduce((acc, t) => acc + t.hours, 0);

    return (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3>Overall Progress</h3>
                <span style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '1.25rem' }}>{progress}%</span>
            </div>

            <div style={{ width: '100%', height: '8px', backgroundColor: '#0f172a', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: `${progress}%`, height: '100%', backgroundColor: 'var(--primary)', transition: 'width 0.3s' }}></div>
            </div>

            <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ padding: '0.5rem', backgroundColor: 'rgba(99, 102, 241, 0.1)', borderRadius: '0.5rem' }}>
                        <Target size={20} color="var(--primary)" />
                    </div>
                    <div>
                        <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Tasks Done</div>
                        <div style={{ fontWeight: 600 }}>{completedTasks} / {totalTasks}</div>
                    </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ padding: '0.5rem', backgroundColor: 'rgba(16, 185, 129, 0.1)', borderRadius: '0.5rem' }}>
                        <Clock size={20} color="var(--accent)" />
                    </div>
                    <div>
                        <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Study Hours</div>
                        <div style={{ fontWeight: 600 }}>{completedHours} / {totalHours}h</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProgressTracker;
