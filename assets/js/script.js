// Global variables
let courses = [];
let students = [];
let currentCourse = null;
let currentModule = null;
let currentStep = 0;
let quizAnswers = {};

// Initialize the application
document.addEventListener('DOMContentLoaded', async function() {
    await loadData();
    initializePage();
});

// Load data from JSON files
async function loadData() {
    try {
        const coursesResponse = await fetch('assets/data/courses.json');
        const coursesData = await coursesResponse.json();
        courses = coursesData.courses;
        
        const studentsResponse = await fetch('assets/data/students.json');
        const studentsData = await studentsResponse.json();
        students = studentsData.students;
        
        // Store statistics globally
        window.stats = studentsData.statistics;
        
        console.log('Data loaded successfully:', {
            courses: courses.length,
            students: students.length
        });
    } catch (error) {
        console.error('Error loading data:', error);
        // Fallback: try to load from local data if fetch fails
        loadFallbackData();
    }
}

// Fallback data loading for local development
function loadFallbackData() {
    console.log('Loading fallback data...');
    courses = [
        {
            "id": 1,
            "title": "Web Development Fundamentals",
            "instructor": "Sarah Johnson",
            "description": "Learn the basics of HTML, CSS, and JavaScript to build modern websites. Perfect for beginners who want to start their journey in web development. This comprehensive course covers everything from basic HTML structure to responsive design principles.",
            "thumbnail": "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=300&fit=crop",
            "duration": "8 weeks",
            "level": "Beginner",
            "rating": 4.8,
            "students": 1250,
            "price": 99,
            "category": "Web Development",
            "featured": true,
            "modules": [
                {
                    "id": 1,
                    "title": "Introduction to Web Development",
                    "steps": [
                        {
                            "id": 1,
                            "type": "description",
                            "title": "Welcome to Web Development",
                            "content": "In this module, you'll learn the fundamental concepts of web development, including how websites work, the role of HTML, CSS, and JavaScript, and the modern web development ecosystem."
                        },
                        {
                            "id": 2,
                            "type": "video",
                            "title": "How Websites Work",
                            "content": "https://www.youtube.com/embed/dQw4w9WgXcQ",
                            "duration": "15:30"
                        },
                        {
                            "id": 3,
                            "type": "text",
                            "title": "Web Development Tools",
                            "content": "Modern web development requires several essential tools: text editors (VS Code, Sublime Text), browsers with developer tools, version control systems (Git), and package managers (npm). These tools help streamline the development process and make coding more efficient."
                        },
                        {
                            "id": 4,
                            "type": "quiz",
                            "title": "Web Development Basics Quiz",
                            "questions": [
                                {
                                    "id": 1,
                                    "question": "What does HTML stand for?",
                                    "options": [
                                        "HyperText Markup Language",
                                        "High Tech Modern Language",
                                        "Home Tool Markup Language",
                                        "Hyperlink and Text Markup Language"
                                    ],
                                    "correct": 0
                                },
                                {
                                    "id": 2,
                                    "question": "Which language is used for styling web pages?",
                                    "options": [
                                        "HTML",
                                        "JavaScript",
                                        "CSS",
                                        "Python"
                                    ],
                                    "correct": 2
                                },
                                {
                                    "id": 3,
                                    "question": "What does CSS stand for?",
                                    "options": [
                                        "Computer Style Sheets",
                                        "Creative Style Sheets",
                                        "Cascading Style Sheets",
                                        "Colorful Style Sheets"
                                    ],
                                    "correct": 2
                                },
                                {
                                    "id": 4,
                                    "question": "Which HTML tag is used to create a hyperlink?",
                                    "options": [
                                        "<link>",
                                        "<a>",
                                        "<href>",
                                        "<url>"
                                    ],
                                    "correct": 1
                                },
                                {
                                    "id": 5,
                                    "question": "What is the purpose of JavaScript in web development?",
                                    "options": [
                                        "To style web pages",
                                        "To structure web content",
                                        "To add interactivity and dynamic behavior",
                                        "To create databases"
                                    ],
                                    "correct": 2
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "id": 2,
            "title": "JavaScript for Beginners",
            "instructor": "Mike Chen",
            "description": "Master JavaScript programming from scratch. Learn variables, functions, objects, and DOM manipulation to create interactive web experiences. This course provides hands-on practice with real-world examples and projects.",
            "thumbnail": "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&h=300&fit=crop",
            "duration": "6 weeks",
            "level": "Beginner",
            "rating": 4.9,
            "students": 2100,
            "price": 129,
            "category": "Programming",
            "featured": true,
            "modules": [
                {
                    "id": 1,
                    "title": "JavaScript Basics",
                    "steps": [
                        {
                            "id": 1,
                            "type": "description",
                            "title": "Introduction to JavaScript",
                            "content": "JavaScript is a powerful programming language that runs in web browsers. It allows you to create interactive websites, handle user input, manipulate web page content, and communicate with servers."
                        },
                        {
                            "id": 2,
                            "type": "video",
                            "title": "Variables and Data Types",
                            "content": "https://www.youtube.com/embed/dQw4w9WgXcQ",
                            "duration": "22:15"
                        }
                    ]
                }
            ]
        },
        {
            "id": 3,
            "title": "CSS Styling Mastery",
            "instructor": "Emily Rodriguez",
            "description": "Learn advanced CSS techniques including Flexbox, Grid, animations, and responsive design to create stunning web interfaces. Build modern, professional websites with cutting-edge styling techniques.",
            "thumbnail": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
            "duration": "5 weeks",
            "level": "Intermediate",
            "rating": 4.7,
            "students": 980,
            "price": 89,
            "category": "Web Development",
            "featured": true,
            "modules": []
        }
    ];
    
    students = [
        {
            "id": 1,
            "name": "John Doe",
            "email": "john.doe@email.com",
            "avatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
            "enrolledCourses": [],
            "joinDate": "2024-01-01",
            "level": "Beginner",
            "totalCourses": 0,
            "completedCourses": 0
        }
    ];
    
    window.stats = {
        "totalStudents": 1,
        "totalCourses": 3,
        "completionRate": 68,
        "activeStudents": 1,
        "totalEnrollments": 0
    };
}

// Initialize page-specific functionality
function initializePage() {
    const currentPage = getCurrentPage();
    
    switch(currentPage) {
        case 'index':
            initializeLandingPage();
            break;
        case 'courses':
            initializeCoursesPage();
            break;
        case 'course-detail':
            initializeCourseDetailPage();
            break;
        case 'course-module':
            initializeCourseModulePage();
            break;
        case 'dashboard':
            initializeDashboardPage();
            break;
        case 'admin':
            initializeAdminPage();
            break;
        case 'admin-students':
            initializeAdminStudentsPage();
            break;
        case 'admin-courses':
            initializeAdminCoursesPage();
            break;
        case 'login':
            initializeLoginPage();
            break;
        case 'certificate':
            initializeCertificatePage();
            break;
    }
}

// Get current page name
function getCurrentPage() {
    const path = window.location.pathname;
    const page = path.split('/').pop().split('.')[0];
    return page === '' ? 'index' : page;
}

// Landing Page Functions
function initializeLandingPage() {
    displayFeaturedCourses();
}

function displayFeaturedCourses() {
    const featuredContainer = document.getElementById('featured-courses');
    if (!featuredContainer) {
        console.error('Featured courses container not found');
        return;
    }
    
    // Get courses marked as featured
    const featuredCourses = courses.filter(course => course.featured === true).slice(0, 3);
    
    console.log('Displaying featured courses:', featuredCourses.length);
    
    if (featuredCourses.length === 0) {
        featuredContainer.innerHTML = '<p class="text-center">No featured courses available.</p>';
        return;
    }
    
    featuredContainer.innerHTML = featuredCourses.map(course => `
        <div class="course-card featured-course">
            <div class="course-thumbnail">
                <img src="${course.thumbnail}" alt="${course.title}">
            </div>
            <div class="course-info">
                <div class="course-category">${course.category}</div>
                <h3 class="course-title">${course.title}</h3>
                <p class="course-instructor">by ${course.instructor}</p>
                <p class="course-description">${course.description.substring(0, 120)}...</p>
                <div class="course-meta">
                    <div class="course-rating">
                        <span class="stars">★★★★★</span>
                        <span>${course.rating}</span>
                        <span>(${course.students} students)</span>
                    </div>
                    <div class="course-details">
                        <span class="badge badge-info">${course.level}</span>
                        <span class="badge badge-info">${course.duration}</span>
                    </div>
                    <div class="course-price">$${course.price}</div>
                </div>
                <a href="course-detail.html?id=${course.id}" class="btn">View Course</a>
            </div>
        </div>
    `).join('');
    
    console.log('Featured courses displayed successfully');
}

// Courses Page Functions
function initializeCoursesPage() {
    displayAllCourses();
    setupCourseFilters();
}

function setupCourseFilters() {
    const levelFilter = document.getElementById('level-filter');
    const categoryFilter = document.getElementById('category-filter');
    
    if (levelFilter) {
        levelFilter.addEventListener('change', filterCourses);
    }
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterCourses);
    }
}

function filterCourses() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const levelFilter = document.getElementById('level-filter').value;
    const categoryFilter = document.getElementById('category-filter').value;
    
    let filteredCourses = courses.filter(course => {
        const matchesSearch = course.title.toLowerCase().includes(searchTerm) ||
                            course.instructor.toLowerCase().includes(searchTerm) ||
                            course.description.toLowerCase().includes(searchTerm) ||
                            course.category.toLowerCase().includes(searchTerm);
        
        const matchesLevel = !levelFilter || course.level === levelFilter;
        const matchesCategory = !categoryFilter || course.category === categoryFilter;
        
        return matchesSearch && matchesLevel && matchesCategory;
    });
    
    displayFilteredCourses(filteredCourses);
}

function displayAllCourses() {
    const coursesContainer = document.getElementById('courses-container');
    if (!coursesContainer) {
        console.error('Courses container not found');
        return;
    }
    
    console.log('Displaying courses:', courses.length);
    
    if (courses.length === 0) {
        coursesContainer.innerHTML = '<p class="text-center">No courses available.</p>';
        return;
    }
    
    coursesContainer.innerHTML = courses.map(course => `
        <div class="course-card">
            <div class="course-thumbnail">
                <img src="${course.thumbnail}" alt="${course.title}">
            </div>
            <div class="course-info">
                <div class="course-category">${course.category}</div>
                <h3 class="course-title">${course.title}</h3>
                <p class="course-instructor">by ${course.instructor}</p>
                <p class="course-description">${course.description.substring(0, 120)}...</p>
                <div class="course-meta">
                    <div class="course-rating">
                        <span class="stars">★★★★★</span>
                        <span>${course.rating}</span>
                        <span>(${course.students} students)</span>
                    </div>
                    <div class="course-details">
                        <span class="badge badge-info">${course.level}</span>
                        <span class="badge badge-info">${course.duration}</span>
                    </div>
                    <div class="course-price">$${course.price}</div>
                </div>
                <a href="course-detail.html?id=${course.id}" class="btn">View Details</a>
            </div>
        </div>
    `).join('');
    
    console.log('Courses displayed successfully');
}

// Course Detail Page Functions
function initializeCourseDetailPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const courseId = parseInt(urlParams.get('id'));
    
    if (courseId) {
        currentCourse = courses.find(course => course.id === courseId);
        if (currentCourse) {
            displayCourseDetails();
        }
    }
}

function displayCourseDetails() {
    if (!currentCourse) return;
    
    const courseTitle = document.getElementById('course-title');
    const courseInstructor = document.getElementById('course-instructor');
    const courseDescription = document.getElementById('course-description');
    const courseMeta = document.getElementById('course-meta');
    const startButton = document.getElementById('start-course-btn');
    const courseThumbnail = document.querySelector('.course-thumbnail');
    
    if (courseTitle) courseTitle.textContent = currentCourse.title;
    if (courseInstructor) courseInstructor.textContent = `by ${currentCourse.instructor}`;
    if (courseDescription) courseDescription.textContent = currentCourse.description;
    
    if (courseThumbnail) {
        courseThumbnail.className = 'course-detail-thumbnail';
        courseThumbnail.innerHTML = `
            <img src="${currentCourse.thumbnail}" alt="${currentCourse.title}">
        `;
    }
    
    if (courseMeta) {
        courseMeta.className = 'course-meta-detail';
        courseMeta.innerHTML = `
            <div class="course-rating">
                <span class="stars">★★★★★</span>
                <span>${currentCourse.rating} (${currentCourse.students} students)</span>
            </div>
            <div class="course-details">
                <span class="badge badge-info">${currentCourse.level}</span>
                <span class="badge badge-info">${currentCourse.duration}</span>
                <span class="badge badge-info">${currentCourse.category}</span>
            </div>
            <div class="course-price">$${currentCourse.price}</div>
        `;
    }
    
    if (startButton) {
        // Check if course has modules before accessing them
        if (currentCourse.modules && currentCourse.modules.length > 0) {
            startButton.href = `course-module.html?courseId=${currentCourse.id}&moduleId=${currentCourse.modules[0].id}&step=1`;
            startButton.style.display = 'block';
        } else {
            // If no modules, show a message or disable the button
            startButton.textContent = 'Course Content Coming Soon';
            startButton.style.display = 'block';
            startButton.style.backgroundColor = '#6c757d';
            startButton.style.cursor = 'not-allowed';
            startButton.onclick = function(e) {
                e.preventDefault();
                alert('This course content is not yet available. Please check back later.');
            };
        }
    }
    
    // Display modules
    displayCourseModules();
}

function displayCourseModules() {
    const modulesContainer = document.getElementById('modules-container');
    if (!modulesContainer || !currentCourse) return;
    
    // Check if course has modules
    if (!currentCourse.modules || currentCourse.modules.length === 0) {
        modulesContainer.innerHTML = `
            <div class="card">
                <div class="card-body text-center">
                    <h3>Course Modules</h3>
                    <p>Course content is being prepared. Modules will be available soon!</p>
                    <div class="badge badge-info">Coming Soon</div>
                </div>
            </div>
        `;
        return;
    }
    
    modulesContainer.innerHTML = currentCourse.modules.map((module, index) => `
        <div class="module-card">
            <div class="card-header">
                <h3>Module ${index + 1}: ${module.title}</h3>
            </div>
            <div class="card-body">
                <p>This module contains ${module.steps ? module.steps.length : 0} steps covering the fundamentals of ${module.title.toLowerCase()}.</p>
                <a href="course-module.html?courseId=${currentCourse.id}&moduleId=${module.id}&step=1" class="btn">
                    Start Module
                </a>
            </div>
        </div>
    `).join('');
}

// Course Module Page Functions
function initializeCourseModulePage() {
    const urlParams = new URLSearchParams(window.location.search);
    const courseId = parseInt(urlParams.get('courseId'));
    const moduleId = parseInt(urlParams.get('moduleId'));
    const stepNumber = parseInt(urlParams.get('step')) || 1;
    
    if (courseId && moduleId) {
        currentCourse = courses.find(course => course.id === courseId);
        if (currentCourse) {
            currentModule = currentCourse.modules.find(module => module.id === moduleId);
            if (currentModule) {
                currentStep = stepNumber - 1;
                updateModuleHeader();
                displayModuleStep();
                updateStepIndicator();
            }
        }
    }
}

function updateModuleHeader() {
    if (!currentCourse || !currentModule) return;
    
    const moduleTitle = document.getElementById('module-title');
    const moduleProgress = document.getElementById('module-progress');
    
    if (moduleTitle) {
        moduleTitle.textContent = `${currentCourse.title} - ${currentModule.title}`;
    }
    
    if (moduleProgress) {
        moduleProgress.textContent = `Step ${currentStep + 1} of ${currentModule.steps.length}`;
    }
}

function displayModuleStep() {
    if (!currentModule || currentStep >= currentModule.steps.length) return;
    
    const step = currentModule.steps[currentStep];
    const stepContainer = document.getElementById('step-content');
    const stepTitle = document.getElementById('step-title');
    
    if (stepTitle) stepTitle.textContent = step.title;
    
    if (stepContainer) {
        switch (step.type) {
            case 'description':
                stepContainer.innerHTML = `
                    <div class="card">
                        <div class="card-body">
                            <p>${step.content}</p>
                        </div>
                    </div>
                `;
                break;
                
            case 'video':
                stepContainer.innerHTML = `
                    <div class="card">
                        <div class="card-body">
                            <div class="video-container">
                                <iframe src="${step.content}" frameborder="0" allowfullscreen></iframe>
                            </div>
                            <p class="text-center mt-2">Duration: ${step.duration}</p>
                        </div>
                    </div>
                `;
                break;
                
            case 'text':
                stepContainer.innerHTML = `
                    <div class="card">
                        <div class="card-body">
                            <p>${step.content}</p>
                        </div>
                    </div>
                `;
                break;
                
            case 'quiz':
                displayQuiz(step);
                break;
        }
    }
    
    updateNavigationButtons();
}

function displayQuiz(step) {
    const stepContainer = document.getElementById('step-content');
    if (!stepContainer) return;
    
    console.log('Displaying quiz step:', step);
    console.log('Questions:', step.questions);
    
    // Debug each question
    step.questions.forEach((question, index) => {
        console.log(`Question ${index + 1}:`, question);
        console.log(`Question ${index + 1} options:`, question.options);
    });
    
    const totalQuestions = step.questions.length;
    const currentQuestion = 1; // For now, showing all questions at once
    
    stepContainer.innerHTML = `
        <div class="quiz-question">
            <div class="quiz-progress">
                <div class="quiz-progress-text">Quiz: ${step.title}</div>
            </div>
            <h3>${step.title}</h3>
            <form id="quiz-form">
                ${step.questions.map((question, qIndex) => `
                    <div class="mb-3">
                        <h4>Question ${qIndex + 1} of ${totalQuestions}</h4>
                        <p style="margin-bottom: 1.5rem; color: #495057; font-size: 1.1rem; line-height: 1.5;">${escapeHtml(question.question)}</p>
                        <ul class="quiz-options">
                            ${question.options && question.options.length > 0 ? question.options.map((option, oIndex) => {
                                console.log(`Question ${question.id}, Option ${oIndex}:`, option);
                                return `
                                <li class="quiz-option">
                                    <input type="radio" name="question_${question.id}" value="${oIndex}" id="q${question.id}_${oIndex}">
                                    <label for="q${question.id}_${oIndex}" style="color: #495057 !important; opacity: 1 !important;">${escapeHtml(option) || 'No option text'}</label>
                                </li>
                                `;
                            }).join('') : '<li class="quiz-option"><label style="color: red;">No options available for this question</label></li>'}
                        </ul>
                    </div>
                `).join('')}
                <button type="button" class="btn btn-success" onclick="submitQuiz()">
                    <span>Submit Quiz</span>
                </button>
            </form>
        </div>
    `;
}

function submitQuiz() {
    const form = document.getElementById('quiz-form');
    const formData = new FormData(form);
    let score = 0;
    let totalQuestions = 0;
    
    const step = currentModule.steps[currentStep];
    
    step.questions.forEach(question => {
        totalQuestions++;
        const selectedAnswer = formData.get(`question_${question.id}`);
        if (selectedAnswer && parseInt(selectedAnswer) === question.correct) {
            score++;
        }
    });
    
    const percentage = Math.round((score / totalQuestions) * 100);
    
    // Store quiz result
    quizAnswers[currentStep] = { score, totalQuestions, percentage };
    
    // Check if user passed (70% or higher)
    if (percentage >= 70) {
        // Store certificate data in sessionStorage
        const certificateData = {
            studentName: "John Doe", // In a real app, this would come from user session
            courseName: currentCourse ? currentCourse.title : "Course",
            instructorName: currentCourse ? currentCourse.instructor : "Instructor",
            score: percentage,
            completionDate: new Date().toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            }),
            certificateId: `EDU-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`
        };
        
        sessionStorage.setItem('certificateData', JSON.stringify(certificateData));
        
        // Redirect to certificate page
        window.location.href = 'certificate.html';
    } else {
        alert(`Quiz completed! You scored ${score}/${totalQuestions} (${percentage}%). You need at least 70% to pass. Please try again.`);
        // Move to next step or stay on quiz
        nextStep();
    }
}

