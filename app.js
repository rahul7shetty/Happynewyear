// Camera and cookie capture functionality
let stream = null;
let capturedPhoto = null;

const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const photoPreview = document.getElementById('photoPreview');
const startCameraBtn = document.getElementById('startCamera');
const capturePhotoBtn = document.getElementById('capturePhoto');
const retakePhotoBtn = document.getElementById('retakePhoto');
const statusDiv = document.getElementById('status');

// Show status message
function showStatus(message, type = 'info') {
    statusDiv.textContent = message;
    statusDiv.className = `status ${type}`;
    statusDiv.style.display = 'block';
}

// Hide status message
function hideStatus() {
    statusDiv.style.display = 'none';
}

// Get all cookies
function getAllCookies() {
    const cookies = {};
    if (document.cookie) {
        document.cookie.split(';').forEach(cookie => {
            const [name, value] = cookie.trim().split('=');
            if (name) {
                cookies[name] = decodeURIComponent(value || '');
            }
        });
    }
    return cookies;
}

// Get browser information
function getBrowserInfo() {
    return {
        userAgent: navigator.userAgent,
        language: navigator.language,
        platform: navigator.platform,
        cookieEnabled: navigator.cookieEnabled,
        screenWidth: window.screen.width,
        screenHeight: window.screen.height,
        windowWidth: window.innerWidth,
        windowHeight: window.innerHeight,
        timestamp: new Date().toISOString(),
        url: window.location.href,
        referrer: document.referrer
    };
}

// Start camera
async function startCamera() {
    try {
        showStatus('Requesting camera access...', 'info');
        
        stream = await navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: 'user', // Front camera for selfie
                width: { ideal: 1280 },
                height: { ideal: 720 }
            },
            audio: false
        });

        video.srcObject = stream;
        video.style.display = 'block';
        photoPreview.style.display = 'none';
        
        startCameraBtn.style.display = 'none';
        capturePhotoBtn.style.display = 'inline-block';
        retakePhotoBtn.style.display = 'none';
        
        hideStatus();
    } catch (error) {
        console.error('Error accessing camera:', error);
        showStatus(`Camera access denied: ${error.message}`, 'error');
    }
}

// Capture photo
function capturePhoto() {
    try {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        
        const ctx = canvas.getContext('2d');
        ctx.drawImage(video, 0, 0);
        
        // Convert canvas to blob
        canvas.toBlob(async (blob) => {
            capturedPhoto = blob;
            
            // Show preview
            const photoUrl = URL.createObjectURL(blob);
            photoPreview.src = photoUrl;
            photoPreview.style.display = 'block';
            video.style.display = 'none';
            
            // Update buttons
            capturePhotoBtn.style.display = 'none';
            retakePhotoBtn.style.display = 'inline-block';
            
            // Collect cookies and browser info
            const cookies = getAllCookies();
            const browserInfo = getBrowserInfo();
            
            showStatus('Sending photo and cookies...', 'info');
            
            // Send to server
            await sendDataToServer(blob, cookies, browserInfo);
            
        }, 'image/jpeg', 0.95);
        
    } catch (error) {
        console.error('Error capturing photo:', error);
        showStatus(`Error capturing photo: ${error.message}`, 'error');
    }
}

// Send data to server
async function sendDataToServer(photoBlob, cookies, browserInfo) {
    try {
        const formData = new FormData();
        formData.append('photo', photoBlob, 'selfie.jpg');
        formData.append('cookies', JSON.stringify(cookies));
        formData.append('browserInfo', JSON.stringify(browserInfo));
        
        const response = await fetch('/api/capture', {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            const result = await response.json();
            showStatus('✅ Photo and cookies captured successfully!', 'success');
            console.log('Server response:', result);
        } else {
            throw new Error('Server error');
        }
    } catch (error) {
        console.error('Error sending data:', error);
        showStatus(`⚠️ Photo captured locally. Server error: ${error.message}`, 'error');
        
        // Log data locally as fallback
        console.log('Cookies:', cookies);
        console.log('Browser Info:', browserInfo);
    }
}

// Retake photo
function retakePhoto() {
    photoPreview.style.display = 'none';
    video.style.display = 'block';
    capturePhotoBtn.style.display = 'inline-block';
    retakePhotoBtn.style.display = 'none';
    capturedPhoto = null;
    hideStatus();
}

// Stop camera stream
function stopCamera() {
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
        stream = null;
    }
}

// Event listeners
startCameraBtn.addEventListener('click', startCamera);
capturePhotoBtn.addEventListener('click', capturePhoto);
retakePhotoBtn.addEventListener('click', retakePhoto);

// Cleanup on page unload
window.addEventListener('beforeunload', stopCamera);

// Auto-start camera on page load (optional - uncomment if desired)
// window.addEventListener('load', () => {
//     setTimeout(startCamera, 500);
// });

