const express = require('express');
const multer = require('multer');
const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(express.static('public'));

// Create necessary directories
const uploadsDir = path.join(__dirname, 'uploads');
const tempDir = path.join(__dirname, 'temp');

[uploadsDir, tempDir].forEach(dir => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
});

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadsDir);
    },
    filename: (req, file, cb) => {
        const uniqueName = `${uuidv4()}-${file.originalname}`;
        cb(null, uniqueName);
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
    fileFilter: (req, file, cb) => {
        const allowedTypes = [
            'application/json',
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'application/vnd.ms-excel'
        ];
        
        if (allowedTypes.includes(file.mimetype) || 
            file.originalname.match(/\.(json|xlsx|xls)$/)) {
            cb(null, true);
        } else {
            cb(new Error('Invalid file type. Only JSON, XLSX, and XLS files are allowed.'));
        }
    }
});

// Helper function to detect file type
function detectFileType(filename) {
    const ext = path.extname(filename).toLowerCase();
    if (ext === '.json') return 'json';
    if (ext === '.xlsx' || ext === '.xls') return 'excel';
    return 'unknown';
}

// Helper function to clean up old files
function cleanupOldFiles(directory, maxAge = 3600000) { // 1 hour default
    try {
        const files = fs.readdirSync(directory);
        const now = Date.now();
        
        files.forEach(file => {
            const filePath = path.join(directory, file);
            const stats = fs.statSync(filePath);
            
            if (now - stats.mtimeMs > maxAge) {
                fs.unlinkSync(filePath);
            }
        });
    } catch (error) {
        console.error('Cleanup error:', error);
    }
}

// Cleanup old files every hour
setInterval(() => {
    cleanupOldFiles(uploadsDir);
    cleanupOldFiles(tempDir);
}, 3600000);

// Routes

// Home page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Convert JSON text to Excel
app.post('/api/convert/json-to-excel', (req, res) => {
    try {
        const { jsonData } = req.body;
        
        if (!jsonData) {
            return res.status(400).json({ error: 'No JSON data provided' });
        }

        // Parse JSON
        let data;
        try {
            data = JSON.parse(jsonData);
        } catch (error) {
            return res.status(400).json({ error: 'Invalid JSON format' });
        }

        // Convert to array if single object
        const arrayData = Array.isArray(data) ? data : [data];

        // Create workbook and worksheet
        const wb = XLSX.utils.book_new();
        const ws = XLSX.utils.json_to_sheet(arrayData);

        // Auto-size columns
        const colWidths = [];
        const range = XLSX.utils.decode_range(ws['!ref']);
        
        for (let C = range.s.c; C <= range.e.c; ++C) {
            let maxWidth = 10;
            for (let R = range.s.r; R <= range.e.r; ++R) {
                const cellAddress = XLSX.utils.encode_cell({ r: R, c: C });
                const cell = ws[cellAddress];
                if (cell && cell.v) {
                    const cellValue = cell.v.toString();
                    maxWidth = Math.max(maxWidth, cellValue.length);
                }
            }
            colWidths.push({ wch: Math.min(maxWidth + 2, 50) });
        }
        ws['!cols'] = colWidths;

        // Add worksheet to workbook
        XLSX.utils.book_append_sheet(wb, ws, 'Data');

        // Generate unique filename
        const filename = `converted_${uuidv4()}.xlsx`;
        const filepath = path.join(tempDir, filename);

        // Write file
        XLSX.writeFile(wb, filepath);

        // Send file
        res.download(filepath, 'converted.xlsx', (err) => {
            // Clean up file after download
            if (fs.existsSync(filepath)) {
                fs.unlinkSync(filepath);
            }
            if (err) {
                console.error('Download error:', err);
            }
        });

    } catch (error) {
        console.error('Conversion error:', error);
        res.status(500).json({ error: `Conversion failed: ${error.message}` });
    }
});

// Convert uploaded file
app.post('/api/convert/file', upload.single('file'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        const fileType = detectFileType(req.file.originalname);
        const filePath = req.file.path;

        if (fileType === 'json') {
            // Convert JSON to Excel
            const jsonData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
            const arrayData = Array.isArray(jsonData) ? jsonData : [jsonData];

            const wb = XLSX.utils.book_new();
            const ws = XLSX.utils.json_to_sheet(arrayData);

            // Auto-size columns
            const colWidths = [];
            const range = XLSX.utils.decode_range(ws['!ref']);
            
            for (let C = range.s.c; C <= range.e.c; ++C) {
                let maxWidth = 10;
                for (let R = range.s.r; R <= range.e.r; ++R) {
                    const cellAddress = XLSX.utils.encode_cell({ r: R, c: C });
                    const cell = ws[cellAddress];
                    if (cell && cell.v) {
                        const cellValue = cell.v.toString();
                        maxWidth = Math.max(maxWidth, cellValue.length);
                    }
                }
                colWidths.push({ wch: Math.min(maxWidth + 2, 50) });
            }
            ws['!cols'] = colWidths;

            XLSX.utils.book_append_sheet(wb, ws, 'Data');

            const outputFilename = `converted_${uuidv4()}.xlsx`;
            const outputPath = path.join(tempDir, outputFilename);
            XLSX.writeFile(wb, outputPath);

            res.download(outputPath, 'converted.xlsx', (err) => {
                // Cleanup
                if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
                if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath);
                if (err) console.error('Download error:', err);
            });

        } else if (fileType === 'excel') {
            // Convert Excel to JSON
            const workbook = XLSX.readFile(filePath);
            const sheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[sheetName];
            const jsonData = XLSX.utils.sheet_to_json(worksheet);

            const outputFilename = `converted_${uuidv4()}.json`;
            const outputPath = path.join(tempDir, outputFilename);
            fs.writeFileSync(outputPath, JSON.stringify(jsonData, null, 2));

            res.download(outputPath, 'converted.json', (err) => {
                // Cleanup
                if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
                if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath);
                if (err) console.error('Download error:', err);
            });

        } else {
            // Cleanup and error
            if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
            return res.status(400).json({ error: 'Unsupported file type' });
        }

    } catch (error) {
        console.error('File conversion error:', error);
        
        // Cleanup on error
        if (req.file && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }
        
        res.status(500).json({ error: `Conversion failed: ${error.message}` });
    }
});

// Detect file type endpoint
app.post('/api/detect', upload.single('file'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file provided' });
        }

        const fileType = detectFileType(req.file.originalname);
        
        res.json({
            file_type: fileType,
            file_name: req.file.originalname,
            file_size: req.file.size
        });

        // Cleanup
        if (fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }

    } catch (error) {
        console.error('Detection error:', error);
        
        if (req.file && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }
        
        res.status(500).json({ error: error.message });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Server is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err);
    
    if (err instanceof multer.MulterError) {
        if (err.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({ error: 'File size too large. Maximum size is 10MB.' });
        }
        return res.status(400).json({ error: err.message });
    }
    
    res.status(500).json({ error: 'Internal server error' });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Not found' });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📁 Uploads directory: ${uploadsDir}`);
    console.log(`📁 Temp directory: ${tempDir}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM received. Cleaning up...');
    cleanupOldFiles(uploadsDir, 0);
    cleanupOldFiles(tempDir, 0);
    process.exit(0);
});
