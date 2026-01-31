import { create } from 'zustand'

const useStore = create((set) => ({
    subjects: [],
    studyHours: {
        monday: 2,
        tuesday: 2,
        wednesday: 2,
        thursday: 2,
        friday: 2,
        saturday: 4,
        sunday: 4,
    },
    schedule: [],

    addSubject: (subject) => set((state) => ({
        subjects: [...state.subjects, { ...subject, id: crypto.randomUUID(), completed: false }]
    })),

    removeSubject: (id) => set((state) => ({
        subjects: state.subjects.filter((s) => s.id !== id)
    })),

    updateStudyHours: (hours) => set({ studyHours: hours }),

    setSchedule: (schedule) => set({ schedule }),

    toggleTask: (id) => set((state) => ({
        schedule: state.schedule.map((task) =>
            task.id === id ? { ...task, completed: !task.completed } : task
        )
    })),
}))

export default useStore
