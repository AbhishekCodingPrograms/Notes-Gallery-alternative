# 🎓 AKTU GALLERY

> Your complete study resource platform for AKTU students

[![Live Demo](https://img.shields.io/badge/demo-live-success)](https://aktu-gallery.vercel.app)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Powered by](https://img.shields.io/badge/powered%20by-NotesGallery-orange)](https://notesgallery.com)

## 📖 About

AKTU GALLERY is a modern, comprehensive web platform designed to help AKTU (Dr. A.P.J. Abdul Kalam Technical University) students access study materials, previous year questions, quantum PDFs, and important resources - all in one beautiful interface.

## ✨ Features

### 🎯 Core Features
- **60+ Resource Links** - Direct access to NotesGallery.com study materials
- **Year-wise Organization** - Resources organized by 1st, 2nd, 3rd, and 4th year
- **Branch-specific Content** - CSE, Mechanical, Electrical, Civil, IT, ECE, and more
- **Interactive Blog** - 10 AKTU-focused blog posts with exam tips and news
- **Smart Search** - Find resources quickly with search and filter functionality
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile

### 📚 Resource Categories
- **Quantum Series PDFs** - Complete Quantum books for all years
- **Notes** - Comprehensive study notes for all subjects
- **Previous Year Questions (PYQs)** - Branch-wise PYQs for 1st, 2nd, and 3rd year
- **Complete Study Materials** - All-in-one packages for each year
- **MCA Resources** - Special section for MCA students

### 🎨 Design Features
- **Modern UI/UX** - Beautiful gradient designs and smooth animations
- **Dark/Light Theme** - Toggle between themes
- **Professional Cards** - Resource cards with thumbnails and categories
- **Mobile Responsive** - Optimized for all screen sizes
- **Fast Loading** - Optimized performance

## 🚀 Live Demo

Visit the live site: **[AKTU GALLERY](https://aktu-gallery.vercel.app)**

## 📸 Screenshots

### Homepage
Beautiful landing page with hero section and feature cards

### Resources Page
Browse 60+ study materials organized by year and category

### Blog Page
Read AKTU exam tips, news, and study strategies

### Branch Pages
Access branch-specific resources for Mechanical and CSE

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Styling**: Custom CSS with CSS Variables
- **Data Management**: LocalStorage-based CMS
- **Authentication**: Firebase Auth (Ready)
- **Deployment**: Vercel
- **Content Source**: NotesGallery.com

## 📁 Project Structure

```
Vibe Code/
├── index.html              # Homepage
├── blog.html               # Blog listing page
├── blog-post.html          # Individual blog post page
├── mechanical.html         # Mechanical Engineering resources
├── cse.html               # Computer Science resources
├── pyqs.html              # Previous Year Questions
├── resources.html         # All resources page
├── styles.css             # Main stylesheet
├── script.js              # Main JavaScript
├── cms.js                 # Content Management System
├── firebase-auth.js       # Authentication logic
├── theme-auth-additions.css # Theme & auth styles
├── chatbot-fix.css        # Chatbot styling
├── vercel.json            # Vercel configuration
└── README.md              # This file
```

## 🔗 Integrated Resources

### Year-wise Resources
- **1st Year**: Quantum, Notes, PYQs, Complete Materials
- **2nd Year**: Quantum, Notes, Branch PYQs, Complete Materials
- **3rd Year**: Quantum, Notes, Branch PYQs, Complete Materials
- **4th Year**: Complete Materials

### Branches Covered
- Computer Science Engineering (CSE)
- Information Technology (IT)
- Electronics & Communication (ECE)
- Mechanical Engineering
- Civil Engineering
- Electrical Engineering
- AI & Machine Learning (AIML)
- Biotechnology

## 🚀 Quick Start

### Prerequisites
- Modern web browser
- Git (for deployment)
- Node.js (optional, for local server)

### Local Development

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/aktu-gallery.git
cd aktu-gallery
```

2. **Open in browser**
```bash
# Simply open index.html in your browser
# OR use a local server:
npx serve
```

3. **Start developing**
- Edit HTML files for content
- Modify `styles.css` for styling
- Update `cms.js` for resources/blogs

### Deploy to Vercel

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/aktu-gallery.git
git push -u origin main
```

2. **Deploy on Vercel**
- Go to [vercel.com](https://vercel.com)
- Import your GitHub repository
- Click Deploy!

See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for detailed instructions.

## 📊 Features Breakdown

### Resources System
- **13 CMS Resources** with real NotesGallery.com links
- **Search & Filter** functionality
- **Category-based** organization (Quantum/Notes)
- **Download buttons** linking to actual PDFs

### Blog System
- **10 Pre-loaded blogs** about AKTU exams
- **Dynamic loading** from localStorage
- **Search & Filter** by category (Tips/News)
- **Rich content** with tables and lists
- **Clickable cards** for better UX

### Navigation System
- **Semester selection** for Mechanical/CSE
- **Resource cards** showing Syllabus, Notes, PYQs
- **Branch selection** for PYQs page
- **Year-wise organization** (1st, 2nd, 3rd year)
- **Back navigation** for easy browsing

## 🎨 Customization

### Change Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --accent-primary: #00f2ff;
    --accent-secondary: #7b2ff7;
    --bg-primary: #0a0a0f;
}
```

### Add Resources
Edit `cms.js`:
```javascript
const defaultResources = [
    {
        id: 14,
        title: "Your Resource",
        description: "Description here",
        downloadLink: "https://link-here.com"
    }
];
```

### Add Blog Posts
Edit `cms.js`:
```javascript
const defaultBlogs = [
    {
        id: 11,
        title: "Your Blog Title",
        content: `<p>Your content</p>`
    }
];
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **NotesGallery.com** - For providing comprehensive AKTU study materials
- **AKTU Students** - For inspiration and feedback
- **Vercel** - For free hosting and deployment

## 📞 Contact

- **Website**: [aktugallery.vercel.app](https://aktugallery.vercel.app)
- **Source**: [NotesGallery.com](https://notesgallery.com)
- **Issues**: [GitHub Issues](https://github.com/yourusername/aktu-gallery/issues)

## 🌟 Show Your Support

Give a ⭐️ if this project helped you!

---

**Made with ❤️ for AKTU Students**

*Powered by [NotesGallery.com](https://notesgallery.com)*