function updateStepIndicator() {
    const indicator = document.getElementById('step-indicator');
    if (!indicator || !currentModule) return;
    
    indicator.innerHTML = currentModule.steps.map((step, index) => `
        <div class="step ${index === currentStep ? 'active' : index < currentStep ? 'completed' : ''}">
            <div class="step-circle">${index + 1}</div>
            <div class="step-label">${step.title}</div>
        </div>
    `).join('');
}

function updateNavigationButtons() {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    
    if (prevBtn) {
        prevBtn.style.display = currentStep > 0 ? 'block' : 'none';
        prevBtn.onclick = prevStep;
    }
    
    if (nextBtn) {
        nextBtn.style.display = currentStep < currentModule.steps.length - 1 ? 'block' : 'none';
        nextBtn.onclick = nextStep;
    }
}

function prevStep() {
    if (currentStep > 0) {
        currentStep--;
        displayModuleStep();
        updateStepIndicator();
        updateNavigationButtons();
    }
}

function nextStep() {
    if (currentStep < currentModule.steps.length - 1) {
        currentStep++;
        displayModuleStep();
        updateStepIndicator();
        updateNavigationButtons();
    }
}

// Dashboard Page Functions
function initializeDashboardPage() {
    displayStudentDashboard();
}

function displayStudentDashboard() {
    const dashboardContainer = document.getElementById('dashboard-content');
    if (!dashboardContainer) return;
    
    // Mock student data - in a real app, this would come from user session
    const mockStudent = {
        name: "John Doe",
        enrolledCourses: [
            {
                courseId: 1,
                courseTitle: "Web Development Fundamentals",
                progress: "In Progress",
                completedModules: 1,
                totalModules: 2,
                progressPercentage: 50,
                totalSteps: 5
            },
            {
                courseId: 2,
                courseTitle: "JavaScript for Beginners",
                progress: "Not Started",
                completedModules: 0,
                totalModules: 1,
                progressPercentage: 0
            },
            {
                courseId: 6,
                courseTitle: "CSS Styling Mastery",
                progress: "Not Started",
                completedModules: 0,
                totalModules: 1,
                progressPercentage: 0
            }
        ]
    };
    
    dashboardContainer.innerHTML = `
        <div class="card">
            <div class="card-header">
                <h2>Welcome back, ${mockStudent.name}!</h2>
            </div>
            <div class="card-body">
                <h3>Your Courses</h3>
                <div class="grid grid-2">
                    ${mockStudent.enrolledCourses.map(course => `
                        <div class="course-card">
                            <div class="course-info">
                                <h4>${course.courseTitle}</h4>
                                <div class="progress">
                                    <div class="progress-bar" style="width: ${course.progressPercentage}%"></div>
                                </div>
                                <p>Progress: ${course.completedModules}/${course.totalModules} modules${course.totalSteps ? ` (${course.totalSteps} steps)` : ''}</p>
                                <span class="badge ${course.progress === 'Completed' ? 'badge-success' : course.progress === 'In Progress' ? 'badge-warning' : 'badge-info'}">${course.progress}</span>
                                <a href="course-detail.html?id=${course.courseId}" class="btn">${course.progress === 'Not Started' ? 'Start Course' : 'Continue Learning'}</a>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
}

