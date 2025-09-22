# EduLearn - Online Learning Platform Demo

A static e-learning website built as a demo prototype for client presentation. This project showcases both student features (course browsing, learning flow, quizzes, progress tracking) and admin features (monitoring student activity, managing courses).

## 🚀 Live Demo

This website is deployed on GitHub Pages and can be accessed at: [Your GitHub Pages URL]

## 📋 Features

### Student Side (Learner View)
- **Landing Page**: Hero banner with featured courses
- **Course Catalog**: Browse all available courses with search and filters
- **Course Details**: Detailed course information and module overview
- **Interactive Learning**: Step-by-step modules with videos, text, and quizzes
- **Progress Tracking**: Visual progress indicators and completion status
- **Student Dashboard**: View enrolled courses and learning progress
- **Authentication UI**: Login and registration forms (UI only)

### Admin Side (Admin Panel)
- **Admin Dashboard**: Platform statistics and quick actions
- **Student Management**: View and filter student data and progress
- **Course Management**: Add, edit, and delete courses
- **Progress Monitoring**: Track student completion rates and activity

## 🛠️ Technology Stack

- **HTML5** - Semantic structure and accessibility
- **CSS3** - Modern styling with responsive design
- **Vanilla JavaScript** - Interactive functionality and navigation
- **Static JSON** - Mock data for courses and students
- **GitHub Pages** - Hosting and deployment

## 📁 Project Structure

```
/demo-course-website
  /index.html             -> Landing Page
  /courses.html           -> Course Catalog
  /course-detail.html     -> Course Overview
  /course-module.html     -> Module Step Player
  /login.html             -> Login/Register (UI only)
  /dashboard.html         -> Student Dashboard
  /admin.html             -> Admin Dashboard
  /admin-students.html    -> Manage Students
  /admin-courses.html     -> Manage Courses
  /assets
      /css/styles.css     -> Main stylesheet
      /js/script.js       -> JavaScript functionality
      /images/            -> Course thumbnails and assets
      /data/
          /courses.json   -> Demo courses data
          /students.json  -> Demo students data
  /docs/
      /PRD.md            -> Product Requirement Document
```

## 🎯 Key Features Implemented

### Interactive Learning Flow
- Step-by-step module progression
- Multiple content types: description, video, text, quiz
- Progress indicators and navigation
- Quiz functionality with scoring

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly navigation
- Optimized for all screen sizes

### Admin Functionality
- Real-time statistics dashboard
- Student progress monitoring
- Course management system
- Data filtering and search

## 🚀 Getting Started

### Local Development

1. Clone the repository:
   ```bash
   git clone [your-repo-url]
   cd demo-course-website
   ```

2. Open in a web server (required for JSON loading):
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```

3. Open your browser and navigate to `http://localhost:8000`

### GitHub Pages Deployment

1. Push your code to a GitHub repository
2. Go to repository Settings > Pages
3. Select source branch (usually `main`)
4. Your site will be available at `https://[username].github.io/[repository-name]`

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎨 Design Features

- **Modern UI**: Clean, professional design with gradient accents
- **Accessibility**: WCAG 2.1 AA compliant with proper semantic HTML
- **Performance**: Optimized for fast loading and smooth interactions
- **User Experience**: Intuitive navigation and clear visual hierarchy

## 📊 Demo Data

The platform includes comprehensive demo data:
- 5 sample courses with multiple modules
- 10 mock students with various progress levels
- Realistic course content and quiz questions
- Admin statistics and activity logs

## 🔧 Customization

### Adding New Courses
Edit `assets/data/courses.json` to add new courses with modules and steps.

### Modifying Student Data
Update `assets/data/students.json` to change student information and progress.

### Styling Changes
Modify `assets/css/styles.css` to customize colors, fonts, and layout.

## 📝 Notes

- This is a **static demo** with no backend functionality
- All data is stored in JSON files
- Authentication is UI-only (no real login system)
- Course progress is not persisted between sessions
- Admin changes are temporary (reset on page refresh)

## 🤝 Contributing

This is a demo project, but suggestions and improvements are welcome!

## 📄 License

This project is for demonstration purposes. Feel free to use as a reference for your own projects.

---

**Built with ❤️ for educational purposes**
