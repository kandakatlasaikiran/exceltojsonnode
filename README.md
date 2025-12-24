# Excel & JSON Converter - Node.js Version

**A professional, production-ready web application for bidirectional Excel and JSON conversion**

---

## ✨ Features

- ✅ **JSON to Excel** conversion with auto-formatting
- ✅ **Excel to JSON** conversion with data preservation
- ✅ **Auto file-type detection**
- ✅ **Drag & drop file upload**
- ✅ **10MB file size limit**
- ✅ **Automatic file cleanup**
- ✅ **RESTful API**
- ✅ **Cross-platform compatible**
- ✅ **No database required**
- ✅ **Production-ready**

---

## 🚀 QUICK START

### Prerequisites
- **Node.js 18+** (https://nodejs.org/)
- **npm** (comes with Node.js)

### Installation (3 Commands)

```bash
# 1. Install dependencies
npm install

# 2. Start server
npm start

# 3. Open browser
# Go to http://localhost:3000
```

**That's it!** Your app is running! 🎉

---

## 📦 Package Contents

```
excel_json_converter_nodejs/
│
├── server.js                 ← Express server with conversion logic
├── package.json              ← Dependencies and scripts
│
├── public/                   ← Frontend files
│   ├── index.html           ← Main HTML page
│   ├── css/
│   │   └── style.css        ← Styling
│   └── js/
│       └── script.js        ← Frontend logic
│
├── uploads/                  ← Temp uploaded files
├── temp/                     ← Temp converted files
│
├── sample_data.json          ← Test JSON file
│
├── README.md                 ← This file
├── QUICKSTART.md            ← 5-minute guide
├── DEPLOYMENT.md            ← Deploy instructions
└── .gitignore               ← Git rules
```

---

## 🎯 FEATURES IN DETAIL

### JSON to Excel
- Paste JSON directly or upload JSON file
- Automatic column width adjustment
- Professional formatting
- Handles arrays and single objects
- Downloads as .xlsx file

### Excel to JSON
- Upload .xlsx or .xls files
- Converts first sheet to JSON array
- Preserves data types
- Pretty-formatted JSON output
- Downloads as .json file

### File Upload
- Drag & drop support
- Click to upload
- File type validation
- Size limit enforcement (10MB)
- Real-time file info display

### Auto-Detection
- Automatically detects file type from extension
- No need to specify conversion direction
- Supports .json, .xlsx, .xls

---

## 💻 DEVELOPMENT

### Start Development Server
```bash
npm run dev
```
Uses nodemon for auto-reload on file changes.

### Production Mode
```bash
npm start
```

### API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `GET /` | GET | Main page |
| `POST /api/convert/json-to-excel` | POST | Convert JSON text to Excel |
| `POST /api/convert/file` | POST | Convert uploaded file |
| `POST /api/detect` | POST | Detect file type |
| `GET /api/health` | GET | Health check |

---

## 🧪 TESTING

### Test JSON to Excel
1. Open http://localhost:3000
2. Click "Load Sample Data"
3. Click "Convert to Excel"
4. Excel file downloads ✅

### Test Excel to JSON
1. Click "Excel to JSON" tab
2. Upload sample_data.xlsx (if you have one)
3. Or use any Excel file
4. Click "Convert & Download"
5. JSON file downloads ✅

### Test File Upload
1. Drag a file to the upload area
2. File info displays
3. Click "Convert & Download"
4. File downloads ✅

---

## 🌐 DEPLOYMENT

### Deploy to Render.com (FREE)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_REPO_URL
   git push -u origin main
   ```

2. **Deploy:**
   - Go to https://render.com
   - Sign up (free)
   - New Web Service
   - Connect GitHub repo
   - Configure:
     - **Build Command:** `npm install`
     - **Start Command:** `npm start`
   - Deploy!

### Deploy to Vercel (Works with Node.js!)

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

3. **Follow prompts** and you're live! 🎉

### Deploy to Railway.app (FREE)

1. Go to https://railway.app
2. New Project → Deploy from GitHub
3. Select repository
4. Railway auto-detects and deploys!

**Full deployment guide:** See `DEPLOYMENT.md`

---

## ⚙️ CONFIGURATION

### Environment Variables

Create `.env` file (optional):

```env
PORT=3000
NODE_ENV=production
MAX_FILE_SIZE=10485760
CLEANUP_INTERVAL=3600000
```

### Customization

**Change port:**
```javascript
// server.js line 10
const PORT = process.env.PORT || 3000;
```

**Change file size limit:**
```javascript
// server.js line 32
limits: { fileSize: 10 * 1024 * 1024 }
```

**Change cleanup interval:**
```javascript
// server.js line 81
setInterval(() => { ... }, 3600000);  // 1 hour
```

---

## 🔧 TECH STACK

### Backend
- **Express.js** - Web framework
- **Multer** - File upload handling
- **XLSX** - Excel file processing
- **UUID** - Unique filename generation
- **CORS** - Cross-origin support

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling (Flexbox, transitions)
- **Vanilla JavaScript** - Interactivity
- **Fetch API** - HTTP requests

### File Processing
- **SheetJS (xlsx)** - Excel read/write
- **JSON** - Native JavaScript parsing
- **File System** - Temporary file management

---

## 📊 FILE LIMITS

- **Maximum upload size:** 10MB
- **Supported formats:** .json, .xlsx, .xls
- **Concurrent uploads:** Handled automatically
- **Cleanup:** Automatic (1 hour old files deleted)

---

## 🛡️ SECURITY

### Implemented Security
✅ File type validation
✅ File size limits  
✅ Unique temporary filenames  
✅ Automatic file cleanup  
✅ CORS configured  
✅ Error handling  
✅ Input validation  

### Production Recommendations
- Set up HTTPS (free with Render/Vercel)
- Add rate limiting
- Implement authentication (if needed)
- Set up monitoring
- Configure proper CORS origins

---

## 🐛 TROUBLESHOOTING

### "Module not found" error
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Port already in use
```bash
# Change port in server.js
const PORT = 3001;  // Or any available port
```

### File upload not working
- Check uploads/ directory exists
- Verify file size < 10MB
- Check file type is .json, .xlsx, or .xls

### Conversion fails
- Verify JSON is valid (use jsonlint.com)
- Check Excel file isn't corrupted
- Review server logs for errors

---

## 📝 API USAGE

### Convert JSON to Excel (POST)

```javascript
fetch('http://localhost:3000/api/convert/json-to-excel', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        jsonData: '[{"name":"John","age":30}]'
    })
})
.then(res => res.blob())
.then(blob => {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'converted.xlsx';
    a.click();
});
```

### Convert File (POST)

```javascript
const formData = new FormData();
formData.append('file', fileInput.files[0]);