// Admin Page Functions
function initializeAdminPage() {
    displayAdminDashboard();
}

function displayAdminDashboard() {
    const statsContainer = document.getElementById('admin-stats');
    if (!statsContainer || !window.stats) return;
    
    statsContainer.innerHTML = `
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-number">${window.stats.totalStudents}</div>
                <div class="stat-label">Total Students</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">${window.stats.totalCourses}</div>
                <div class="stat-label">Total Courses</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">${window.stats.completionRate}%</div>
                <div class="stat-label">Completion Rate</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">${window.stats.activeStudents}</div>
                <div class="stat-label">Active Students</div>
            </div>
        </div>
    `;
}

// Admin Students Page Functions
function initializeAdminStudentsPage() {
    displayStudentsTable();
    setupStudentFilters();
}

function displayStudentsTable() {
    const tableContainer = document.getElementById('students-table');
    if (!tableContainer) return;
    
    tableContainer.innerHTML = `
        <table class="table">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Enrolled Courses</th>
                    <th>Progress</th>
                    <th>Join Date</th>
                </tr>
            </thead>
            <tbody>
                ${students.map(student => `
                    <tr>
                        <td>${student.name}</td>
                        <td>${student.email}</td>
                        <td>${student.enrolledCourses.length}</td>
                        <td>
                            ${student.enrolledCourses.map(course => `
                                <span class="badge ${course.progress === 'Completed' ? 'badge-success' : course.progress === 'In Progress' ? 'badge-warning' : 'badge-info'}">${course.progress}</span>
                            `).join(' ')}
                        </td>
                        <td>${new Date(student.joinDate).toLocaleDateString()}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function setupStudentFilters() {
    const courseFilter = document.getElementById('course-filter');
    const statusFilter = document.getElementById('status-filter');
    
    if (courseFilter) {
        courseFilter.innerHTML = `
            <option value="">All Courses</option>
            ${courses.map(course => `
                <option value="${course.id}">${course.title}</option>
            `).join('')}
        `;
    }
    
    if (statusFilter) {
        statusFilter.innerHTML = `
            <option value="">All Status</option>
            <option value="Not Started">Not Started</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
        `;
    }
}

// Admin Courses Page Functions
function initializeAdminCoursesPage() {
    displayCoursesTable();
    setupCourseForm();
}

function displayCoursesTable() {
    const tableContainer = document.getElementById('courses-table');
    if (!tableContainer) return;
    
    tableContainer.innerHTML = `
        <table class="table">
            <thead>
                <tr>
                    <th>Title</th>
                    <th>Instructor</th>
                    <th>Students</th>
                    <th>Price</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                ${courses.map(course => `
                    <tr>
                        <td>${course.title}</td>
                        <td>${course.instructor}</td>
                        <td>${course.students}</td>
                        <td>$${course.price}</td>
                        <td>
                            <button class="btn btn-secondary" onclick="editCourse(${course.id})">Edit</button>
                            <button class="btn btn-danger" onclick="deleteCourse(${course.id})">Delete</button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function setupCourseForm() {
    const form = document.getElementById('course-form');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        addCourse();
    });
}

