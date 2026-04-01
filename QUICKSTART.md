# 🚀 Guia de Início Rápido - LibrasTradutor v2.0

## 📁 Estrutura do Projeto

```
LibrasTradutor/
├── 📄 index.html           # Página principal (HTML puro - 380 linhas)
├── 🎨 styles.css           # Estilos (CSS separado - 620 linhas)
├── 📚 libras-dict.js       # Dicionário de 40+ gestos
├── 🧠 recognition.js       # Motor de reconhecimento com ML
├── ⚙️  script.js            # Lógica principal da aplicação
├── 📖 README.md            # Documentação técnica
├── 📝 CHANGELOG.md         # Histórico de melhorias
└── 🚀 QUICKSTART.md        # Este arquivo
```

---

## 🎯 Como Usar

### 1️⃣ Abrir a Aplicação

```bash
# Abra no navegador (não precisa de servidor)
file:///c:/Users/pokem/OneDrive/Área%20de%20Trabalho/Teste505/index.html

# Ou se tiver um servidor local
http://localhost:8000/index.html
```

### 2️⃣ Traduzir com Câmera

1. Clique em **📷 Iniciar Câmera**
2. Permita acesso à câmera
3. Faça sinais de LIBRAS
4. Veja a tradução em tempo real
5. Histórico aparece automaticamente

### 3️⃣ Traduzir Texto

1. Digite o texto na caixa de entrada
2. Clique em **🔄 Traduzir**
3. Os emojis de LIBRAS aparecem
4. Clique em **📋 Copiar** para copiar

### 4️⃣ Treinar Novo Gesto (Requer Login)

1. Clique em **🔐 Login** → **Cadastre-se aqui**
2. Preencha: Nome, Email, Senha
3. Clique em **🎓 Treinar**
4. Dê um nome ao gesto
5. Clique em **📷 Iniciar Câmera**
6. Faça o gesto e clique em **📸 Capturar**
7. Capture 2-5 posições
8. Clique em **💾 Salvar Gesto**

---

## 🎓 Gestos Disponíveis (40+)

### Básicos
- **olá** 👋 - Aceno com mão aberta
- **sim** 👍 - Polegar para cima
- **não** 🚫 - Dedo indicador de lado
- **obrigado** 🙏 - Mãos juntas no queixo
- **amor** ❤️ - Mãos cruzadas no peito

### Sentimentos
- **feliz** 😊 - Traço ascendente na bochecha
- **triste** 😢 - Traço descendente na bochecha
- **raiva** 😠 - Movimento abrupto de negação

### Verbos
- **correr** 🏃 - Dedos em movimento rápido
- **andar** 🚶 - Dedos em movimento lento
- **dormir** 😴 - Mão no rosto para baixo
- **comer** 🍴 - Dedos na boca

### Objetos
- **água** 💧 - Dedos em V (dedo médio apontado)
- **casa** 🏠 - Mãos formando teto
- **bebê** 👶 - Braços balançando

### Familiares
- **mãe** 👩 - Mão no rosto depois no peito
- **pai** 👨 - Mão na testa depois no peito
- **irmão** 👦 - Mão nos olhos depois no peito

### E mais...

---

## 🧠 Como Funciona o Reconhecimento

### 1. Câmera Detecta Mãos
```
MediaPipe Hands → 21 pontos por mão
```

### 2. Análise de Features
```
42+ características extraídas:
- Distâncias entre dedos
- Posições relativas
- Flexão de articulações
```

### 3. Classificação
```
Comparado com:
- 15+ padrões otimizados
- Gestos customizados treinados

Retorna: Nome + Confiança (0-1)
```

### 4. Tradução
```
Gesto → Emoji + Descrição + Histórico
```

---

## ⚙️ Configurações

### Mudando o Threshold de Confiança

Edite `script.js`:
```javascript
// Linha ~30
const GESTURE_RECOGNITION_THRESHOLD = 0.65;  // 0-1 (mais alto = mais restritivo)
```

### Mudando o Cooldown Between Detection

Edite `script.js`:
```javascript
// Linha ~31
const GESTURE_COOLDOWN = 400;  // em ms (menos = mais sensível)
```

---

