/* ============================================
   LibrasTradutor MVP - Gesture Database
   Banco de dados mais robusto de gestos LIBRAS
   ============================================ */

const GESTURES_DB = {
    // Saudações
    olá: {
        emoji: '👋',
        name: 'Olá',
        description: 'Mão aberta ondulando na frente do rosto',
        patterns: {
            handOpen: true,
            fingers: [true, true, true, true, true], // todos abertos
            movimento: 'horizontal',
            area: 'face_upper'
        }
    },

    // Afirmações
    sim: {
        emoji: '☑️',
        name: 'Sim',
        description: 'Cabeça/mão descendo e subindo, mão fechada ou indicador',
        patterns: {
            handOpen: false,
            fingers: [false, true, false, false, false], // apenas indicador
            movimento: 'vertical_repetido',
            area: 'middle'
        }
    },

    // Negações
    não: {
        emoji: '❌',
        name: 'Não',
        description: 'Dedo indicador movimentando de um lado a outro',
        patterns: {
            handOpen: false,
            fingers: [false, true, false, false, false], // apenas indicador
            movimento: 'horizontal_repetido',
            area: 'middle'
        }
    },

    // Emoções
    obrigado: {
        emoji: '🙏',
        name: 'Obrigado',
        description: 'Mão aberta em frente ao rosto, movendo para frente',
        patterns: {
            handOpen: true,
            fingers: [true, true, true, true, true],
            movimento: 'forward',
            area: 'face'
        }
    },

    // Pessoas
    eu: {
        emoji: '☝️',
        name: 'Eu',
        description: 'Dedo apontando para si mesmo (peito)',
        patterns: {
            handOpen: false,
            fingers: [false, true, false, false, false],
            movimento: 'none',
            area: 'chest',
            handPosition: 'pointing_down'
        }
    },

    você: {
        emoji: '👉',
        name: 'Você',
        description: 'Dedo indicador apontando para frente',
        patterns: {
            handOpen: false,
            fingers: [false, true, false, false, false],
            movimento: 'none',
            area: 'front',
            handPosition: 'pointing_forward'
        }
    },

    // Necessidades
    água: {
        emoji: '💧',
        name: 'Água',
        description: 'Movimento em W na boca descendo',
        patterns: {
            handOpen: false,
            openFingers: 2,
            movimento: 'downward_repetido',
            area: 'mouth'
        }
    },

    comida: {
        emoji: '🍽️',
        name: 'Comida',
        description: 'Mão abrindo e fechando na boca',
        patterns: {
            movimento: 'open_close_repetido',
            area: 'mouth'
        }
    },

    amor: {
        emoji: '❤️',
        name: 'Amor',
        description: 'Duas mãos cruzadas no peito',
        patterns: {
            dualHands: true,
            handPosition: 'crossed_chest',
            area: 'chest'
        }
    },

    // Tempo
    hoje: {
        emoji: '📅',
        name: 'Hoje',
        description: 'Dois dedos apontando para baixo',
        patterns: {
            openFingers: 2,
            fingers: [false, true, true, false, false],
            movimento: 'downward',
            area: 'middle'
        }
    },

    manhã: {
        emoji: '🌅',
        name: 'Manhã',
        description: 'Mão em L na frente, movendo para lado',
        patterns: {
            handOpen: false,
            fingers: [false, true, false, false, false],
            movimento: 'horizontal',
            area: 'head'
        }
    },

    // Números - padrões mais robustos
    um: {
        emoji: '1️⃣',
        name: 'Um',
        description: 'Um dedo estendido (indicador)',
        patterns: {
            openFingers: 1,
            fingers: [false, true, false, false, false],
            movimento: 'none'
        }
    },

    dois: {
        emoji: '2️⃣',
        name: 'Dois',
        description: 'Dois dedos estendidos (indicador e médio)',
        patterns: {
            openFingers: 2,
            fingers: [false, true, true, false, false],
            movimento: 'none'
        }
    },

    três: {
        emoji: '3️⃣',
        name: 'Três',
        description: 'Três dedos estendidos',
        patterns: {
            openFingers: 3,
            fingers: [false, true, true, true, false],
            movimento: 'none'
        }
    },

    quatro: {
        emoji: '4️⃣',
        name: 'Quatro',
        description: 'Quatro dedos estendidos (sem polegar)',
        patterns: {
            openFingers: 4,
            fingers: [false, true, true, true, true],
            movimento: 'none'
        }
    },

    cinco: {
        emoji: '5️⃣',
        name: 'Cinco',
        description: 'Mão totalmente aberta',
        patterns: {
            openFingers: 5,
            fingers: [true, true, true, true, true],
            movimento: 'none'
        }
    },

    // Cores
    branco: {
        emoji: '⚪',
        name: 'Branco',
        description: 'Mão aberta com dedos espalhados',
        patterns: {
            openFingers: 5,
            fingers: [true, true, true, true, true]
        }
    },

    preto: {
        emoji: '⚫',
        name: 'Preto',
        description: 'Dedos em V ou X na frente dos olhos',
        patterns: {
            openFingers: 2,
            fingers: [false, true, true, false, false],
            area: 'face_eyes'
        }
    },

    azul: {
        emoji: '🔵',
        name: 'Azul',
        description: 'Mão feita em A ou L movendo para o lado',
        patterns: {
            movement_type: 'lateral'
        }
    },

    // Ações
    correr: {
        emoji: '🏃',
        name: 'Correr',
        description: 'Dedos indicadores movendo alternadamente',
        patterns: {
            dualHands: true,
            movimento: 'alternating'
        }
    },

    parar: {
        emoji: '🛑',
        name: 'Parar',
        description: 'Duas mãos abertas em frente ao corpo',
        patterns: {
            dualHands: true,
            openFingers: 5,
            fingers: [true, true, true, true, true],
            movimento: 'none'
        }
    },

    ir: {
        emoji: '➡️',
        name: 'Ir',
        description: 'Dedos indicadores apontando para frente e movendo',
        patterns: {
            dualHands: true,
            fingers: [false, true, false, false, false],
            movimento: 'forward'
        }
    }
};