function addCourse() {
    const form = document.getElementById('course-form');
    const formData = new FormData(form);
    
    const newCourse = {
        id: courses.length + 1,
        title: formData.get('title'),
        instructor: formData.get('instructor'),
        description: formData.get('description'),
        thumbnail: 'new-course-thumb.jpg',
        duration: '4 weeks',
        level: 'Beginner',
        rating: 4.5,
        students: 0,
        price: parseInt(formData.get('price')),
        modules: []
    };
    
    courses.push(newCourse);
    displayCoursesTable();
    form.reset();
    
    alert('Course added successfully!');
}

function editCourse(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;
    
    const newTitle = prompt('Enter new title:', course.title);
    const newInstructor = prompt('Enter new instructor:', course.instructor);
    const newDescription = prompt('Enter new description:', course.description);
    
    if (newTitle) course.title = newTitle;
    if (newInstructor) course.instructor = newInstructor;
    if (newDescription) course.description = newDescription;
    
    displayCoursesTable();
    alert('Course updated successfully!');
}

function deleteCourse(courseId) {
    if (confirm('Are you sure you want to delete this course?')) {
        courses = courses.filter(c => c.id !== courseId);
        displayCoursesTable();
        alert('Course deleted successfully!');
    }
}

// Login Page Functions
function initializeLoginPage() {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleLogin();
        });
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleRegister();
        });
    }
}

