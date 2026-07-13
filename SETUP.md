# Portfolio Setup Guide

## 🖼️ Adding Your Profile Photo

Your portfolio uses a profile photo that appears in the Hero section. Here's how to set it up:

### Step 1: Prepare Your Image
- Format: PNG, JPG, or WebP
- Recommended size: 500x500px or larger (square aspect ratio works best)
- File size: Keep under 500KB for fast loading
- Quality: High quality, well-lit photo

### Step 2: Replace Profile Image
1. Locate your image file
2. Copy it to `public/` folder
3. Rename it to `profile.png` (or keep the current name)
4. If using a different name, update `src/components/Hero.jsx`:
   ```jsx
   <img 
     src="/your-image-name.png"  // Change this line
     alt="Kiran Kumar"
   />
   ```

### Step 3: Update Introduction Text
Edit the introduction modal in `src/components/Hero.jsx`:
```jsx
<h2>Hi, I'm Kiran Kumar! 👋</h2>
<p>I'm a passionate Full-Stack Web Developer...</p>
```

## 📝 Updating Content

### Hero Section
Edit `src/components/Hero.jsx`:
- Change name and title
- Update description
- Modify call-to-action buttons

### Education
Edit `src/components/Education.jsx`:
- Update degrees and institutions
- Add/remove education entries
- Update GPA and scores

### Projects
Edit `src/components/Projects.jsx`:
- Add new projects to the array
- Update project titles and descriptions
- Add project links

### Skills
Edit `src/components/Skills.jsx`:
- Modify the skills array
- Add/remove technologies

### Certifications
Edit `src/components/Certificates.jsx`:
- Add your certifications
- Update descriptions
- Add certificate links

### Contact
Edit `src/components/Contact.jsx`:
- Update contact information
- Add social media links
- Verify email/phone

## 🎨 Customization

### Colors
Edit `src/index.css`:
- Update gradient colors
- Change accent colors
- Modify background colors

Example:
```css
background: linear-gradient(135deg, #5b82ff, #dd4cff);
```

### Fonts
Change fonts in `src/index.css`:
```css
font-family: 'Your Font', system-ui, sans-serif;
```

### Animations
Adjust animation timing:
```css
animation: fadeInUp 0.8s ease-out 0.2s both;
/* Change 0.8s for duration, 0.2s for delay */
```

## 🔗 Links to Update

Before deploying, update these links:

1. **Resume/CV** - `public/resume.pdf`
2. **Portfolio URL** - Update in sharing links
3. **GitHub** - Link to your repo
4. **LinkedIn** - Link to your profile
5. **Email** - Your contact email
6. **Social Media** - Links in contact section

## 📸 Certificate Images

Add certificates to `public/certificates/`:
1. Create named folders (one per certificate)
2. Add certificate images
3. Update paths in `src/components/Certificates.jsx`

## ✅ Before Publishing

- [ ] Profile image replaced
- [ ] All content updated with your information
- [ ] Links are working
- [ ] Contact information is correct
- [ ] Tested on mobile
- [ ] No broken images or links
- [ ] Spelling and grammar checked

## 🚀 Getting Help

- Check GitHub Issues
- Review React documentation
- Visit Vite docs for build help

---

**Your portfolio is ready to be customized! Make it yours! 🎉**
