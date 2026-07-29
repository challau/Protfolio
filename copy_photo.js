import fs from 'fs';
const src = '/Users/challaudaykumar/.gemini/antigravity-ide/brain/88d9c0a3-a935-4155-9999-8beac1e04399/media__1785331264833.jpg';
const dest = '/Users/challaudaykumar/Desktop/Portfolio/public/profile.jpg';
fs.copyFileSync(src, dest);
console.log('Successfully copied profile photo to', dest);
