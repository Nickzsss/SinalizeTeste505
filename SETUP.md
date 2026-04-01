# 🚀 Como Executar o LibrasTradutor MVP

A câmera só funciona via **HTTP/HTTPS**. Abrir com `file://` não vai funcionar. Aqui estão as formas de resolver:

## ✅ Solução 1: Usar o Servidor Python (Recomendado)

### Windows:
1. **Duplo clique** no arquivo `START-SERVER.bat`
2. Uma janela PowerShell vai abrir
3. O navegador abre automaticamente em `http://localhost:8000`

### macOS / Linux:
```bash
cd /caminho/para/Teste505
python3 server.py
```

Depois abra: `http://localhost:8000/index.html`

---

## ✅ Solução 2: Usar PowerShell (Se Python não estiver instalado)

### Windows:
```powershell
# Abra PowerShell na pasta do projeto e execute:
Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process
.\start-server.ps1
```

Depois abra no navegador: `http://localhost:8000/index.html`

---

## ✅ Solução 3: Usar Live Server (VS Code)

1. Instale a extensão "Live Server" no VS Code
2. Clique direito no `index.html`
3. Selecione "Open with Live Server"

---

## ✅ Solução 4: Usar Outro Servidor

Se você tiver Node.js/npm instalado:
```bash
npx http-server
```

Ou com Python 2:
```bash
python -m SimpleHTTPServer 8000
```

---

## 🔍 Como Testar se está Funcionando

1. Abra o servidor (qualquer uma das opções acima)
2. Vá para `http://localhost:8000/index.html`
3. Clique em "📷 Iniciar Câmera"
4. **Você verá** uma solicitação de permissão
5. Clique em **"Permitir"**
6. A câmera deve ligar e mostrar seus pontos de mão

---

## ⚠️ Se Ainda Assim Não Funcionar

### Verificar:
- [ ] Câmera está conectada/disponível?
- [ ] Outro programa está usando a câmera?
- [ ] Você permitiu permissões no navegador?
- [ ] Está usando `http://localhost:8000` (não `file://`)?

### Se o Servidor Não Inicia:
```
❌ Erro de porta/conexão

Tente uma porta diferente:
- Python: python server.py  (usa 8000)
- PowerShell: .\start-server.ps1 -Port 8001
```

---

## 💡 Dica: Testar Camera Primeiro

Se não tiver certeza se a câmera funciona, teste em:
https://www.codelab.sb/mediapipe-tutorial/

Se funcionar lá, o problema é em nossos arquivos.
Se não funcionar lá também, é um problema da câmera/permissões.

---

## 📱 Para Acessar de Outro Dispositivo

Se quiser testar no celular ou outro PC:

1. Descubra seu IP:
   - Windows PowerShell: `ipconfig` (procure por "IPv4 Address")
   - macOS/Linux: `ifconfig` ou `hostname -I`

2. Use: `http://SEU_IP:8000/index.html`

**Exemplo:** Se seu IP é `192.168.1.100`:
- No celular, abra: `http://192.168.1.100:8000/index.html`

---

Pronto! Agora a câmera deve funcionar. 🤟
