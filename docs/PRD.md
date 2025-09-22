# Product Requirement Document (PRD)
## Online Course Website - Demo Prototype

### 1. 🎯 Project Overview
This project is a static e-learning website built as a demo prototype for client presentation. It will showcase both student features (course browsing, learning flow, quizzes, progress tracking) and admin features (monitoring student activity, managing courses).
The solution will be front-end only, with no backend/database integration. All data will be represented using static JSON files. The website will be deployed via GitHub Pages using index.html.

### 2. 🔑 Objectives
* Provide a visual prototype for client review.
* Simulate the student learning journey: from browsing courses → taking modules → completing quizzes.
* Simulate the admin experience: monitoring student progress and managing courses.
* Keep the implementation lightweight, simple, and static.

### 3. 🖥️ Scope & Features

#### A. Student Side (Learner View)
1. **Landing Page**
    * Hero banner with tagline and CTA (Browse Courses).
    * Featured courses section.

2. **Course Catalog Page**
    * Grid/list of demo courses (image, title, short description).

3. **Course Detail Page**
    * Course title, instructor name, description.
    * Start Course button.

4. **Course Module & Steps**
    * Each module has 4 steps:
        1. Description (text)
        2. Video lesson
        3. Text lesson
        4. Quiz (5 demo multiple-choice questions)
    * Progress Indicator: "Step X of 4" with enhanced UI.
    * Navigation: Previous / Next buttons.

5. **Dashboard (Student)**
    * Displays enrolled courses (dummy data).
    * Shows course progress: In Progress / Completed.

6. **Login / Register (UI only)**
    * Mockup forms (no authentication).

#### B. Admin Side (Admin Panel UI)
1. **Admin Dashboard**
    * High-level statistics:
        * Total Students
        * Total Courses
        * Course Completion Rate
    * Quick navigation cards: Manage Students | Manage Courses

2. **Manage Students**
    * Table of student data:
        * Name
        * Email
        * Enrolled Courses
        * Progress (Not Started / In Progress / Completed)
    * Filter by course or progress status.

3. **Manage Courses**
    * Add Course form (Title, Description, Instructor, Thumbnail placeholder).
    * Edit Course form (update title/description/instructor).
    * Delete Course (UI button, no persistence).

4. **Monitor Student Progress**
    * For each course → view enrolled students and their status (Finished / Not Finished).

### 4. 🛠️ Technology Stack
* HTML5 – structure
* CSS3 – styling (TailwindCSS or Bootstrap optional)
* JavaScript (Vanilla) – interactivity & navigation
* Static JSON – mock data for courses/students
* Deployment: GitHub Pages

### 5. 📂 Project Structure

```
/demo-course-website
  /index.html             -> Landing Page
  /courses.html           -> Course Catalog
  /course-detail.html     -> Course Overview
  /course-module.html     -> Module Step Player
  /login.html             -> Login/Register (UI only)
  /dashboard.html         -> Student Dashboard
  /admin.html             -> Admin Dashboard (overview)
  /admin-students.html    -> Manage Students
  /admin-courses.html     -> Manage Courses
  /assets
      /css/styles.css
      /js/script.js
      /images/
      /data/courses.json   -> Demo courses
      /data/students.json  -> Demo students
```

### 6. 🎨 Wireframes (Text Mockups)

#### Admin Dashboard
```
-------------------------------------------------
| Admin Dashboard                                |
-------------------------------------------------
[ Cards ]
- Total Students: 50
- Total Courses: 10
- Completion Rate: 65%

[ Quick Links ]
[ Manage Students ]   [ Manage Courses ]
-------------------------------------------------
```

#### Manage Students
```
-------------------------------------------------
| Manage Students                                |
-------------------------------------------------
| Name          | Email            | Course       | Progress   |
-------------------------------------------------
| John Doe      | john@email.com   | Course A     | In Progress|
| Jane Smith    | jane@email.com   | Course B     | Completed  |
| Alex Reyes    | alex@email.com   | Course A     | Not Started|
-------------------------------------------------
(Filter by course / status) 
-------------------------------------------------
```

#### Manage Courses
```
-------------------------------------------------
| Manage Courses                                |
-------------------------------------------------
[ Course List ]
- Course A (Instructor: Mr. X) [Edit] [Delete]
- Course B (Instructor: Ms. Y) [Edit] [Delete]

[ Add Course Form ]
- Title: [______________]
- Description: [______________]
- Instructor: [______________]
- Thumbnail: [Upload Placeholder]
[ Save Button ]
-------------------------------------------------
```

### 7. 📌 Deliverables
* Static demo website with:
    * Student-facing pages (landing, catalog, course, module, dashboard).
    * Admin-facing pages (dashboard, student list, course management).
* Deployed to GitHub Pages for client review.

### 8. 📅 Suggested Timeline
* Day 1–2: Landing page + Student catalog
* Day 3–4: Course detail + Module/steps flow with progress indicator
* Day 5–6: Student dashboard + Quiz page
* Day 7–8: Admin dashboard + Manage Students
* Day 9–10: Manage Courses + Final polish + GitHub deployment