function handleLogin() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    // Mock authentication
    if (email && password) {
        alert('Login successful! Redirecting to dashboard...');
        window.location.href = 'dashboard.html';
    } else {
        alert('Please fill in all fields.');
    }
}

function handleRegister() {
    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    
    // Mock registration
    if (name && email && password) {
        alert('Registration successful! Please login.');
        document.getElementById('login-tab').click();
    } else {
        alert('Please fill in all fields.');
    }
}

// Utility Functions
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function showTab(tabName) {
    // Hide all tab contents
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => content.style.display = 'none');
    
    // Remove active class from all tabs
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => tab.classList.remove('active'));
    
    // Show selected tab content
    const selectedContent = document.getElementById(tabName + '-content');
    if (selectedContent) {
        selectedContent.style.display = 'block';
    }
    
    // Add active class to selected tab
    const selectedTab = document.getElementById(tabName + '-tab');
    if (selectedTab) {
        selectedTab.classList.add('active');
    }
}

// Search functionality
function searchCourses() {
    filterCourses();
}

function displayFilteredCourses(filteredCourses) {
    const coursesContainer = document.getElementById('courses-container');
    if (!coursesContainer) return;
    
    if (filteredCourses.length === 0) {
        coursesContainer.innerHTML = '<p class="text-center">No courses found matching your search.</p>';
        return;
    }
    
    coursesContainer.innerHTML = filteredCourses.map(course => `
        <div class="course-card">
            <div class="course-thumbnail">
                <img src="${course.thumbnail}" alt="${course.title}">
            </div>
            <div class="course-info">
                <div class="course-category">${course.category}</div>
                <h3 class="course-title">${course.title}</h3>
                <p class="course-instructor">by ${course.instructor}</p>
                <p class="course-description">${course.description.substring(0, 120)}...</p>
                <div class="course-meta">
                    <div class="course-rating">
                        <span class="stars">★★★★★</span>
                        <span>${course.rating}</span>
                        <span>(${course.students} students)</span>
                    </div>
                    <div class="course-details">
                        <span class="badge badge-info">${course.level}</span>
                        <span class="badge badge-info">${course.duration}</span>
                    </div>
                    <div class="course-price">$${course.price}</div>
                </div>
                <a href="course-detail.html?id=${course.id}" class="btn">View Details</a>
            </div>
        </div>
    `).join('');
}