// Função para obter gesto pelo ID
function getGestureById(id) {
    return GESTURES_DB[id] || null;
}

// Função para listar todos os gestos
function getAllGestures() {
    return Object.keys(GESTURES_DB).map(id => ({
        id: id,
        ...GESTURES_DB[id]
    }));
}

// Função para encontrar gesto por padrão (melhorada)
function findGestureByPattern(pattern) {
    let bestMatch = null;
    let bestScore = 0;

    for (let [gestureId, gestureData] of Object.entries(GESTURES_DB)) {
        const score = matchPatternScore(pattern, gestureData.patterns);
        if (score > bestScore) {
            bestScore = score;
            bestMatch = { id: gestureId, ...gestureData, score };
        }
    }

    // Apenas retorna se confiança mínima de 60%
    return bestScore >= 0.6 ? bestMatch : null;
}

// Score de matching (0-1)
function matchPatternScore(detected, gesturePattern) {
    if (!detected || !gesturePattern) return 0;

    let matches = 0;
    let total = 0;

    // Comparar propriedades
    for (let key of Object.keys(gesturePattern)) {
        total++;

        if (key === 'fingers') {
            // Array de booleanos para cada dedo
            const detectedFingers = detected.fingers || [];
            const gestureFingers = gesturePattern[key];

            if (Array.isArray(gestureFingers)) {
                let fingerMatches = 0;
                for (let i = 0; i < gestureFingers.length; i++) {
                    if (detectedFingers[i] === gestureFingers[i]) {
                        fingerMatches++;
                    }
                }
                matches += fingerMatches / gestureFingers.length;
            }
        } else if (key === 'openFingers') {
            // Número de dedos abertos
            if (Math.abs(detected[key] - gesturePattern[key]) <= 1) {
                matches += 1; // Tolerância de ±1
            }
        } else {
            // Matching exato
            if (detected[key] === gesturePattern[key]) {
                matches++;
            }
        }
    }

    return total > 0 ? matches / total : 0;
}

