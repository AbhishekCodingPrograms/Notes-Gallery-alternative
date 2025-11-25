class CMS {
    constructor() {
        this.STORAGE_KEYS = {
            BLOGS: 'aktu_gallery_blogs',
            RESOURCES: 'aktu_gallery_resources',
            AUTH: 'aktu_gallery_auth'
        };

        this.initDefaults();
    }

    initDefaults() {
        // Default Resources from NotesGallery.com
        if (!localStorage.getItem(this.STORAGE_KEYS.RESOURCES)) {
            const defaultResources = [
                // 1st Year Resources
                {
                    id: 1,
                    title: "1st Year Quantum PDFs",
                    description: "Complete Quantum Series PDFs for 1st year - Common for all branches. Exam-focused content with solved questions.",
                    image: "cse-card.png",
                    subjectCode: "1st Year",
                    category: "Quantum",
                    downloadLink: "https://notesgallery.com/quantum-series-pdfs/1st-year-quantum-pdf/"
                },
                {
                    id: 2,
                    title: "1st Year Notes",
                    description: "Comprehensive notes for 1st year covering Physics, Chemistry, Math and all basic engineering subjects.",
                    image: "mech-card.png",
                    subjectCode: "1st Year",
                    category: "Notes",
                    downloadLink: "https://notesgallery.com/aktu-1st-year-notes-2/"
                },
                {
                    id: 3,
                    title: "1st Year Complete Study Materials",
                    description: "All study materials including Quantum, Notes, PYQs and more for 1st year B.Tech students.",
                    image: "cse-card.png",
                    subjectCode: "1st Year",
                    category: "Notes",
                    downloadLink: "https://notesgallery.com/aktu-b-tech-1st-year-free-study-materials/"
                },
                // 2nd Year Resources
                {
                    id: 4,
                    title: "2nd Year Quantum PDFs",
                    description: "Branch-specific Quantum Series PDFs for 2nd year covering all major subjects with previous year questions.",
                    image: "mech-card.png",
                    subjectCode: "2nd Year",
                    category: "Quantum",
                    downloadLink: "https://notesgallery.com/aktu-2nd-year-quantum-pdf-download-notes/"
                },
                {
                    id: 5,
                    title: "2nd Year Notes",
                    description: "Detailed notes for 2nd year - Different for all branches including CSE, Mechanical, Civil, ECE, etc.",
                    image: "cse-card.png",
                    subjectCode: "2nd Year",
                    category: "Notes",
                    downloadLink: "https://notesgallery.com/aktu-notes/aktu-2nd-year-notes-2/"
                },
                {
                    id: 6,
                    title: "2nd Year Complete Study Materials",
                    description: "All study materials for 2nd year B.Tech including branch-specific resources.",
                    image: "mech-card.png",
                    subjectCode: "2nd Year",
                    category: "Notes",
                    downloadLink: "https://notesgallery.com/aktu-b-tech-2nd-year-free-study-materials/"
                },
                // 3rd Year Resources
                {
                    id: 7,
                    title: "3rd Year Quantum PDFs",
                    description: "Advanced Quantum Series for 3rd year with branch-specific content and comprehensive question bank.",
                    image: "cse-card.png",
                    subjectCode: "3rd Year",
                    category: "Quantum",
                    downloadLink: "https://notesgallery.com/3rd-year-quantum-pdf/"
                },
                {
                    id: 8,
                    title: "3rd Year Notes",
                    description: "Complete notes for 3rd year covering DBMS, DAA, Compiler Design, and all major subjects.",
                    image: "mech-card.png",
                    subjectCode: "3rd Year",
                    category: "Notes",
                    downloadLink: "https://notesgallery.com/aktu-3rd-year-notes/"
                },
                {
                    id: 9,
                    title: "3rd Year Complete Study Materials",
                    description: "All resources for 3rd year B.Tech including Quantum, Notes, and PYQs.",
                    image: "cse-card.png",
                    subjectCode: "3rd Year",
                    category: "Notes",
                    downloadLink: "https://notesgallery.com/aktu-b-tech-3rd-year-free-study-materials/"
                },
                // 4th Year Resources
                {
                    id: 10,
                    title: "4th Year Complete Study Materials",
                    description: "Final year resources including AI, ML, Cloud Computing and elective subjects.",
                    image: "mech-card.png",
                    subjectCode: "4th Year",
                    category: "Notes",
                    downloadLink: "https://notesgallery.com/aktu-b-tech-4th-year-free-study-materials/"
                },
                // General Resources
                {
                    id: 11,
                    title: "All Quantum Series PDFs",
                    description: "Complete collection of Quantum Series PDFs for all years and branches.",
                    image: "cse-card.png",
                    subjectCode: "All Years",
                    category: "Quantum",
                    downloadLink: "https://notesgallery.com/quantum-series-pdfs/"
                },
                {
                    id: 12,
                    title: "All AKTU Notes",
                    description: "Comprehensive notes collection for all AKTU courses and semesters.",
                    image: "mech-card.png",
                    subjectCode: "All Years",
                    category: "Notes",
                    downloadLink: "https://notesgallery.com/aktu-notes/"
                },
                {
                    id: 13,
                    title: "MCA 1st Year Study Materials",
                    description: "Complete study materials for MCA 1st year students including notes and previous year papers.",
                    image: "cse-card.png",
                    subjectCode: "MCA",
                    category: "Notes",
                    downloadLink: "https://notesgallery.com/aktu-mca-1st-year-free-study-materials/"
                }
            ];
            localStorage.setItem(this.STORAGE_KEYS.RESOURCES, JSON.stringify(defaultResources));
        }

        // Default Blogs with Rich Content
        if (!localStorage.getItem(this.STORAGE_KEYS.BLOGS)) {
            const defaultBlogs = [
                {
                    id: 1,
                    title: "TAFL Previous Year Paper AKTU",
                    excerpt: "Download Theory of Automata and Formal Languages (TAFL) Previous Year Question Papers (PYQs) for AKTU students.",
                    icon: "📄",
                    image: "cse-card.png",
                    category: "Tips",
                    date: "Jul 7, 2025",
                    author: "Admin",
                    content: `<p>If you're a student of AKTU and searching for TAFL (Theory of Automata and Formal Languages) Previous Year Question Papers (PYQs), then you're at the right place!</p>`
                },
                {
                    id: 2,
                    title: "How to Score 90+ in AKTU Exams?",
                    excerpt: "Proven strategies and time management tips from university toppers.",
                    icon: "📝",
                    image: "mech-card.png",
                    category: "Tips",
                    date: "Mar 15, 2025",
                    author: "Topper",
                    content: `<p>Scoring high in AKTU exams is not just about hard work, it's about smart work.</p>`
                },
                {
                    id: 3,
                    title: "AKTU Revised Schedule 2025",
                    excerpt: "The university has released the revised schedule for the even semester exams. Check the dates here.",
                    icon: "📅",
                    image: "cse-card.png",
                    category: "News",
                    date: "Apr 2, 2025",
                    author: "Admin",
                    content: `<p>AKTU has officially released the revised schedule for the upcoming even semester examinations.</p>`
                },
                {
                    id: 4,
                    title: "Top 5 Coding Platforms for Placements",
                    excerpt: "Boost your placement preparation with these top coding platforms recommended by seniors.",
                    icon: "💻",
                    image: "mech-card.png",
                    category: "Tips",
                    date: "Feb 20, 2025",
                    author: "Placement Cell",
                    content: `<p>Preparing for placements? Here are the top 5 platforms you must practice on.</p>`
                },
                {
                    id: 5,
                    title: "AKTU Syllabus Update 2025-26",
                    excerpt: "Major changes in the B.Tech syllabus for the upcoming academic year. Know what's new!",
                    icon: "📚",
                    image: "cse-card.png",
                    category: "News",
                    date: "Jan 10, 2025",
                    author: "Admin",
                    content: `<p>AKTU has announced significant updates to the B.Tech syllabus for the 2025-26 academic year.</p>`
                },
                {
                    id: 6,
                    title: "Best Study Schedule for AKTU Students",
                    excerpt: "Create the perfect study routine to balance college, self-study, and placements.",
                    icon: "⏰",
                    image: "mech-card.png",
                    category: "Tips",
                    date: "Dec 5, 2024",
                    author: "Study Expert",
                    content: `<p>Balancing college lectures, self-study, and placement preparation can be challenging.</p>`
                },
                {
                    id: 7,
                    title: "AKTU Exam Pattern Analysis 2024",
                    excerpt: "Detailed analysis of question patterns and marking schemes for all branches.",
                    icon: "📊",
                    image: "cse-card.png",
                    category: "Tips",
                    date: "Nov 18, 2024",
                    author: "Exam Analyst",
                    content: `<p>Understanding the AKTU exam pattern is crucial for scoring well.</p>`
                },
                {
                    id: 8,
                    title: "Internship Opportunities for AKTU Students",
                    excerpt: "Top companies offering internships and how to apply for them.",
                    icon: "🎯",
                    image: "mech-card.png",
                    category: "News",
                    date: "Oct 25, 2024",
                    author: "Career Counselor",
                    content: `<p>Internships are crucial for building practical skills and boosting your resume.</p>`
                },
                {
                    id: 9,
                    title: "AKTU Backlog Clearing Strategy",
                    excerpt: "Step-by-step guide to clear your backlogs and improve your CGPA.",
                    icon: "✅",
                    image: "cse-card.png",
                    category: "Tips",
                    date: "Sep 12, 2024",
                    author: "Academic Advisor",
                    content: `<p>Having backlogs can be stressful, but with the right strategy, you can clear them efficiently.</p>`
                },
                {
                    id: 10,
                    title: "Best Resources for AKTU Preparation",
                    excerpt: "Curated list of books, websites, and YouTube channels for AKTU exam preparation.",
                    icon: "📖",
                    image: "mech-card.png",
                    category: "Tips",
                    date: "Aug 30, 2024",
                    author: "Resource Curator",
                    content: `<p>Having the right resources can make your preparation much more effective.</p>`
                }
            ];
            localStorage.setItem(this.STORAGE_KEYS.BLOGS, JSON.stringify(defaultBlogs));
        }
    }

    // Auth Methods
    login(password) {
        if (password === 'admin123') {
            localStorage.setItem(this.STORAGE_KEYS.AUTH, 'true');
            return true;
        }
        return false;
    }

    logout() {
        localStorage.removeItem(this.STORAGE_KEYS.AUTH);
        window.location.reload();
    }

    isLoggedIn() {
        return localStorage.getItem(this.STORAGE_KEYS.AUTH) === 'true';
    }

    // Data Methods
    getAll(type) {
        const data = localStorage.getItem(this.STORAGE_KEYS[type.toUpperCase()]);
        return data ? JSON.parse(data) : [];
    }

    getById(type, id) {
        const items = this.getAll(type);
        return items.find(item => item.id == id);
    }

    add(type, item) {
        const items = this.getAll(type);
        item.id = Date.now();
        item.date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
        items.unshift(item);
        localStorage.setItem(this.STORAGE_KEYS[type.toUpperCase()], JSON.stringify(items));
        return item;
    }

    delete(type, id) {
        const items = this.getAll(type);
        const filtered = items.filter(item => item.id !== id);
        localStorage.setItem(this.STORAGE_KEYS[type.toUpperCase()], JSON.stringify(filtered));
    }
}

const cms = new CMS();
