# Vornyx Media - Marketing Analytics Platform Prototype

A beautiful, production-ready prototype for client demonstrations.

---

## 🚀 DEPLOYMENT GUIDE (5 Minutes)

### Method 1: Direct Upload to Vercel (Easiest)

**Step 1:** Go to [vercel.com](https://vercel.com) and create a free account (or sign in)

**Step 2:** Once logged in, you'll see your dashboard

**Step 3:** Simply **drag and drop** the unzipped `vornyx-prototype-v2` folder onto the Vercel dashboard

**Step 4:** Wait 30-60 seconds for deployment

**Step 5:** Click the generated link (e.g., `vornyx-prototype-v2-xyz.vercel.app`)

**Done!** 🎉 Share this link with your client.

---

### Method 2: Via GitHub (Better for Updates)

**Step 1: Create GitHub Repository**
1. Go to [github.com/new](https://github.com/new)
2. Name: `vornyx-prototype`
3. Make it **Private**
4. Click **Create repository**

**Step 2: Upload Files**
1. Click **"uploading an existing file"**
2. Drag all files and folders from `vornyx-prototype-v2`
3. Click **Commit changes**

**Step 3: Connect to Vercel**
1. Go to [vercel.com](https://vercel.com)
2. Click **Add New → Project**
3. Select your `vornyx-prototype` repository
4. Click **Deploy**

**Step 4: Get Your Link**
- Vercel gives you a URL like: `vornyx-prototype.vercel.app`
- Any changes pushed to GitHub auto-deploy!

---

## 📧 SHARE WITH YOUR CLIENT

Copy and send this email:

```
Subject: Vornyx Media Platform - Demo Access

Hi [Client Name],

I'm excited to share our marketing analytics platform demo!

🔗 Demo Link: https://[your-vercel-link].vercel.app

How to access:
1. Click the link
2. Enter any email and password (demo mode)
3. Explore the dashboard!

Features you'll see:
✅ Professional login with multiple auth options
✅ Real-time analytics dashboard
✅ KPI cards with trend indicators
✅ AI-powered insights panel
✅ Workspace management

Let me know your feedback!

Best,
[Your Name]
```

---

## 📁 Project Files

```
vornyx-prototype-v2/
├── index.html        ← Login page (beautiful split-screen)
├── dashboard.html    ← Main dashboard
├── vercel.json       ← Vercel routing config
├── css/
│   └── styles.css    ← All styles
└── js/
    └── app.js        ← Authentication logic
```

---

## ✨ Features

### Login Page
- Split-screen design with gradient visuals
- Floating analytics cards animation
- Email/password authentication
- Google, Microsoft, SSO options
- Password visibility toggle
- Form validation
- Remember me checkbox

### Dashboard
- Sidebar navigation with badges
- 4 KPI stat cards with trends
- Recent workspaces section
- AI Insights panel
- User profile with logout
- Fully responsive

---

## 🔐 Demo Credentials

This is a **prototype** - any email/password works!

Example:
- Email: `demo@company.com`
- Password: `anything`

---

## 🎨 Customization

### Change Brand Colors
Edit `css/styles.css`:
```css
:root {
    --color-primary: #8b5cf6;        /* Main purple */
    --gradient-vibrant: linear-gradient(...);  /* Right panel */
}
```

### Change Default User
Edit `js/app.js`:
```javascript
DEFAULT_USER: {
    name: 'Your Name',
    email: 'you@company.com',
    role: 'Admin'
}
```

---

## ❓ Troubleshooting

**Login page looks broken?**
→ Make sure `css/` folder is included when uploading

**Can't login?**
→ Clear browser cache or try incognito mode

**Changes not showing?**
→ Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

---

## 📱 Responsive Design

Works on all devices:
- Desktop (1400px+)
- Laptop (1200px)
- Tablet (768px)
- Mobile (480px)

---

Built with ❤️ for Vornyx Media
