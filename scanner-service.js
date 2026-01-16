const PLANT_CLASSES = [
    'Apple___Apple_scab',
    'Apple___Black_rot',
    'Apple___Cedar_apple_rust',
    'Apple___healthy',
    'Blueberry___healthy',
    'Cherry_(including_sour)___Powdery_mildew',
    'Cherry_(including_sour)___healthy',
    'Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot',
    'Corn_(maize)___Common_rust_',
    'Corn_(maize)___Northern_Leaf_Blight',
    'Corn_(maize)___healthy',
    'Grape___Black_rot',
    'Grape___Esca_(Black_Measles)',
    'Grape___Leaf_blight_(Isariopsis_Leaf_Spot)',
    'Grape___healthy',
    'Orange___Haunglongbing_(Citrus_greening)',
    'Peach___Bacterial_spot',
    'Peach___healthy',
    'Pepper,_bell___Bacterial_spot',
    'Pepper,_bell___healthy',
    'Potato___Early_blight',
    'Potato___Late_blight',
    'Potato___healthy',
    'Raspberry___healthy',
    'Soybean___healthy',
    'Squash___Powdery_mildew',
    'Strawberry___Leaf_scorch',
    'Strawberry___healthy',
    'Tomato___Bacterial_spot',
    'Tomato___Early_blight',
    'Tomato___Late_blight',
    'Tomato___Leaf_Mold',
    'Tomato___Septoria_leaf_spot',
    'Tomato___Spider_mites Two-spotted_spider_mite',
    'Tomato___Target_Spot',
    'Tomato___Tomato_Yellow_Leaf_Curl_Virus',
    'Tomato___Tomato_mosaic_virus',
    'Tomato___healthy'
];

class PlantScanner {
    constructor() {
        this.model = null;
        this.isModelLoaded = false;
        this.stream = null;
        this.videoElement = null;
    }

    async init() {
        if (this.isModelLoaded) return;
        try {
            console.log('Loading Custom Plant Model...');

            // Show global loading indicator or log
            const btn = document.getElementById('scanBtn');
            if (btn) {
                btn.innerText = "Loading AI...";
                btn.disabled = true;
            }

            // Load the custom model from the local folder
            // FIXED: Capital 'P' based on file system check
            this.model = await tf.loadLayersModel('./Plant_model/model.json');
            this.isModelLoaded = true;
            console.log('Model loaded successfully');

            // Warm up the model
            const dummyInput = tf.zeros([1, 224, 224, 3]);
            this.model.predict(dummyInput).dispose();
            dummyInput.dispose();

            if (btn) {
                btn.innerText = "Capture";
                btn.disabled = false;
            }

        } catch (error) {
            console.error('Failed to load model:', error);
            alert('Model Loading Failed!\n\nIt seems some files are missing. Your model.json requires multiple ".bin" files (shards 1-4), but they may not be in the "Plant_model" folder.\n\nPlease check the browser console for details.');
            const btn = document.getElementById('scanBtn');
            if (btn) {
                btn.innerText = "Error Loading";
            }
        }
    }

    async startCamera() {
        const video = document.getElementById('cameraFeed');
        this.videoElement = video;

        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
            try {
                this.stream = await navigator.mediaDevices.getUserMedia({
                    video: { facingMode: 'environment' }
                });
                video.srcObject = this.stream;
                video.play();
                document.getElementById('scannerUI').style.display = 'flex';

                // Ensure model is loaded before allowing interaction
                if (!this.isModelLoaded) {
                    await this.init();
                } else {
                    // If already loaded, ensure button is ready
                    const btn = document.getElementById('scanBtn');
                    if (btn) {
                        btn.innerText = "Capture";
                        btn.disabled = false;
                    }
                }
            } catch (error) {
                console.error('Camera error:', error);
                alert('Could not access camera. Please allow permission.');
            }
        } else {
            if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
                alert('Camera not supported. \n\nReason: Browsers block camera access on insecure HTTP connections.\n\nSolution: Use HTTPS or localhost.');
            } else {
                alert('Camera not supported on this browser.');
            }
        }
    }

    stopCamera() {
        if (this.stream) {
            this.stream.getTracks().forEach(track => track.stop());
            this.stream = null;
        }
        document.getElementById('scannerUI').style.display = 'none';
        document.getElementById('scanResultCard').style.display = 'none';
    }

    async analyzeImage() {
        if (!this.model) {
            alert("AI Model is still loading. Please wait...");
            return;
        }
        if (!this.videoElement) return;

        const btn = document.getElementById('scanBtn');
        const originalText = btn.innerText;
        btn.innerText = 'Analyzing...';
        btn.disabled = true;

        try {
            // 1. Capture and Preprocess Image
            const tensor = tf.tidy(() => {
                // Get image tensor from video element
                const img = tf.browser.fromPixels(this.videoElement)
                    .resizeNearestNeighbor([224, 224]) // Resize to model input size
                    .toFloat()
                    .div(tf.scalar(255.0)) // Normalize to [0, 1]
                    .expandDims(); // Add batch dimension [1, 224, 224, 3]
                return img;
            });

            // 2. Predict
            const predictions = await this.model.predict(tensor).data();
            tensor.dispose(); // Cleanup tensor to free memory

            // 3. Find Max Probability Index
            let maxProb = 0;
            let maxIndex = 0;
            for (let i = 0; i < predictions.length; i++) {
                if (predictions[i] > maxProb) {
                    maxProb = predictions[i];
                    maxIndex = i;
                }
            }

            // 4. Map to Class Label
            const predictedLabel = PLANT_CLASSES[maxIndex];

            // 5. Determine Health Status & Clean Name
            // e.g., "Tomato___healthy" -> Name: "Tomato", Status: "Healthy"
            const parts = predictedLabel.split('___');
            const plantName = parts[0].replace(/_/g, ' ');
            const condition = parts[1] ? parts[1].replace(/_/g, ' ') : 'Unknown';

            const isHealthy = condition.toLowerCase().includes('healthy');

            this.displayResults(plantName, condition, maxProb, isHealthy);

        } catch (error) {
            console.error('Analysis failed:', error);
            alert('Could not analyze image. See console for details.');
        } finally {
            if (btn) {
                btn.innerText = "Capture";
                btn.disabled = false;
            }
        }
    }

    displayResults(name, condition, probability, isHealthy) {
        const resultCard = document.getElementById('scanResultCard');
        const nameEl = document.getElementById('scanPlantName');
        const statusEl = document.getElementById('scanHealthStatus');
        const probEl = document.getElementById('scanConfidence');

        nameEl.textContent = name;
        probEl.textContent = `Confidence: ${Math.round(probability * 100)}%`;

        if (isHealthy) {
            statusEl.innerHTML = `Status: Healthy 🌿`;
            statusEl.className = 'scan-status healthy';
        } else {
            statusEl.innerHTML = `Status: ${condition} ⚠️`;
            statusEl.className = 'scan-status sick';
        }

        resultCard.style.display = 'block';
    }
}

const plantScanner = new PlantScanner();