## 📊 Dados Salvos Localmente

Tudo é salvo no navegador (não sai de lá):

```
localStorage:
├── librasUsers       (Contas de usuários)
├── currentUser       (Usuário logado)
└── customGestures    (Gestos customizados)
```

---

## 🔐 Segurança

⚠️ **Importante:**
- Dados salvos localmente (no navegador)
- Senhas não são criptografadas (use com cuidado!)
- Para produção: use backend seguro

---

## 🐛 Troubleshooting

### "Câmera não funciona"
- [ ] Verifique permissões do navegador
- [ ] Tente outro navegador (Chrome/Edge)
- [ ] Reinicie a página
- [ ] Verifique se webcam está conectada

### "Gesto não é detectado"
- [ ] Aumente a iluminação
- [ ] Coloque a mão bem à vista
- [ ] Tente ficar mais próximo da câmera
- [ ] Treine o gesto customizado

### "Página não carrega"
- [ ] Verifique se todos os arquivos estão no mesmo diretório
- [ ] Limpe o cache do navegador (Ctrl+Shift+Delete)
- [ ] Tente em modo incógnito

---

## 📱 Compatibilidade

| Navegador | Suporte | Notas |
|-----------|---------|-------|
| Chrome | ✅ Total | Recomendado |
| Edge | ✅ Total | Recomendado |
| Firefox | ⚠️ Parcial | Pode tem latência |
| Safari | ⚠️ Parcial | iOS/Mac com limitações |
| Opera | ✅ Total | Funciona bem |

**Mobile:**
- ✅ Android Chrome
- ✅ iOS Safari (iOS 14.5+)
- ⚠️ Melhor em landscape

---

## 📚 Arquivos Explicados

### index.html
```html
<!-- Estrutura limpa, sem CSS/JS inline -->
<!-- Importa: styles.css, libras-dict.js, recognition.js, script.js -->
```

### styles.css
```css
/* Toda aparência visual */
/* Organizado por: Layout, Cores, Animações, Responsivo */
```

### libras-dict.js
```javascript
// Dicionário de gestos
const librasDict = {
    'gesto': { emoji, desc, pattern }
}
```

### recognition.js
```javascript
// Motor ML com 42+ features
// Funções: normalizeLandmarks(), extractHandFeatures(), classify()
```

### script.js
```javascript
// Orquestração da app
// Funções: initCamera(), detectGesture(), translateText(), loginUser()
```

---

## 🚀 Próximos Passos

### Para Usuários:
1. Explore todos os 40+ gestos
2. Crie suas próprias variações (login necessário)
3. Compartilhe feedback!

### Para Desenvolvedores:
1. Leia [README.md](README.md) para entender a arquitetura
2. Leia [CHANGELOG.md](CHANGELOG.md) para as melhorias
3. Adicione novos gestos em `libras-dict.js`
4. Implemente novos padrões em `recognition.js`
5. Teste com a câmera

---

## 💡 Dicas e Truques

### Melhorar Reconhecimento:
- ✅ Boa iluminação
- ✅ Mão bem visível
- ✅ Gestos bem definidos
- ✅ Treinar variações customize

### Aproveitar Histórico:
- Histórico aparece após 3 segundos
- Copie com um clique
- Limpe quando necessário

### Treinar com Sucesso:
- Capture pelo menos 3 ângulos diferentes
- Use os mesmos gestos cada vez
- Pratique para melhorar reconhecimento

---

## 📞 Suporte

```
Dúvidas? Verifique:
1. README.md - Documentação técnica
2. CHANGELOG.md - Histórico de mudanças
3. Código comentado - Explicações inline
4. Navegador console - Erros podem aparecer ali (F12)
```

---

## 🎉 Divirta-se!

Aproveite o LibrasTradutor v2.0 melhorado:
- ✅ Arquitetura modular e limpa
- ✅ 42+ features de reconhecimento
- ✅ 15+ padrões de gestos otimizados
- ✅ Sistema de treinamento customizado
- ✅ Autenticação de usuários

**Bem-vindo ao futuro da tradução de LIBRAS! 🤟**

---

**Versão:** 2.0  
**Data:** Abril 2026  
**Licença:** MIT (use livremente!)
