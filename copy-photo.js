const fs = require('fs');
const path = require('path');

const source = 'C:\\Users\\JEIMEEN\\.gemini\\antigravity\\brain\\6c58c337-0a92-4104-961f-33a97ed379d6\\uploaded_image_1763999713497.jpg';
const dest = path.join(__dirname, 'public', 'jeimeen-photo.jpg');

try {
    fs.copyFileSync(source, dest);
    console.log('Photo copied successfully to:', dest);
} catch (error) {
    console.error('Error copying photo:', error.message);
}
