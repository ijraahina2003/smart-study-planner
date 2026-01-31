import React, { useState } from 'react';
import { PlusCircle, Calendar } from 'lucide-react';
import useStore from '../store/useStore';

const AddSubject = () => {
    const addSubject = useStore((state) => state.addSubject);
    const [name, setName] = useState('');
    const [deadline, setDeadline] = useState('');
    const [priority, setPriority] = useState('Medium');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name || !deadline) return;

        addSubject({ name, deadline, priority });
        setName('');
        setDeadline('');
        setPriority('Medium');
    };

    return (
        <section className="card">
            <h3>Add New Subject</h3>
            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <label>Subject Name</label>
                    <input
                        type="text"
                        placeholder="e.g. Mathematics"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>
                <div className="grid">
                    <div className="input-group">
                        <label>Exam / Deadline Date</label>
                        <input
                            type="date"
                            value={deadline}
                            onChange={(e) => setDeadline(e.target.value)}
                            required
                        />
                    </div>
                    <div className="input-group">
                        <label>Priority Level</label>
                        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                            <option>High</option>
                            <option>Medium</option>
                            <option>Low</option>
                        </select>
                    </div>
                </div>
                <button type="submit" className="btn">
                    <PlusCircle size={20} /> Add Subject
                </button>
            </form>
        </section>
    );
};

export default AddSubject;
