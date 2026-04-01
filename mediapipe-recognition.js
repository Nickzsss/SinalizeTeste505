/* ============================================
   LibrasTradutor MVP - MediaPipe Recognition
   ============================================ */

class GestureRecognizer {
    constructor() {
        this.hands = null;
        this.camera = null;
        this.canvas = null;
        this.canvasCtx = null;
        this.videoElement = null;
        this.videoStream = null;
        this.lastGesture = null;
        this.lastDetectionTime = 0;
        this.detectionCooldown = 1000; // ms - wait before detecting new gesture
        this.confidence = 0;
        this.isRunning = false;
        this.mediapiReady = false;
        
        console.log('🔧 GestureRecognizer criado (MediaPipe não inicializado ainda)');
    }

    async initMediaPipe() {
        return new Promise((resolve, reject) => {
            console.log('⏳ Aguardando MediaPipe carregar...');
            
            // Aguardar MediaPipe ser carregado
            const waitForMediaPipe = setInterval(() => {
                if (typeof window.Hands !== 'undefined' && typeof window.Camera !== 'undefined') {
                    clearInterval(waitForMediaPipe);
                    try {
                        this._setupMediaPipe();
                        resolve();
                    } catch (error) {
                        reject(error);
                    }
                }
            }, 100);
            
            // Timeout após 10 segundos
            setTimeout(() => {
                clearInterval(waitForMediaPipe);
                reject(new Error('⏱️ Timeout: MediaPipe não carregou. Recarregue a página.'));
            }, 10000);
        });
    }
    
    _setupMediaPipe() {
        try {
            const Hands = window.Hands;
            
            if (!Hands) {
                throw new Error('window.Hands não está disponível');
            }
            
            console.log('🔨 Configurando Hands...');
            
            this.hands = new Hands({
                locateFile: (file) => {
                    return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
                }
            });

            this.hands.setOptions({
                maxNumHands: 2,  // ✅ Detectar 2 mãos
                modelComplexity: 1,  // 1 = mais preciso (antes era 0)
                minDetectionConfidence: 0.7,  // Mais rigoroso
                minTrackingConfidence: 0.7
            });

            // Setup callback
            this.hands.onResults((results) => this.onResults(results));
            
            this.mediapiReady = true;
            console.log('✅ MediaPipe inicializado com sucesso (2 mãos ativadas)');
        } catch (error) {
            console.error('❌ Erro ao configurar MediaPipe:', error);
            throw error;
        }
    }

