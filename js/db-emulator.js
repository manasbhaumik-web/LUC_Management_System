/**
 * LUC Enterprise - NoSQL Emulator (localStorage based)
 * Designed for Presentation/Demo Purposes
 */

const LUC_DB = (() => {
    const STORAGE_KEY = 'LUC_DEMO_DB';

    // List of names and courses to generate realistic data
    const firstNames = ['Ahmad', 'Sarah', 'Karthik', 'Nurul', 'Wei', 'John', 'Siti', 'Raj', 'Emily', 'Kevin', 'Aisha', 'Chua', 'David', 'Fatimah', 'Logan', 'Sofia', 'Arjun', 'Isabella', 'Muhammad', 'Chloe'];
    const lastNames = ['bin Ismail', 'Lim', 'Raja', 'Ain', 'Chen', 'Smith', 'Abdullah', 'Kumar', 'Tan', 'Wong', 'Hassan', 'Ooi', 'Watson', 'Zulkifli', 'Lee', 'Garcia', 'Patel', 'Miller', 'Ali', 'Tay'];
    const courses = [
        'Bachelor of Medicine',
        'Computer Science',
        'Business Administration',
        'Master of Data Science',
        'Civil Engineering',
        'Psychology',
        'Digital Marketing',
        'Accounting & Finance'
    ];

    const generateStudents = (count) => {
        const list = [
            { id: 'STU001', name: 'Ahmad bin Ismail', course: 'Bachelor of Medicine', status: 'Active', enrollmentDate: '2025-01-15' },
            { id: 'STU002', name: 'Sarah Lim', course: 'Computer Science', status: 'Active', enrollmentDate: '2025-02-10' },
            { id: 'STU003', name: 'Karthik Raja', course: 'Business Administration', status: 'Probation', enrollmentDate: '2024-09-01' }
        ];

        for (let i = 4; i <= count + 3; i++) {
            const fName = firstNames[Math.floor(Math.random() * firstNames.length)];
            const lName = lastNames[Math.floor(Math.random() * lastNames.length)];
            const course = courses[Math.floor(Math.random() * courses.length)];
            const id = `STU${String(i).padStart(3, '0')}`;
            const status = Math.random() > 0.15 ? 'Active' : (Math.random() > 0.5 ? 'Probation' : 'Pending');

            list.push({
                id,
                name: `${fName} ${lName}`,
                course,
                status,
                enrollmentDate: `2025-${String(Math.floor(Math.random() * 2) + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`
            });
        }
        return list;
    };

    // Initial Seed Data
    const initialData = {
        students: generateStudents(200),
        staff: [
            { id: 'EMP001', name: 'Dr. Sarah Jenkins', role: 'Super Admin', dept: 'Administration' },
            { id: 'EMP002', name: 'Mr. Karthik Raja', role: 'Sourcing Manager', dept: 'Procurement' },
            { id: 'EMP003', name: 'Ms. Nurul Ain', role: 'Venue Coordinator', dept: 'Facilities' }
        ],
        bookings: [
            { id: 'BK001', facility: 'Main Auditorium', date: '2026-02-10', time: '10:00 - 14:00', bookedBy: 'Marketing Dept' },
            { id: 'BK002', facility: 'Seminar Room 4', date: '2026-02-12', time: '09:00 - 12:00', bookedBy: 'Academic Dept' }
        ],
        security_logs: [
            { id: 'LOG001', event: 'Gate 1 Opened', location: 'Kelana Jaya Entrance', timestamp: '2026-02-08 10:15:22', status: 'Normal' },
            { id: 'LOG002', event: 'Patrol Check-in', location: 'Block B', timestamp: '2026-02-08 10:30:45', status: 'Normal' }
        ],
        finances: {
            revenue_ytd: 18520000,
            operating_cost: 11200000,
            grants: [
                { id: 'RG-2026-MED-01', value: 1200000, disbursed: 60 },
                { id: 'RG-2026-BIT-04', value: 850000, disbursed: 15 }
            ]
        },
        system_stats: {
            active_students: 203,
            faculty_members: 312,
            campus_visitors: 85,
            active_alerts: 0,
            lms_active_learners: 3120,
            lms_online_now: 452,
            lms_storage_used: 1240,
            lms_quiz_completion: 88.4
        },
        lms_courses: [
            { id: 'LMS-MED-402', name: 'Advanced Bioethics', code: 'MED-402-LMS', lecturer: 'Dr. Aminah', format: 'SCORM 1.2', size: '45 MB', status: 'Published' },
            { id: 'LMS-BUS-101', name: 'Financial Accounting', code: 'BUS-101-LMS', lecturer: 'Prof. Lim', format: 'MP4 / PDF', size: '1.2 GB', status: 'Processing' },
            { id: 'LMS-CS-201', name: 'Data Structures', code: 'CS-201-LMS', lecturer: 'Dr. Sarah', format: 'SCORM 2004', size: '85 MB', status: 'Published' }
        ],
        lms_enrollments: [
            { studentId: 'STU001', courseId: 'LMS-MED-402', progress: 65, lessonsLeft: 12, lastAccessed: '2026-02-08' },
            { studentId: 'STU001', courseId: 'LMS-BUS-101', progress: 42, lessonsLeft: 8, lastAccessed: '2026-02-07' }
        ]
    };

    // Helper: Initialize DB if empty
    const init = () => {
        if (!localStorage.getItem(STORAGE_KEY)) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
            console.log('LUC DB Initialized');
        }
    };

    const getDB = () => JSON.parse(localStorage.getItem(STORAGE_KEY));
    const saveDB = (data) => localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

    return {
        init,

        // Collection Operations
        findAll: (collection) => {
            const db = getDB();
            return db[collection] || [];
        },

        find: (collection, query) => {
            const db = getDB();
            const items = db[collection] || [];
            return items.filter(item => {
                for (let key in query) {
                    if (item[key] !== query[key]) return false;
                }
                return true;
            });
        },

        save: (collection, item) => {
            const db = getDB();
            if (!db[collection]) db[collection] = [];

            // If item has id, update it, otherwise add new
            const index = db[collection].findIndex(i => i.id === item.id);
            if (index !== -1) {
                db[collection][index] = { ...db[collection][index], ...item };
            } else {
                if (!item.id) item.id = Math.random().toString(36).substr(2, 9).toUpperCase();
                db[collection].push(item);
            }

            saveDB(db);
            return item;
        },

        delete: (collection, id) => {
            const db = getDB();
            if (db[collection]) {
                db[collection] = db[collection].filter(item => item.id !== id);
                saveDB(db);
                return true;
            }
            return false;
        },

        // Special operations
        getStats: () => getDB().system_stats,
        updateStats: (updates) => {
            const db = getDB();
            db.system_stats = { ...db.system_stats, ...updates };
            saveDB(db);
        },

        reset: () => {
            localStorage.removeItem(STORAGE_KEY);
            init();
        }
    };
})();

// Auto-init on load
LUC_DB.init();
