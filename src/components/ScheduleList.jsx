import React from 'react';
import useStore from '../store/useStore';
import { CheckCircle2, Circle, Calendar as CalendarIcon } from 'lucide-react';
import { format, isToday, isFuture, parseISO } from 'date-fns';

const ScheduleList = () => {
    const { schedule, toggleTask } = useStore();

    if (schedule.length === 0) {
        return (
            <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                <CalendarIcon size={48} style={{ color: '#475569', marginBottom: '1rem' }} />
                <p style={{ color: '#94a3b8' }}>No schedule generated yet. Add subjects and click "Generate Schedule".</p>
            </div>
        );
    }

    // Group by date
    const groupedTasks = schedule.reduce((acc, task) => {
        if (!acc[task.date]) acc[task.date] = [];
        acc[task.date].push(task);
        return acc;
    }, {});

    const sortedDates = Object.keys(groupedTasks).sort();

    return (
        <div style={{ marginTop: '2rem' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Your Study Plan</h2>
            {sortedDates.map((date) => {
                const dateObj = parseISO(date);
                const isDayToday = isToday(dateObj);

                return (
                    <div key={date} className="card" style={{
                        border: isDayToday ? '1px solid var(--primary)' : '1px solid transparent',
                        opacity: isFuture(dateObj) || isDayToday ? 1 : 0.6
                    }}>
                        <h4 style={{ color: isDayToday ? 'var(--primary)' : 'var(--text-main)', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between' }}>
                            {format(dateObj, 'EEEE, MMM do')}
                            {isDayToday && <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Today</span>}
                        </h4>

                        {groupedTasks[date].map((task) => (
                            <div
                                key={task.id}
                                className="task-item"
                                onClick={() => toggleTask(task.id)}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '1rem',
                                    padding: '0.75rem',
                                    borderRadius: '0.5rem',
                                    cursor: 'pointer',
                                    backgroundColor: task.completed ? 'rgba(16, 185, 129, 0.1)' : 'transparent',
                                    transition: 'background-color 0.2s',
                                    marginBottom: '0.5rem'
                                }}
                            >
                                {task.completed ? (
                                    <CheckCircle2 color="#10b981" size={20} />
                                ) : (
                                    <Circle color="#94a3b8" size={20} />
                                )}
                                <div style={{ flex: 1 }}>
                                    <span style={{
                                        textDecoration: task.completed ? 'line-through' : 'none',
                                        color: task.completed ? '#94a3b8' : 'var(--text-main)',
                                        fontWeight: 500
                                    }}>
                                        {task.subjectName}
                                    </span>
                                </div>
                                <div style={{ fontSize: '0.85rem', color: '#6366f1', fontWeight: 600 }}>
                                    {task.hours}h
                                </div>
                            </div>
                        ))}
                    </div>
                );
            })}
        </div>
    );
};

export default ScheduleList;
