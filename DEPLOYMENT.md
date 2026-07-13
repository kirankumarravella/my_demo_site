# Deployment Guide

This guide explains how to deploy the portfolio to various platforms.

## 🌐 Deploy to Vercel (Recommended)

Vercel is the easiest way to deploy Vite projects.

### Steps:
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel auto-detects Vite configuration
6. Click "Deploy"

Your portfolio will be live at a Vercel URL and auto-deploy on every push!

## 🚀 Deploy to Netlify

### Steps:
1. Build the project
```bash
npm run build
```

2. Install Netlify CLI
```bash
npm install -g netlify-cli
```

3. Deploy
```bash
netlify deploy --prod --dir=dist
```

Or connect GitHub:
1. Go to [netlify.com](https://netlify.com)
2. Click "New site from Git"
3. Connect GitHub repository
4. Build command: `npm run build`
5. Publish directory: `dist`

## 🔧 Deploy to GitHub Pages

### Steps:
1. Update `vite.config.js`:
```javascript
export default {
  base: '/portfolio/', // Change to your repo name
}
```

2. Build the project
```bash
npm run build
```

3. Push the `dist` folder to GitHub Pages:
```bash
git add dist -f
git commit -m "Deploy to GitHub Pages"
git push origin main
```

4. Go to Settings → Pages → Set source to `gh-pages` branch

## 🌍 Deploy to Custom Server

### Using SSH:
1. Build the project
```bash
npm run build
```

2. Copy dist folder to server
```bash
scp -r dist/* user@yourserver.com:/var/www/portfolio/
```

### Docker:
Create a `Dockerfile`:
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "run", "preview"]
```

Build and run:
```bash
docker build -t portfolio .
docker run -p 3000:3000 portfolio
```

## 📋 Environment Setup

If you have sensitive information, create a `.env.local` file:
```
VITE_API_URL=https://api.example.com
VITE_EMAIL=your-email@example.com
```

## ✅ Pre-Deployment Checklist

- [ ] All links work correctly
- [ ] Images load properly
- [ ] No console errors
- [ ] Responsive design tested
- [ ] Performance optimized
- [ ] SEO metadata updated
- [ ] Contact form working

## 🎯 Domain Setup

1. **Purchase domain** (Namecheap, GoDaddy, etc.)
2. **Connect to hosting**:
   - Vercel: Auto DNS setup
   - Netlify: Update DNS records
   - Custom: Point A records to server IP

## 📊 Analytics (Optional)

Add Google Analytics:
1. Create Google Analytics account
2. Get tracking ID
3. Add to HTML head or use package

## 🔐 SSL Certificate

All modern hosting provides free SSL:
- Vercel/Netlify: Automatic
- GitHub Pages: Automatic
- Custom server: Use Let's Encrypt

---

**Choose the deployment method that works best for you!**
