const fs = require('fs');
const path = require('path');

// Get the JSON file path from command line or use the latest one
const jsonFile = process.argv[2] || 'data/capture_1766746446123.json';

if (!fs.existsSync(jsonFile)) {
    console.log('❌ File not found:', jsonFile);
    process.exit(1);
}

const data = JSON.parse(fs.readFileSync(jsonFile, 'utf8'));

console.log('\n' + '='.repeat(80));
console.log('📋 CAPTURE DATA VIEWER');
console.log('='.repeat(80));

console.log('\n📅 TIMESTAMP:');
console.log(`   ${data.timestamp}`);

console.log('\n🍪 COOKIES:');
if (data.cookies && Object.keys(data.cookies).length > 0) {
    Object.entries(data.cookies).forEach(([key, value]) => {
        if (key.startsWith('_')) {
            console.log(`\n   ${key}:`);
            if (typeof value === 'object' && value !== null) {
                Object.entries(value).forEach(([k, v]) => {
                    console.log(`      ${k}: ${v}`);
                });
            }
        } else {
            const val = String(value).length > 70 ? String(value).substring(0, 70) + '...' : value;
            console.log(`   ${key}: ${val}`);
        }
    });
} else {
    console.log('   No cookies found');
}

console.log('\n📍 LOCATION:');
if (data.location && data.location.latitude) {
    console.log(`   Latitude: ${data.location.latitude}`);
    console.log(`   Longitude: ${data.location.longitude}`);
    console.log(`   Accuracy: ${data.location.accuracy ? data.location.accuracy.toFixed(2) + 'm' : 'unknown'}`);
    console.log(`   📍 Map Link: https://www.google.com/maps?q=${data.location.latitude},${data.location.longitude}`);
} else {
    console.log('   Location not available');
}

console.log('\n📸 PHOTO:');
if (data.photo && data.photo.filename) {
    const photoPath = path.join('uploads', data.photo.filename);
    if (fs.existsSync(photoPath)) {
        console.log(`   ✓ Photo found: ${data.photo.filename}`);
        console.log(`   Size: ${(data.photo.size / 1024).toFixed(2)} KB`);
        console.log(`   Path: ${photoPath}`);
        console.log(`   💡 Open with: start ${photoPath}`);
    } else {
        console.log(`   ✗ Photo file not found: ${photoPath}`);
    }
} else {
    console.log('   No photo captured');
}

console.log('\n🌐 BROWSER INFO:');
console.log(`   User Agent: ${data.browserInfo.userAgent}`);
console.log(`   Platform: ${data.browserInfo.platform}`);
console.log(`   Language: ${data.browserInfo.language}`);
console.log(`   Screen: ${data.browserInfo.screenWidth}x${data.browserInfo.screenHeight}`);
console.log(`   Timezone: ${data.browserInfo.timezone}`);
console.log(`   URL: ${data.browserInfo.url}`);

console.log('\n🔗 NETWORK:');
console.log(`   IP Address: ${data.ip}`);

console.log('\n' + '='.repeat(80) + '\n');