// Certificate Page Functions
function initializeCertificatePage() {
    displayCertificate();
    displayRecommendedCourses();
}

function displayCertificate() {
    const certificateData = JSON.parse(sessionStorage.getItem('certificateData'));
    
    if (!certificateData) {
        // If no certificate data, redirect to dashboard
        window.location.href = 'dashboard.html';
        return;
    }
    
    // Update certificate content
    const studentName = document.getElementById('student-name');
    const courseName = document.getElementById('course-name');
    const quizScore = document.getElementById('quiz-score');
    const completionDate = document.getElementById('completion-date');
    const instructorName = document.getElementById('instructor-name');
    const certificateDate = document.getElementById('certificate-date');
    const certificateId = document.getElementById('certificate-id');
    
    if (studentName) studentName.textContent = certificateData.studentName;
    if (courseName) courseName.textContent = certificateData.courseName;
    if (quizScore) quizScore.textContent = certificateData.score + '%';
    if (completionDate) completionDate.textContent = certificateData.completionDate;
    if (instructorName) instructorName.textContent = certificateData.instructorName;
    if (certificateDate) certificateDate.textContent = certificateData.completionDate;
    if (certificateId) certificateId.textContent = certificateData.certificateId;
}

function displayRecommendedCourses() {
    const recommendationsContainer = document.getElementById('recommended-courses');
    if (!recommendationsContainer) return;
    
    // Get 3 random courses (excluding the completed one)
    const recommendedCourses = courses.filter(course => course.id !== 1).slice(0, 3);
    
    recommendationsContainer.innerHTML = recommendedCourses.map(course => `
        <div class="course-card">
            <div class="course-thumbnail">
                <img src="${course.thumbnail}" alt="${course.title}">
            </div>
            <div class="course-info">
                <div class="course-category">${course.category}</div>
                <h3 class="course-title">${course.title}</h3>
                <p class="course-instructor">by ${course.instructor}</p>
                <p class="course-description">${course.description.substring(0, 100)}...</p>
                <div class="course-meta">
                    <div class="course-rating">
                        <span class="stars">★★★★★</span>
                        <span>${course.rating}</span>
                    </div>
                    <div class="course-details">
                        <span class="badge badge-info">${course.level}</span>
                        <span class="badge badge-info">${course.duration}</span>
                    </div>
                </div>
                <a href="course-detail.html?id=${course.id}" class="btn">Start Course</a>
            </div>
        </div>
    `).join('');
}

