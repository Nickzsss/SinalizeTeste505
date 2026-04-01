# 🔧 Diagnostico de Inicialização - LibrasTradutor

## ✅ Problemas Encontrados e Corrigidos

### Problema 1: Scripts `async` não garantem ordem de carregamento
- **Antes**: `<script async src="..."></script>` 
- **Depois**: `<script src="..."></script>`
- **Por quê**: Sem `async`, os scripts carregam **em ordem sequencial**, garantindo que MediaPipe está pronto

### Problema 2: MediaPipe inicializado muito cedo
- **Antes**: `GestureRecognizer` tentava usar `window.Hands` no constructor (antes de estar pronto)
- **Depois**: MediaPipe é inicializado **sob demanda** na primeira utilização
- **Por quê**: Garante que `window.Hands` e `window.Camera` já existem

### Problema 3: Sem aguardar MediaPipe carregar
- **Antes**: Código assumia que MediaPipe estava pronto
- **Depois**: Sistema aguarda até 10 segundos por MediaPipe estar disponível
- **Por quê**: Previne erro quando MediaPipe ainda está carregando

---

## 🔍 Como Verificar se Está Funcionando

### 1. Abrir o DevTools (F12)
- Clique em **F12** ou **Ctrl+Shift+I** no navegador
- Vá para a aba **"Console"**

### 2. Você verá Logs Detalhados

**Se tudo OK:**
```
📄 Aguardando DOM carregado...
✅ DOM carregado, criando GestureRecognizer
🔧 GestureRecognizer criado (MediaPipe será inicializado sob demanda)
✅ GestureRecognizer criado (MediaPipe será inicializado sob demanda)
✅ Browser suporta acesso à câmera
```

**Depois de clicar em "Iniciar Câmera":**
```
🔐 Solicitando acesso à câmera...
⏳ Inicializando MediaPipe na primeira utilização...
⏳ Aguardando MediaPipe carregar...
🔨 Configurando Hands...
✅ MediaPipe inicializado com sucesso
📷 Inicializando câmera...
✅ Câmera inicializada com sucesso
```

### 3. Se Ver Erro

**Caso 1: "MediaPipe não carregou"**
```
⏳ Aguardando MediaPipe carregar...
[nada por 10 segundos...]
❌ Timeout: MediaPipe não carregou
```
- **Solução**: Recarregue a página (Ctrl+R)
- **Causa**: CDN do MediaPipe pode estar lento

**Caso 2: "Permissão de câmera negada"**
```
❌ Permissão de câmera foi NEGADA
```
- **Solução**: Clique no 🔒 na barra de endereço > Câmera > Permitir
- **Causa**: Você clicou "Bloquear" em vez de "Permitir"

**Caso 3: "Nenhuma câmera encontrada"**
```
❌ Nenhuma câmera foi encontrada no seu dispositivo
```
- **Solução**: Verifique se câmera está conectada
- **Causa**: Câmera não detectada pelo OS

---

## 📊 Fluxo Completo de Inicialização

```
1. Página carrega
   └─ HTML baixa (scripts sequenciais, não async)
   
2. DOM ready
   └─ app.js executa
   └─ mediapipe-recognition.js executa
   └─ GestureRecognizer criado (sem inicializar MediaPipe ainda)
   
3. Usuário clica "Iniciar Câmera"
   └─ Verifica suporte do navegador
   └─ Pede permissões de câmera
   └─ await recognizer.start()
      └─ Se MediaPipe não pronto:
         └─ Aguarda até 10 segundos
         └─ window.Hands e window.Camera?
         └─ Sim → inicializa
         └─ Não → timeout error
   └─ Inicializa câmera
   └─ Mostra hand landmarks em tempo real
```

---

## 🛠️ Como Testar Manualmente

### Teste 1: MediaPipe CDN
No console, digite:
```javascript
console.log(typeof window.Hands, typeof window.Camera)
```

**Esperado:**
```
function function
```

**Se ver `undefined undefined`**: O CDN ainda está carregando ou há erro de rede

---

### Teste 2: Câmera
No console, digite:
```javascript
navigator.mediaDevices.getUserMedia({video: true})
  .then(stream => { 
    console.log('✅ Câmera autorizada!'); 
    stream.getTracks().forEach(t => t.stop()); 
  })
  .catch(e => console.error('❌ Erro:', e.name))
```

**Esperado:**
```
✅ Câmera autorizada!
```

**Se ver erro**: Problema de permissões ou câmera

---

### Teste 3: GestureRecognizer
No console, digite:
```javascript
getRecognizer()
```

**Esperado:**
```
GestureRecognizer { hands: null, camera: null, ... }
```

---

## 📞 Troubleshooting

| Erro | Causae | Solução |
|------|---------|---------|
| MediaPipe timeout | CDN lento ou offline | Recarregue, verifique internet |
| Câmera negada | Permissão bloqueada | Limpe cache do navegador + recarregue |
| `window.Hands undefined` | Scripts carregando com `async` | Remova `async` dos scripts HTML ✅ Feito |
| Gesto não detectado | Iluminação ruim | Mude para local bem iluminado |

---

## 🎯 Resumo das Correções

✅ Scripts removidos `async` - Carregamento sequencial garantido  
✅ MediaPipe inicializado sob demanda - Não tenta usar antes de estar pronto  
✅ System aguarda até 10s - PreventDefault timeout prematuros  
✅ Logs detalhados - Fácil identificar onde falha  
✅ Tratamento de erro melhorado - Mensagens claras  

**Agora teste!** Abra `http://localhost:8000` e verifique o console 🤟
