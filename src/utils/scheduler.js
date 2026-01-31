import { differenceInDays, addDays, format, isBefore, startOfDay } from 'date-fns';

export const generateSchedule = (subjects, studyHours) => {
    if (subjects.length === 0) return [];

    const schedule = [];
    const today = startOfDay(new Date());

    // Sort subjects by priority (High > Medium > Low) and deadline
    const sortedSubjects = [...subjects].sort((a, b) => {
        const priorityMap = { High: 0, Medium: 1, Low: 2 };
        if (priorityMap[a.priority] !== priorityMap[b.priority]) {
            return priorityMap[a.priority] - priorityMap[b.priority];
        }
        return new Date(a.deadline) - new Date(b.deadline);
    });

    // Simple logic: allocate 1-2 hours per subject per day until deadline or exhausted hours
    // This is a "naive" scheduler for the initial version

    let currentDate = today;
    const maxDays = 30; // Plan for next 30 days

    for (let i = 0; i < maxDays; i++) {
        const dayName = format(currentDate, 'eeee').toLowerCase();
        let availableHours = studyHours[dayName] || 0;

        if (availableHours > 0) {
            // Find subjects that haven't reached their deadline yet
            const activeSubjects = sortedSubjects.filter(s =>
                !isBefore(new Date(s.deadline), currentDate)
            );

            if (activeSubjects.length > 0) {
                // Distribute hours among active subjects
                const hoursPerSubject = Math.max(1, Math.floor(availableHours / activeSubjects.length));

                activeSubjects.forEach(subject => {
                    if (availableHours > 0) {
                        const studyTime = Math.min(availableHours, hoursPerSubject);
                        schedule.push({
                            id: crypto.randomUUID(),
                            subjectId: subject.id,
                            subjectName: subject.name,
                            date: format(currentDate, 'yyyy-MM-dd'),
                            hours: studyTime,
                            completed: false,
                            priority: subject.priority
                        });
                        availableHours -= studyTime;
                    }
                });
            }
        }
        currentDate = addDays(currentDate, 1);
    }

    return schedule;
};
