/* ============================================
   LibrasTradutor MVP - Main Application
   ============================================ */

// State
const state = {
    isRunning: false,
    gestureHistory: [],
    maxHistoryItems: 10,
    sessionId: null,
    serverUrl: 'http://localhost:3000'
};

// Elements
let elements = {};

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    initElements();
    attachEventListeners();
    attachGestureCallback();  // Setup gesture callback AFTER functions defined
    loadHistory();
});

function initElements() {
    elements = {
        btnStart: document.getElementById('btnStart'),
        btnStop: document.getElementById('btnStop'),
        btnClear: document.getElementById('btnClear'),
        btnTranslate: document.getElementById('btnTranslate'),
        videoElement: document.getElementById('videoElement'),
        canvas: document.getElementById('canvas'),
        gestureName: document.getElementById('gestureName'),
        gestureConfidence: document.getElementById('gestureConfidence'),
        historyContainer: document.getElementById('historyContainer'),
        currentGesture: document.getElementById('currentGesture'),
        inputText: document.getElementById('inputText'),
        outputSection: document.getElementById('outputSection'),
        translationOutput: document.getElementById('translationOutput'),
        messageBox: document.getElementById('messageBox')
    };
}

function attachEventListeners() {
    elements.btnStart.addEventListener('click', startCamera);
    elements.btnStop.addEventListener('click', stopCamera);
    elements.btnClear.addEventListener('click', clearHistory);
    elements.btnTranslate.addEventListener('click', translateText);
    
    // Check browser support on load
    checkBrowserSupport();
}

// ==================== GESTURE DETECTION ====================

function onGestureDetected(gesture, confidence) {
    // Update current gesture display
    const emoji = gesture.emoji || '-';
    const name = gesture.name || '-';
    const description = gesture.description || '-';
    const confidencePercent = Math.round(confidence * 100);
    
    elements.gestureName.textContent = name;
    elements.gestureConfidence.textContent = confidencePercent + '%';
    
    // Update current display
    elements.currentGesture.innerHTML = `
        <div class="emoji">${emoji}</div>
        <div class="info">
            <div class="name">${name}</div>
            <div class="description">${description}</div>
        </div>
    `;
    
    // Add to history
    addToHistory(gesture, confidence);
    
    // Register gesture in server database
    registerGestureInServer(gesture, confidence);
}

async function registerGestureInServer(gesture, confidence) {
    if (!state.sessionId) return;
    
    try {
        const response = await fetch(`${state.serverUrl}/api/gestos`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                nome: gesture.name,
                emoji: gesture.emoji,
                confianca: confidence,
                features: gesture.pattern || {},
                sessao: state.sessionId
            })
        });
        
        if (!response.ok) {
            console.warn('⚠️ Erro ao salvar gesto no servidor:', response.statusText);
        } else {
            console.log('✅ Gesto salvo em SQLite:', gesture.name);
        }
    } catch (error) {
        console.warn('⚠️ Servidor não disponível:', error.message);
        // Falha silenciosa - não interrompe o app
    }
}

// Attach callback AFTER function is defined
function attachGestureCallback() {
    window.onGestureDetected = onGestureDetected;
}

// ==================== PERMISSION CHECKS ====================

function checkBrowserSupport() {
    // Check if getUserMedia is supported
    const hasGetUserMedia = () => {
        return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
    };
    
    if (!hasGetUserMedia()) {
        console.error('❌ getUserMedia não suportado');
        showMessage('⚠️ Seu navegador não suporta acesso à câmera. Use Chrome, Firefox, Safari ou Edge.', 'error');
        elements.btnStart.disabled = true;
        return false;
    }
    
    // MediaPipe será carregado sob demanda na primeira utilização
    console.log('✅ Browser suporta acesso à câmera');
    return true;
}

async function requestCameraPermissions() {
    try {
        // First, check if permission was already granted
        if (navigator.permissions && navigator.permissions.query) {
            const permissionStatus = await navigator.permissions.query({ name: 'camera' });
            
            if (permissionStatus.state === 'denied') {
                showMessage('❌ Permissão de câmera foi negada. Vá em Configurações > Permissões e ative a câmera.', 'error');
                return false;
            }
            
            if (permissionStatus.state === 'granted') {
                return true;
            }
        }
        
        // Request camera access
        await navigator.mediaDevices.getUserMedia({ 
            video: { 
                facingMode: 'user',
                width: { ideal: 1280 },
                height: { ideal: 720 }
            },
            audio: false
        });
        
        return true;
        
    } catch (error) {
        handleCameraError(error);
        return false;
    }
}