    async start(videoElement, canvasElement) {
        // Validate video element
        if (!videoElement) {
            throw new Error('Elemento de vídeo não encontrado.');
        }
        
        // Initialize MediaPipe if not done yet
        if (!this.hands) {
            console.log('⏳ Inicializando MediaPipe na primeira utilização...');
            await this.initMediaPipe();
        }
        
        // Validate MediaPipe is loaded
        if (!this.hands) {
            throw new Error('❌ Falha ao inicializar MediaPipe. Recarregue a página.');
        }
        
        this.canvas = canvasElement;
        this.canvasCtx = canvasElement.getContext('2d');
        this.isRunning = true;
        this.videoElement = videoElement;

        try {
            console.log('📷 Inicializando câmera com getUserMedia...');
            
            // Get camera stream using getUserMedia
            const stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    facingMode: 'user',
                    width: { ideal: 1280 },
                    height: { ideal: 720 }
                },
                audio: false
            });
            
            this.videoStream = stream;
            videoElement.srcObject = stream;
            
            // Wait for video to be ready
            await new Promise((resolve) => {
                videoElement.onloadedmetadata = () => {
                    videoElement.play();
                    resolve();
                };
            });
            
            console.log('✅ Câmera inicializada, iniciando loop de detecção...');
            
            // Start detection loop
            this._startDetectionLoop();
            
        } catch (error) {
            this.isRunning = false;
            console.error('❌ Erro ao inicializar câmera:', error);
            throw error;
        }
    }
    
    _startDetectionLoop() {
        const detectFrame = async () => {
            if (this.isRunning && this.hands && this.videoElement) {
                try {
                    await this.hands.send({ image: this.videoElement });
                } catch (error) {
                    console.error('Erro em detection loop:', error);
                }
            }
            
            if (this.isRunning) {
                requestAnimationFrame(detectFrame);
            }
        };
        
        detectFrame();
    }

    stop() {
        console.log('⏹️ Parando câmera e detecção...');
        this.isRunning = false;
        
        // Stop video stream
        if (this.videoStream) {
            this.videoStream.getTracks().forEach(track => {
                track.stop();
                console.log('📹 Track de vídeo parado');
            });
            this.videoStream = null;
        }
        
        // Clear video element
        if (this.videoElement) {
            this.videoElement.srcObject = null;
        }
        
        if (this.camera) {
            this.camera.stop();
        }
        
        console.log('✅ Câmera parada');
    }

    onResults(results) {
        if (!this.canvas) return;

        // Clear canvas
        this.canvas.width = this.canvas.offsetWidth;
        this.canvas.height = this.canvas.offsetHeight;
        this.canvasCtx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw hand landmarks
        if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
            // Processar MÚLTIPLAS mãos
            for (let i = 0; i < results.multiHandLandmarks.length; i++) {
                const landmarks = results.multiHandLandmarks[i];
                const handedness = results.multiHandedness[i];
                
                this.drawLandmarks(landmarks, i, handedness);
                
                // Detectar gesto apenas da primeira mão por enquanto
                if (i === 0) {
                    this.detectGesture(landmarks);
                }
            }
            
            console.log(`📊 Mãos detectadas: ${results.multiHandLandmarks.length}`);
        } else {
            // No hand detected
            this.resetGesture();
        }
    }

    drawLandmarks(landmarks, handIndex = 0, handedness = null) {
        const canvasWidth = this.canvas.width;
        const canvasHeight = this.canvas.height;

        // Cores diferentes para cada mão
        const colors = ['#667eea', '#f093fb'];
        const color = colors[handIndex % colors.length];

        // Draw connections
        const connections = [
            [0, 1], [1, 2], [2, 3], [3, 4], // thumb
            [0, 5], [5, 6], [6, 7], [7, 8], // index
            [0, 9], [9, 10], [10, 11], [11, 12], // middle
            [0, 13], [13, 14], [14, 15], [15, 16], // ring
            [0, 17], [17, 18], [18, 19], [19, 20] // pinky
        ];

        this.canvasCtx.strokeStyle = color;
        this.canvasCtx.lineWidth = 2;

        for (let connection of connections) {
            const [start, end] = connection;
            const p1 = landmarks[start];
            const p2 = landmarks[end];

            const x1 = p1.x * canvasWidth;
            const y1 = p1.y * canvasHeight;
            const x2 = p2.x * canvasWidth;
            const y2 = p2.y * canvasHeight;

            this.canvasCtx.beginPath();
            this.canvasCtx.moveTo(x1, y1);
            this.canvasCtx.lineTo(x2, y2);
            this.canvasCtx.stroke();
        }

        // Draw joints
        this.canvasCtx.fillStyle = color;
        for (let landmark of landmarks) {
            const x = landmark.x * canvasWidth;
            const y = landmark.y * canvasHeight;

            this.canvasCtx.beginPath();
            this.canvasCtx.arc(x, y, 4, 0, 2 * Math.PI);
            this.canvasCtx.fill();
        }
        
        // Label da mão
        if (handedness) {
            const firstLandmark = landmarks[0];
            const x = firstLandmark.x * canvasWidth;
            const y = firstLandmark.y * canvasHeight - 20;
            
            this.canvasCtx.fillStyle = color;
            this.canvasCtx.font = 'bold 14px Arial';
            this.canvasCtx.fillText(handedness.label, x, y);
        }
    }

    detectGesture(landmarks) {
        const now = Date.now();
        
        // Cooldown check
        if (now - this.lastDetectionTime < this.detectionCooldown) {
            return;
        }

        // Extract features from landmarks
        const features = this.extractFeatures(landmarks);
        
        // Simple gesture matching
        const detectedGesture = this.matchGesture(features);
        
        if (detectedGesture) {
            this.lastGesture = detectedGesture;
            this.lastDetectionTime = now;
            this.confidence = features.confidence;
            
            if (window.onGestureDetected) {
                window.onGestureDetected(detectedGesture, this.confidence);
            }
        }
    }

    extractFeatures(landmarks) {
        // Hand center
        let centerX = 0, centerY = 0;
        for (let mark of landmarks) {
            centerX += mark.x;
            centerY += mark.y;
        }
        centerX /= landmarks.length;
        centerY /= landmarks.length;

        // Thumb, Index, Middle, Ring, Pinky tips
        const thumbTip = landmarks[4];
        const indexTip = landmarks[8];
        const middleTip = landmarks[12];
        const ringTip = landmarks[16];
        const pinkyTip = landmarks[20];

        // Check which fingers are open (above palm)
        const palmBase = landmarks[0];
        
        const thumbOpen = thumbTip.y < palmBase.y - 0.1;
        const indexOpen = indexTip.y < palmBase.y - 0.1;
        const middleOpen = middleTip.y < palmBase.y - 0.1;
        const ringOpen = ringTip.y < palmBase.y - 0.1;
        const pinkyOpen = pinkyTip.y < palmBase.y - 0.1;

        // Count open fingers
        const openFingers = [thumbOpen, indexOpen, middleOpen, ringOpen, pinkyOpen].filter(f => f).length;
        
        // Calculate hand size
        const handSize = Math.sqrt(
            Math.pow(thumbTip.x - pinkyTip.x, 2) + 
            Math.pow(thumbTip.y - pinkyTip.y, 2)
        );

        // Hand position
        const area = centerY < 0.3 ? 'face' : (centerY > 0.7 ? 'lower' : 'middle');

        return {
            openFingers: openFingers,
            thumbOpen: thumbOpen,
            indexOpen: indexOpen,
            middleOpen: middleOpen,
            ringOpen: ringOpen,
            pinkyOpen: pinkyOpen,
            handSize: handSize,
            area: area,
            centerX: centerX,
            centerY: centerY,
            confidence: 0.7 + (openFingers * 0.05) // Simple confidence calc
        };
    }

    matchGesture(features) {
        // Match by number of open fingers
        const openCount = features.openFingers;

        if (openCount === 5) return getGestureById('cinco');
        if (openCount === 4) return getGestureById('quatro');
        if (openCount === 3) return getGestureById('três');
        if (openCount === 2) return getGestureById('dois');
        if (openCount === 1) return getGestureById('um');
        
        // All closed - no match
        return null;
    }

    resetGesture() {
        // Optional: reset on no detection
    }

    getLastGesture() {
        return this.lastGesture;
    }

    getConfidence() {
        return this.confidence;
    }
}

// Global instance
let gestureRecognizer = null;

function initRecognizer() {
    if (!gestureRecognizer) {
        console.log('🔧 Criando instância de GestureRecognizer...');
        gestureRecognizer = new GestureRecognizer();
        console.log('✅ GestureRecognizer criado (MediaPipe será inicializado sob demanda)');
    }
    return gestureRecognizer;
}

function getRecognizer() {
    if (!gestureRecognizer) {
        initRecognizer();
    }
    return gestureRecognizer;
}

// Criar instância assim que possível
if (document.readyState === 'loading') {
    console.log('📄 Aguardando DOM carregado...');
    document.addEventListener('DOMContentLoaded', () => {
        console.log('✅ DOM carregado, criando GestureRecognizer');
        initRecognizer();
    });
} else {
    console.log('✅ DOM já carregado, criando GestureRecognizer');
    initRecognizer();
}
