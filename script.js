const fileInput = document.getElementById('file-input');
const cameraBtn = document.getElementById('camera-btn');
const uploadBtn = document.getElementById('upload-btn');
const beforeImage = document.getElementById('before-image');
const afterImage = document.getElementById('after-image');
const resultStatus = document.getElementById('result-status');
const loader = document.getElementById('loader');

let originalImageFile = null;

// File select
fileInput.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (file) {
        originalImageFile = file;
        const reader = new FileReader();
        reader.onload = (e) => {
            beforeImage.src = e.target.result;
            beforeImage.style.opacity = 1;
            uploadBtn.disabled = false;
            resultStatus.textContent = 'Ready to upload...';
            afterImage.style.opacity = 0;
        };
        reader.readAsDataURL(file);
    }
});

// Camera simulate
cameraBtn.addEventListener('click', () => {
    const simulatedCameraImage = 'https://placehold.co/400x300/4CAF50/ffffff?text=Camera+Capture';
    beforeImage.src = simulatedCameraImage;
    beforeImage.style.opacity = 1;
    uploadBtn.disabled = false;
    resultStatus.textContent = 'Image captured from camera...';
    afterImage.style.opacity = 0;
});

// Upload & Predict
uploadBtn.addEventListener('click', () => {
    if (!originalImageFile && !beforeImage.src.includes('Camera+Capture')) {
        resultStatus.textContent = 'Please select an image first.';
        return;
    }

    uploadBtn.disabled = true;
    resultStatus.textContent = 'Uploading and predicting...';

    // Show loader
    loader.classList.remove('hidden');

    setTimeout(() => {
        loader.classList.add('hidden');

        // Simulated result
        const isDamaged = Math.random() > 0.5;
        const resultText = isDamaged ? "Status: Use" : "Status: Not Use";
        const resultColor = isDamaged ? "text-green-600" : "text-red-600";
        const afterImageUrl = 'https://placehold.co/400x256/ef4444/ffffff?text=Prediction+Result+Overlay';

        afterImage.src = afterImageUrl;
        afterImage.style.opacity = 1;
        resultStatus.textContent = resultText;
        resultStatus.className = `font-bold text-xl ${resultColor}`;

        uploadBtn.disabled = false;
    }, 2000);
});
