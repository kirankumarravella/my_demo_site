# Quick Start Guide 🚀

Get your portfolio up and running in minutes!

## 1️⃣ Clone & Install

```bash
# Clone the repository
git clone https://github.com/yourusername/portfolio.git
cd portfolio

# Install dependencies
npm install
```

## 2️⃣ Update Your Profile

### Add Your Photo
- Save your photo as `public/profile.png`
- Recommended: Square image, 500x500px or larger

### Update Hero Section
Edit `src/components/Hero.jsx`:
```jsx
<span className="eyebrow">Hi, I'm Your Name</span>
<h1>Your Title & Specialty</h1>
<p>Your professional summary</p>
```

### Update Introduction Modal
In the same file, find the modal and update:
```jsx
<h2>Hi, I'm Your Name! 👋</h2>
<p>Your introduction text here</p>
```

## 3️⃣ Add Your Content

### Education
Edit `src/components/Education.jsx` and add your degrees:
```jsx
{
  year: "2022 - Present",
  title: "Bachelor's in Your Field",
  school: "Your University",
  details: "Your details",
  gpa: "Your GPA"
}
```

### Projects
Edit `src/components/Projects.jsx`:
```jsx
{
  title: "Your Project Name",
  link: "Project Link",
  description: [
    "Feature 1",
    "Feature 2",
    "Feature 3"
  ]
}
```

### Skills
Edit `src/components/Skills.jsx`:
```jsx
const skills = ['Skill1', 'Skill2', 'Skill3', ...]
```

### Certifications
Edit `src/components/Certificates.jsx`:
```jsx
{
  title: "Certification Name",
  description: "Description",
  link: "#"
}
```

### Contact
Edit `src/components/Contact.jsx`:
```jsx
{
  icon: "✉️",
  title: "Email",
  content: "your.email@example.com",
  link: "mailto:your.email@example.com"
}
```

## 4️⃣ Run Locally

```bash
# Start development server
npm run dev
```

Visit `http://localhost:5173` in your browser.

## 5️⃣ Build for Production

```bash
# Build the project
npm run build

# Preview production build
npm run preview
```

## 6️⃣ Deploy

### Easiest: Vercel
```bash
npm install -g vercel
vercel
```

### Alternative: Netlify
1. Connect GitHub to Netlify
2. Auto-deploys on every push

### Alternative: GitHub Pages
```bash
npm run build
# Commit and push dist folder
```

## 📋 File Structure Quick Reference

```
portfolio/
├── public/
│   └── profile.png           ← Your photo here
├── src/
│   ├── components/
│   │   ├── Hero.jsx          ← Main intro + photo
│   │   ├── Education.jsx     ← Your degrees
│   │   ├── Internship.jsx    ← Work experience
│   │   ├── Projects.jsx      ← Your projects
│   │   ├── Skills.jsx        ← Technologies
│   │   ├── Certificates.jsx  ← Your certs
│   │   └── Contact.jsx       ← Contact info
│   ├── index.css             ← All styles
│   └── App.jsx               ← Main app
└── README.md                 ← This guide
```

## 🎨 Customize Colors

Edit `src/index.css` to change:
- Gradients (blue/purple theme)
- Accent colors
- Background colors

Example gradient change:
```css
background: linear-gradient(135deg, #your-color-1, #your-color-2);
```

## 🔗 Important Links to Update

1. Email in Contact form
2. GitHub profile URL
3. LinkedIn URL
4. Resume link (`public/resume.pdf`)
5. Project links
6. Social media links

## ✅ Pre-Deployment Checklist

- [ ] Profile photo added
- [ ] All text content updated
- [ ] Links working
- [ ] No broken images
- [ ] Mobile-responsive
- [ ] No console errors
- [ ] Production build tested

## 🆘 Common Issues

### Images not showing?
- Check image path (must be in `public/` folder)
- Use relative paths: `/image.png`

### Styles not applying?
- Clear browser cache
- Restart dev server: `npm run dev`

### Build fails?
- Check console for errors
- Ensure all imports are correct
- Run `npm install` again

## 📚 Learn More

- [React Docs](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [CSS Tricks](https://css-tricks.com)

## 🎉 You're Ready!

Your portfolio is now personalized and ready to share with the world!

**Next Steps:**
1. ✅ Complete all content updates
2. ✅ Test on multiple devices
3. ✅ Deploy to web
4. ✅ Share with recruiters
5. ✅ Keep updating with new projects

---

**Good luck with your web development journey! 🚀**

Have questions? Check the other guide files:
- [SETUP.md](SETUP.md) - Detailed setup instructions
- [DEPLOYMENT.md](DEPLOYMENT.md) - Deployment options
- [CONTRIBUTING.md](CONTRIBUTING.md) - Contributing guidelines