// ==================== CAMERA ERROR HANDLER ====================

function handleCameraError(error) {
    console.error('Erro de câmera:', error.name, error.message);
    
    let mensagem = '';
    
    switch (error.name) {
        case 'NotAllowedError':
        case 'PermissionDeniedError':
            mensagem = '❌ Permissão de câmera foi NEGADA.\n\n📍 Como permitir:\n1. Clique no 🔒 na barra de endereço\n2. Encontre "Câmera"\n3. Selecione "Permitir"\n4. Recarregue a página';
            break;
        case 'NotFoundError':
        case 'DevicesNotFoundError':
            mensagem = '❌ Nenhuma câmera foi encontrada no seu dispositivo.';
            break;
        case 'NotReadableError':
        case 'TrackStartError':
            mensagem = '❌ A câmera está sendo usada por outro aplicativo.\n\nFeche outros programas que usam câmera.';
            break;
        case 'TypeError':
            mensagem = '❌ Erro ao acessar a câmera. Verifique se HTTPS está sendo usado (exceto localhost).';
            break;
        case 'AbortError':
            mensagem = '❌ O acesso à câmera foi cancelado.';
            break;
        default:
            mensagem = `❌ Erro: ${error.message || 'Erro desconhecido ao acessar câmera'}`;
    }
    
    showMessage(mensagem, 'error');
}

// ==================== CAMERA FUNCTIONS ====================

async function startCamera() {
    try {
        // Validate browser support
        if (!checkBrowserSupport()) {
            return;
        }
        
        showMessage('🔐 Solicitando acesso à câmera...', 'info');
        
        // Request camera permissions
        const permissionsGranted = await requestCameraPermissions();
        if (!permissionsGranted) {
            return;
        }
        
        // Initialize server session
        await initializeServerSession();
        
        showMessage('⏳ Inicializando câmera...', 'info');
        
        const recognizer = getRecognizer();
        await recognizer.start(elements.videoElement, elements.canvas);
        
        state.isRunning = true;
        elements.btnStart.disabled = true;
        elements.btnStop.disabled = false;
        elements.btnClear.disabled = false;
        
        showMessage('✅ Câmera iniciada! Faça gestos de LIBRAS', 'success');
    } catch (error) {
        console.error('Erro ao iniciar câmera:', error);
        handleCameraError(error);
        
        // Reset UI
        state.isRunning = false;
        elements.btnStart.disabled = false;
        elements.btnStop.disabled = true;
        elements.btnClear.disabled = true;
    }
}

async function initializeServerSession() {
    try {
        // Generate unique session ID
        state.sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        
        // Try to register session in server
        const response = await fetch(`${state.serverUrl}/api/sessoes`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                sessao_id: state.sessionId,
                timestamp: new Date().toISOString()
            })
        });
        
        if (response.ok) {
            console.log('✅ Sessão criada no servidor:', state.sessionId);
        } else {
            console.warn('⚠️ Erro ao criar sessão:', response.statusText);
            // Continua mesmo se falhar - usa sessionId local
        }
    } catch (error) {
        console.warn('⚠️ Servidor não disponível:', error.message);
        // Continua mesmo se falhar - usa sessionId local
    }
}

function stopCamera() {
    try {
        const recognizer = getRecognizer();
        recognizer.stop();
        
        state.isRunning = false;
        elements.btnStart.disabled = false;
        elements.btnStop.disabled = true;
        elements.btnClear.disabled = true;
        
        // Clear canvas
        const ctx = elements.canvas.getContext('2d');
        ctx.clearRect(0, 0, elements.canvas.width, elements.canvas.height);
        
        showMessage('Câmera parada', 'info');
    } catch (error) {
        console.error('Erro ao parar câmera:', error);
        showMessage('Erro ao parar câmera', 'error');
    }
}

function addToHistory(gesture, confidence) {
    const timestamp = new Date().toLocaleTimeString();
    const historyItem = {
        gesture: gesture.name,
        emoji: gesture.emoji,
        confidence: Math.round(confidence * 100),
        time: timestamp
    };
    
    state.gestureHistory.unshift(historyItem);
    
    // Keep only last N items
    if (state.gestureHistory.length > state.maxHistoryItems) {
        state.gestureHistory.pop();
    }
    
    updateHistoryDisplay();
    saveHistory();
}