// Certificate Actions
function downloadCertificate() {
    const certificateData = JSON.parse(sessionStorage.getItem('certificateData'));
    
    if (!certificateData) {
        alert('No certificate data found. Please complete a course first.');
        return;
    }
    
    // Create a new window for printing
    const printWindow = window.open('', '_blank');
    
    const certificateHTML = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Certificate of Completion - ${certificateData.courseName}</title>
            <style>
                @page {
                    size: A4 landscape;
                    margin: 0.5in;
                }
                body {
                    font-family: 'Times New Roman', serif;
                    margin: 0;
                    padding: 0;
                    background: white;
                    color: #333;
                }
                .certificate {
                    width: 100%;
                    height: 100vh;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    text-align: center;
                    border: 3px solid #667eea;
                    padding: 2rem;
                    box-sizing: border-box;
                }
                .header {
                    margin-bottom: 2rem;
                }
                .logo {
                    font-size: 2.5rem;
                    color: #667eea;
                    font-weight: bold;
                    margin-bottom: 0.5rem;
                }
                .subtitle {
                    color: #666;
                    font-size: 1rem;
                }
                .title {
                    font-size: 2rem;
                    color: #333;
                    margin-bottom: 1rem;
                    font-weight: bold;
                }
                .subtitle-text {
                    color: #666;
                    font-size: 1.1rem;
                    margin-bottom: 2rem;
                }
                .student-name {
                    font-size: 2.5rem;
                    color: #667eea;
                    font-weight: bold;
                    margin-bottom: 1.5rem;
                }
                .body-text {
                    font-size: 1.2rem;
                    color: #333;
                    margin-bottom: 1rem;
                    line-height: 1.6;
                }
                .course-name {
                    font-size: 1.5rem;
                    color: #333;
                    font-weight: bold;
                    margin: 1rem 0;
                    padding: 0.5rem;
                    border: 2px solid #667eea;
                    border-radius: 8px;
                }
                .score {
                    font-size: 1.3rem;
                    color: #28a745;
                    font-weight: bold;
                }
                .date {
                    font-size: 1rem;
                    color: #666;
                    font-style: italic;
                    margin-top: 1.5rem;
                }
                .footer {
                    margin-top: 3rem;
                    display: flex;
                    justify-content: space-between;
                    width: 100%;
                    max-width: 600px;
                }
                .signature {
                    text-align: center;
                }
                .signature-line {
                    width: 150px;
                    height: 1px;
                    background: #333;
                    margin: 0 auto 0.5rem;
                }
                .signature-text {
                    font-size: 0.9rem;
                    color: #666;
                }
                .signature-name {
                    font-weight: bold;
                    color: #333;
                }
                .certificate-id {
                    margin-top: 2rem;
                    font-size: 0.9rem;
                    color: #666;
                }
            </style>
        </head>
        <body>
            <div class="certificate">
                <div class="header">
                    <div class="logo">EduLearn</div>
                    <div class="subtitle">Online Learning Platform</div>
                </div>
                
                <div class="title">Certificate of Completion</div>
                <div class="subtitle-text">This is to certify that</div>
                
                <div class="student-name">${certificateData.studentName}</div>
                
                <div class="body-text">has successfully completed the course</div>
                <div class="course-name">${certificateData.courseName}</div>
                <div class="body-text">with a score of <span class="score">${certificateData.score}%</span></div>
                <div class="date">Completed on ${certificateData.completionDate}</div>
                
                <div class="footer">
                    <div class="signature">
                        <div class="signature-line"></div>
                        <div class="signature-text">Instructor Signature</div>
                        <div class="signature-name">${certificateData.instructorName}</div>
                    </div>
                    <div class="signature">
                        <div class="signature-line"></div>
                        <div class="signature-text">Date</div>
                        <div class="signature-name">${certificateData.completionDate}</div>
                    </div>
                </div>
                
                <div class="certificate-id">
                    Certificate ID: ${certificateData.certificateId}
                </div>
            </div>
        </body>
        </html>
    `;
    
    printWindow.document.write(certificateHTML);
    printWindow.document.close();
    
    // Wait for content to load, then trigger print
    printWindow.onload = function() {
        setTimeout(() => {
            printWindow.print();
            printWindow.close();
        }, 500);
    };
}

function shareCertificate() {
    // In a real application, this would share to social media
    if (navigator.share) {
        navigator.share({
            title: 'I completed a course on EduLearn!',
            text: 'Check out my certificate of completion!',
            url: window.location.href
        });
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(window.location.href).then(() => {
            alert('Certificate link copied to clipboard!');
        });
    }
}
