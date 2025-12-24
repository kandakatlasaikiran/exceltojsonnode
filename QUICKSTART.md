# 🚀 QUICK START - Node.js Version

## Get Running in 3 Minutes!

---

## ✅ Prerequisites

**Install Node.js:**
- Download: https://nodejs.org/ (choose LTS version)
- Verify installation:
  ```bash
  node --version  # Should show v18.0.0 or higher
  npm --version   # Should show 9.0.0 or higher
  ```

---

## 💻 LOCAL SETUP

### Step 1: Extract Files
Extract the zip file to any folder on your computer.

### Step 2: Open Terminal

**Windows:**
- Press `Win + R`
- Type `cmd` and press Enter
- Navigate: `cd path\to\excel_json_converter_nodejs`

**Mac:**
- Open Terminal app
- Navigate: `cd path/to/excel_json_converter_nodejs`

**Linux:**
- Open Terminal
- Navigate: `cd path/to/excel_json_converter_nodejs`

### Step 3: Install Dependencies

```bash
npm install
```

This will take 30-60 seconds to install all required packages.

### Step 4: Start Server

```bash
npm start
```

You should see:
```
🚀 Server running on http://localhost:3000
📁 Uploads directory: /path/to/uploads
📁 Temp directory: /path/to/temp
```

### Step 5: Open Browser

Go to: **http://localhost:3000**

**You're done!** 🎉

---

## 🧪 TEST IT

### Test 1: JSON to Excel
1. Click "Load Sample Data"
2. Click "Convert to Excel"
3. File downloads automatically ✅

### Test 2: Excel to JSON
1. Click "Excel to JSON" tab
2. Upload any Excel file
3. Click "Convert & Download"
4. JSON file downloads ✅

### Test 3: Drag & Drop
1. Drag an Excel/JSON file to the upload area
2. File info displays
3. Click "Convert & Download"
4. File downloads ✅

**All tests should pass!** ✅

---

## 🌐 DEPLOY TO INTERNET (FREE)

### Option 1: Vercel (Easiest - 2 Minutes)

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

3. **Follow prompts:**
   - Login with GitHub/email
   - Confirm project settings
   - Deploy!

4. **You're live!**
   Vercel gives you a URL: `https://your-app.vercel.app`

**That's it!** 🎉

### Option 2: Render.com (Also Easy)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   # Create repo on GitHub, then:
   git remote add origin YOUR_GITHUB_URL
   git push -u origin main
   ```

2. **Deploy on Render:**
   - Go to https://render.com
   - Sign up (free)
   - New Web Service
   - Connect GitHub repo
   - Build: `npm install`
   - Start: `npm start`
   - Deploy!

3. **You're live!**
   Render gives you: `https://your-app.onrender.com`

### Option 3: Railway.app

1. **Push to GitHub** (same as above)

2. **Deploy:**
   - Go to https://railway.app
   - New Project
   - Deploy from GitHub repo
   - Select repository
   - Railway auto-deploys!

**Free $5 credit/month!**

---

## ⚡ COMMANDS REFERENCE

```bash
# Install dependencies
npm install

# Start server
npm start

# Start with auto-reload (development)
npm run dev

# Check Node.js version
node --version

# Check npm version
npm --version
```

---

## 🐛 TROUBLESHOOTING

### "node not found"
**Solution:** Install Node.js from https://nodejs.org/

### "npm install" fails
**Solution:**
```bash
# Clear cache and retry
npm cache clean --force
npm install
```

### Port 3000 in use
**Solution:** Edit `server.js`:
```javascript
const PORT = 3001;  // Change to any available port
```

### "Module not found"
**Solution:**
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

### File upload not working
**Solution:**
- Check file size < 10MB
- Verify file type is .json, .xlsx, or .xls
- Make sure server is running

---

## 📁 PROJECT STRUCTURE

```
excel_json_converter_nodejs/
│
├── server.js              ← Backend (Express server)
├── package.json           ← Dependencies
│
├── public/                ← Frontend
│   ├── index.html        ← Main page
│   ├── css/
│   │   └── style.css     ← Styling
│   └── js/
│       └── script.js     ← Frontend logic
│
├── uploads/               ← Temporary uploads
├── temp/                  ← Temporary conversions
│
└── sample_data.json       ← Test file
```

---

## 💡 QUICK TIPS

1. **Always run `npm install` first!**
2. **Use `npm start` to start the server**
3. **Server must be running to use the app**
4. **Test locally before deploying**
5. **Check `http://localhost:3000/api/health` to verify server**

---

## 🎯 NEXT STEPS

After getting it working:

1. ✅ Test all features
2. ✅ Try your own files
3. ✅ Customize if needed (colors, text, etc.)
4. ✅ Deploy to Vercel/Render
5. ✅ Share with friends!

---

## 📞 NEED HELP?

**Local setup not working?**
1. Check Node.js is installed: `node --version`
2. Make sure you ran `npm install`
3. Verify port 3000 is available
4. Check server logs for errors

**Deployment not working?**
1. Make sure code is on GitHub
2. Follow deployment guide step-by-step
3. Check deployment logs for errors
4. Verify all files are committed

**Conversion not working?**
1. Check JSON is valid (use jsonlint.com)
2. Verify file size < 10MB
3. Make sure file type is supported
4. Review browser console for errors

---

## ✅ SUCCESS CHECKLIST

Setup complete when:
- [ ] Node.js installed
- [ ] Dependencies installed (`npm install`)
- [ ] Server starts without errors
- [ ] Can access http://localhost:3000
- [ ] JSON to Excel works
- [ ] Excel to JSON works
- [ ] File upload works

Deployment complete when:
- [ ] Code on GitHub
- [ ] Deployed to Vercel/Render/Railway
- [ ] Live URL accessible
- [ ] All features work on live site
- [ ] Can share URL with others

---

## 🎉 YOU'RE READY!

**Everything you need:**
- ✅ Working Node.js application
- ✅ Beautiful user interface
- ✅ All features functional
- ✅ Ready to deploy

**Time to first run:** 3-5 minutes  
**Time to deployment:** 5-10 minutes  

**Start converting!** 🚀

---

**Version:** 2.0.0 (Node.js)  
**Platform:** Windows, Mac, Linux  
**Deployment:** Vercel, Render, Railway  
**Status:** Production Ready ✅

**Enjoy!** 💻
