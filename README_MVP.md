# LibrasTradutor MVP 🤟

**Mínimo, Viável, Funcional** - Uma aplicação de tradução de LIBRAS usando MediaPipe Hands

## 🎯 O que é MVP?

**MVP** = Minimal Viable Product (Produto Viável Mínimo)

- ✅ **Mínimo**: Apenas funcionalidades essenciais
- ✅ **Viável**: Funciona sem dependências complexas  
- ✅ **Funcional**: Reconhece gestos reais de LIBRAS

## 🚀 Funcionalidades

### 1. Reconhecimento de Gestos via Câmera
- Ativa a câmera do seu dispositivo
- Detecta 21 pontos da mão em tempo real (MediaPipe)
- Mostra visualização dos pontos e conexões
- Reconhece formatos básicos de mão:
  - **Um dedo**: ☝️ (Número 1)
  - **Dois dedos**: ✌️ (Número 2)
  - **Três dedos**: 🖐️ (Número 3)
  - **Quatro dedos**: 🤟 (Número 4)
  - **Cinco dedos**: ✋ (Número 5)

### 2. Histórico de Gestos
- Registra todos os gestos detectados
- Mostra timestamp e confiança
- Mantém os últimos 10 gestos

### 3. Tradução de Texto
- Digite palavras em português
- Converte para gestos LIBRAS
- Suporta: números, saudações, emoções, necessidades

## 📋 Arquivos do Projeto

```
index.html                   - Interface (HTML limpo)
styles.css                   - Estilos (CSS essencial)
gestures-db.js              - Banco de dados de gestos LIBRAS (15+ gestos)
mediapipe-recognition.js    - Integração com MediaPipe Hands
app.js                       - Lógica principal da aplicação
```

## 🔧 Como Usar

### 1. Abrir a Aplicação
Abra o arquivo `index.html` em um navegador moderno (Chrome, Firefox, Edge)

### 2. Ativar Câmera
- Clique em "📷 Iniciar Câmera"
- Permita acesso à câmera quando solicitado
- Você verá a visualização do seu gesto em tempo real

### 3. Fazer Gestos
Coloque sua mão na frente da câmera:
- Abra todos os dedos para "Cinco" (5)
- Feche alguns dedos para "Um", "Dois", "Três", "Quatro"

### 4. Traduzir Texto
- Escreva palavras em português no campo de texto
- Clique em "🔄 Traduzir"
- Veja os gestos LIBRAS correspondentes

## 📊 Gestos Reconhecidos (MVP)

| Gesto | Emoji | Comando |
|-------|-------|---------|
| Um | 1️⃣ | 1 dedo |
| Dois | 2️⃣ | 2 dedos |
| Três | 3️⃣ | 3 dedos |
| Quatro | 4️⃣ | 4 dedos |
| Cinco | 5️⃣ | 5 dedos |
| Olá | 👋 | mão aberta lado a lado |
| Sim | ☑️ | mão balançando |
| Não | ❌ | dedo movimentando |

## 🔌 Tecnologias

- **MediaPipe Hands**: Detecção de 21 pontos da mão
- **HTML5 Canvas**: Renderização dos pontos
- **Camera API**: Acesso à câmera do dispositivo
- **localStorage**: Persistência de histórico
- **Vanilla JavaScript**: Sem dependências externas (exceto MediaPipe)

## ⚙️ Configuração

### Ajustar Sensibilidade
Em `mediapipe-recognition.js`, linha ~44:

```javascript
this.hands.setOptions({
    maxNumHands: 1,
    modelComplexity: 0,      // 0 = rápido, 1 = preciso
    minDetectionConfidence: 0.5,   // 0-1 (aumenta = mais rigoroso)
    minTrackingConfidence: 0.5     // 0-1
});
```

### Alterar Cooldown
Em `mediapipe-recognition.js`, linha ~16:

```javascript
this.detectionCooldown = 1000; // ms entre detecções
```

## 📱 Compatibilidade

- ✅ Desktop (Chrome, Firefox, Edge, Safari)
- ✅ Mobile (Chrome Android, Safari iOS)
- ❌ Requer câmera
- ❌ Requer HTTPS (exceto localhost)

## 🎓 Próximos Passos

Para expandir o MVP:

1. **Adicionar mais gestos**: Edite `gestures-db.js`
2. **Melhorar reconhecimento**: Implemente pattern matching mais avançado
3. **Tradução bidirecional**: Gesto → Texto
4. **Treino personalizado**: Salvar novos gestos do usuário
5. **Integração com API**: Conectar a serviços de tradução

## 🐛 Troubleshooting

**"Câmera não funciona"**
- Verifique permissões no navegador
- Use HTTPS (exceto localhost)
- Teste outro navegador

**"Nenhum gesto detectado"**
- Coloque melhor iluminação
- Aumente o tamanho da mão na câmera
- Minimize as variações de iluminação de fundo

**"Gesto reconhecido incorretamente"**
- Faça o gesto mais lentamente
- Aguarde 1 segundo entre gestos
- Mantenha a mão estável

## 📄 Licença

Código aberto para fins educacionais

## 🤝 Suporte

Para reportar problemas ou sugerir melhorias, consulte o desenvolvedor.

---

**LibrasTradutor MVP** - Traduzindo gestos, quebrando barreiras 🤟