function updateHistoryDisplay() {
    if (state.gestureHistory.length === 0) {
        elements.historyContainer.innerHTML = '<p class="empty-state">Nenhum gesto detectado ainda...</p>';
        return;
    }
    
    const historyHTML = state.gestureHistory
        .map(item => `
            <div class="history-item">
                <span class="emoji">${item.emoji}</span>
                <span><strong>${item.gesture}</strong> (${item.confidence}%)</span>
                <span class="time">${item.time}</span>
            </div>
        `)
        .join('');
    
    elements.historyContainer.innerHTML = historyHTML;
}

function clearHistory() {
    if (state.gestureHistory.length === 0) {
        showMessage('Histórico já está vazio', 'info');
        return;
    }
    
    state.gestureHistory = [];
    updateHistoryDisplay();
    saveHistory();
    showMessage('Histórico limpo', 'success');
}

// ==================== TEXT TRANSLATION ====================

function translateText() {
    const text = elements.inputText.value.trim();
    
    if (!text) {
        showMessage('Digite um texto para traduzir', 'error');
        return;
    }
    
    if (text.length > 500) {
        showMessage('Texto muito longo (máximo 500 caracteres)', 'error');
        return;
    }
    
    try {
        // Simple translation: convert words to gestures with emojis
        const words = text.toLowerCase().split(/\s+/);
        const translatedGestures = words
            .map(word => translateWord(word))
            .filter(g => g !== null);
        
        if (translatedGestures.length === 0) {
            showMessage('Nenhuma palavra foi traduzida. Tente outras palavras.', 'info');
            elements.outputSection.style.display = 'none';
            return;
        }
        
        // Display result
        const gesturesHTML = translatedGestures
            .map((g, i) => `
                <div class="gesture-card" title="${g.name}">
                    <div class="gesture-emoji">${g.emoji}</div>
                    <div class="gesture-label">${g.name}</div>
                </div>
            `)
            .join('');
        
        elements.translationOutput.innerHTML = gesturesHTML;
        elements.outputSection.style.display = 'block';
        
        showMessage('Tradução concluída!', 'success');
        
    } catch (error) {
        console.error('Erro na tradução:', error);
        showMessage('Erro ao traduzir texto', 'error');
    }
}

function translateWord(word) {
    // Simple word-to-gesture mapping
    const translations = {
        'olá': 'olá',
        'oi': 'olá',
        'sim': 'sim',
        'não': 'não',
        'obrigado': 'obrigado',
        'obrigada': 'obrigado',
        'água': 'água',
        'comida': 'comida',
        'hoje': 'hoje',
        'você': 'você',
        'tu': 'você',
        'eu': 'eu',
        'meu': 'eu',
        'minha': 'eu',
        'um': 'um',
        '1': 'um',
        'dois': 'dois',
        '2': 'dois',
        'três': 'três',
        '3': 'três',
        'quatro': 'quatro',
        '4': 'quatro',
        'cinco': 'cinco',
        '5': 'cinco'
    };
    
    const gestureId = translations[word];
    return gestureId ? getGestureById(gestureId) : null;
}

// ==================== UI UTILITIES ====================

function showMessage(text, type = 'info') {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = text;
    
    elements.messageBox.appendChild(messageDiv);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

// ==================== PERSISTENCE ====================

function saveHistory() {
    try {
        localStorage.setItem('gestureHistory', JSON.stringify(state.gestureHistory));
    } catch (error) {
        console.error('Erro ao salvar histórico:', error);
    }
}

function loadHistory() {
    try {
        const saved = localStorage.getItem('gestureHistory');
        if (saved) {
            state.gestureHistory = JSON.parse(saved);
            updateHistoryDisplay();
        }
    } catch (error) {
        console.error('Erro ao carregar histórico:', error);
    }
}

// ==================== INITIALIZATION ====================

// Initialize recognizer when page loads
window.addEventListener('load', () => {
    // Recognizer will be initialized on first camera start
    const recognizer = initRecognizer();
    console.log('📱 LibrasTradutor MVP - Pronto!');
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    const recognizer = getRecognizer();
    if (recognizer) {
        recognizer.stop();
    }
});
