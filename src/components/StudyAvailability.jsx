import React from 'react';
import useStore from '../store/useStore';
import { Clock } from 'lucide-react';

const StudyAvailability = () => {
    const { studyHours, updateStudyHours } = useStore();

    const days = [
        'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'
    ];

    const handleChange = (day, value) => {
        updateStudyHours({ ...studyHours, [day]: parseInt(value) || 0 });
    };

    return (
        <section className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <Clock className="text-primary" size={24} />
                <h3>Daily Study Availability</h3>
            </div>
            <p style={{ color: '#94a3b8', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
                How many hours can you study each day?
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                {days.map((day) => (
                    <div key={day} style={{ flex: '1 1 100px' }}>
                        <label style={{ textTransform: 'capitalize' }}>{day}</label>
                        <input
                            type="number"
                            min="0"
                            max="24"
                            value={studyHours[day]}
                            onChange={(e) => handleChange(day, e.target.value)}
                            style={{ textAlign: 'center' }}
                        />
                    </div>
                ))}
            </div>
        </section>
    );
};

export default StudyAvailability;