fetch('http://localhost:3000/api/convert/file', {
    method: 'POST',
    body: formData
})
.then(res => res.blob())
.then(blob => {
    // Handle download
});
```

---

## 🚦 STATUS CODES

| Code | Meaning |
|------|---------|
| 200 | Success |
| 400 | Bad Request (invalid input) |
| 404 | Not Found |
| 500 | Internal Server Error |

---

## 🔄 VERSION HISTORY

**v2.0.0** (Current)
- ✅ Complete Node.js implementation
- ✅ Express.js backend
- ✅ Automatic file cleanup
- ✅ Production-ready
- ✅ Works on all platforms

**v1.0.0** (Python/Django version)
- Python-based implementation
- Django framework
- Not compatible with Vercel

---

## 📚 LEARNING RESOURCES

- **Express.js:** https://expressjs.com/
- **SheetJS:** https://docs.sheetjs.com/
- **Multer:** https://github.com/expressjs/multer
- **Node.js:** https://nodejs.org/docs/

---

## 💡 TIPS

### For Beginners
1. Make sure Node.js is installed
2. Run `npm install` first
3. Start with `npm start`
4. Test locally before deploying

### For Developers
1. Use `npm run dev` for development
2. Check server logs for debugging
3. Review `server.js` for API logic
4. Customize as needed

---

## 🆘 SUPPORT

### Common Questions

**Q: Do I need a database?**
A: No! Everything works with temporary files.

**Q: Can I deploy to Vercel?**
A: Yes! Node.js works great on Vercel.

**Q: Is it free to deploy?**
A: Yes! Render, Vercel, and Railway all have free tiers.

**Q: Can I handle multiple users?**
A: Yes! Unique filenames prevent conflicts.

**Q: What's the file size limit?**
A: 10MB by default (configurable).

---

## ✅ CHECKLIST

Before starting:
- [ ] Node.js 18+ installed
- [ ] npm working
- [ ] Port 3000 available

After setup:
- [ ] Dependencies installed
- [ ] Server running
- [ ] Can access localhost:3000
- [ ] JSON to Excel works
- [ ] Excel to JSON works
- [ ] File upload works

---

## 🎉 SUCCESS!

You now have a fully functional Excel & JSON converter!

**Next steps:**
1. ✅ Test all features locally
2. ✅ Customize as needed
3. ✅ Deploy to your preferred platform
4. ✅ Share with others!

---

**Version:** 2.0.0 (Node.js)  
**Status:** ✅ Production Ready  
**Platform:** Cross-platform (Windows/Mac/Linux)  
**Deployment:** ✅ Vercel, Render, Railway compatible  
**Last Updated:** December 2024

**Enjoy your new app!** 🚀
