# 🤟 LIBRAS Translator MVP v3.0

Tradutor de LIBRAS (Língua Brasileira de Sinais) com reconhecimento de gestos em tempo real, visão bilateral e armazenamento em SQLite.

## 📋 Características

✅ **Reconhecimento de Gestos em Tempo Real**
- Detecção de 2 mãos simultaneamente com MediaPipe Hands
- 22+ gestos LIBRAS pré-configurados
- Confiança de detecção com threshold de 70%
- Processamento de vídeo 30+ FPS em tempo real

✅ **Armazenamento em SQLite**
- Cada gesto detectado salvo no banco de dados
- Histórico completo com timestamp, confiança e features
- Gerenciamento de sessões de uso
- Exportação de dados em JSON

✅ **Interface Amigável**
- Design responsivo e intuitivo
- Visualização ao vivo dos landmarks das mãos
- Histórico de gestos detectados
- Estatísticas de uso

✅ **Sem Requisitos de Autenticação**
- Funciona imediatamente após abrir no navegador
- Sem necessidade de login ou cadastro
- Dados locais + sincronização em SQLite

## 🚀 Início Rápido

### Pré-requisitos
- Node.js 14+ ([Download](https://nodejs.org))
- Câmera funcionando
- Navegador moderno (Chrome, Firefox, Edge)

### Instalação

1. **Clone ou baixe os arquivos** do projeto

2. **Abra o terminal** na pasta do projeto

3. **Inicie o servidor** (escolha uma opção):

   **Opção 1 - Automática (Windows):**
   ```
   Clique duas vezes em RUN_SERVER.bat
   ```

   **Opção 2 - Manual (Windows/Mac/Linux):**
   ```bash
   npm install
   npm start
   ```

4. **Abra no navegador:**
   ```
   http://localhost:3000/index.html
   ```

5. **Conceda permissão de câmera** quando solicitado

6. **Clique em "Iniciar Câmera"** e comece a fazer gestos!

## 📁 Estrutura de Arquivos

```
Teste505/
├── index.html                    # Interface principal
├── styles.css                    # Estilos CSS
├── app.js                        # Lógica principal da aplicação
├── mediapipe-recognition.js      # Integração MediaPipe Hands
├── gestures-db.js                # Base de dados de gestos
├── server-api.js                 # API Express + SQLite
├── package.json                  # Dependências Node.js
├── RUN_SERVER.bat                # Script para iniciar servidor
└── README.md                     # Este arquivo
```

## 🎯 Gestos Suportados

| Gesto | Emoji | Descrição |
|-------|-------|-----------|
| Um | 1️⃣ | Dedo indicador levantado |
| Dois | 2️⃣ | Indicador e médio levantados |
| Três | 3️⃣ | 3 dedos levantados |
| Quatro | 4️⃣ | 4 dedos levantados |
| Cinco | 5️⃣ | Mão aberta |
| Amor | ❤️ | Duas mãos cruzadas no peito |
| Manhã | 🌅 | Mão em L movendo horizontalmente |
| Azul | 🔵 | Movimento lateral |
| Preto | ⚫ | V com dedos nos olhos |
| Correr | 🏃 | Mãos alternadas em movimento |
| Parar | 🛑 | Duas mãos abertas paradas |
| Ir | ➡️ | Duas mãos apontando para frente |
| *E mais 10+ gestos* | ... | Incluindo números e expressões |

## 🔌 API Endpoints

O servidor fornece os seguintes endpoints:

### Gesture Management
- **POST /api/gestos** - Registrar novo gesto
  ```json
  {
    "nome": "Um",
    "emoji": "1️⃣",
    "confianca": 0.92,
    "features": { ... },
    "sessao": "session_123..."
  }
  ```

- **GET /api/gestos** - Buscar histórico de gestos
  - Parâmetros: `sessao`, `limit`, `offset`

### Statistics
- **GET /api/stats** - Obter estatísticas de uso
  - Total de gestos por sessão
  - Gestos únicos detectados
  - Confiança média por gesto

### Export
- **GET /api/export** - Exportar dados em JSON

### Session Management
- **POST /api/sessoes** - Criar nova sessão

### Health Check
- **GET /api/health** - Verificar status do servidor

## 🗄️ Banco de Dados (SQLite)

Tabelas automáticas:

### `gestos`
```sql
CREATE TABLE IF NOT EXISTS gestos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    emoji TEXT,
    confianca REAL,
    features TEXT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    sessao TEXT
)
```

### `sessoes`
```sql
CREATE TABLE IF NOT EXISTS sessoes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    sessao_id TEXT UNIQUE NOT NULL,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

## 📊 Características Técnicas

### MediaPipe Hands
- **Pontos de referência**: 21 landmarks por mão
- **Modelos**: Full model (modelComplexity 1) para alta precisão
- **Máximas Mãos**: 2 (detecção bilateral)
- **Thresholds**:
  - minDetectionConfidence: 0.7 (70%)
  - minTrackingConfidence: 0.7 (70%)

### Reconhecimento de Padrões
- Algoritmo de score-based matching
- Tolerância de ±1 dedos abertos/fechados
- Threshold mínimo de 60% para aceitar gesto
- Suporte a padrões bilateral (dual-hand)

### Performance
- 30+ FPS em câmeras HD
- Processamento assíncrono
- Sem lag na interface
- Compressão automática de histórico
- SQLite com índices para queries rápidas

## 🐛 Troubleshooting

### "Câmera não encontrada"
- Verifique se sua câmera está conectada
- Restart o navegador
- Verifique se outro app está usando a câmera

### "Servidor não disponível" / "Erro ao salvar gesto"
- Verifique se Node.js está instalado: `node --version`
- Tente rodar `npm install` novamente
- Verifique se porta 3000 está disponível: `netstat -ano | find ":3000"`
- Verifique se há erros no console do servidor

### "Permissão negada"
- Acesse as configurações de privacidade do navegador
- Permita acesso à câmera para localhost:3000
- Recarregue a página (F5)

### "Gestos não detectados"
- Melhore a iluminação
- Aproxime-se mais da câmera (30-60cm)
- Faça gestos mais lentamente e claramente
- Verifique se as mãos estão bem visíveis
- Verifique console (F12) para mensagens de debug

### "Erro: Cannot find module 'sqlite3'"
```bash
# Reinstale as dependências
npm install
# Ou
npm install --build-from-source
```

## 📝 Notas de Desenvolvimento

### Modificar Gestos
Edite `gestures-db.js` para adicionar ou modificar padrões de reconhecimento.

### Alterar Thresholds
No arquivo `mediapipe-recognition.js`, modifique:
```javascript
minDetectionConfidence: 0.7,
minTrackingConfidence: 0.7,
maxNumHands: 2
```

### Customizar API
Edite `server-api.js` para adicionar novos endpoints ou alterar comportamento.

### Estilos
Modifique `styles.css` para customizar a aparência.

## 🔒 Segurança

- Nenhum dado é enviado para servidores externos
- Tudo funciona no localhost:3000
- Câmera não grava, apenas processa frames em tempo real
- SQLite armazenado localmente no servidor
- Sem autenticação necessária (funciona offline após install)

## 🚢 Deploy em Produção

Para colocar em produção fora do localhost:

1. **Configure HTTPS** (requerido para câmera via internet)
2. **Use variáveis de ambiente** para porta
3. **Configure CORS** apropriadamente
4. **Adicione autenticação** se necessário
5. **Implante em servidor** (Heroku, AWS, DigitalOcean, etc)

## 📊 Estrutura de Código

### app.js
- Gerenciamento de UI
- Controle de câmera
- Histórico de gestos
- Permissões do navegador

### mediapipe-recognition.js
- Inicialização do MediaPipe
- Loop de detecção
- Renderização de landmarks
- Comunicação com gestures-db.js

### gestures-db.js
- Dicionário de 22+ gestos
- Padrões de reconhecimento
- Algoritmo de matching com score

### server-api.js
- Express.js server
- SQLite3 integração
- 6 endpoints REST
- Gerenciamento de sessões

## 🎓 Como Usar a API Programaticamente

### Registrar um Gesto
```bash
curl -X POST http://localhost:3000/api/gestos \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Um",
    "emoji": "1️⃣",
    "confianca": 0.92,
    "features": {},
    "sessao": "session_123"
  }'
```

### Recuperar Gestos da Sessão
```bash
curl "http://localhost:3000/api/gestos?sessao=session_123&limit=10"
```

### Obter Estatísticas
```bash
curl http://localhost:3000/api/stats
```

### Exportar Dados
```bash
curl http://localhost:3000/api/export > data.json
```

## 📄 Licença

Livre para uso educacional e pessoal.

## 🙏 Créditos

- **MediaPipe Hands** - Google Research
- **Express.js** - Node.js Community
- **SQLite3** - SQLite Consortium
- **LIBRAS** - Comunidade de Surdos Brasileiros

---

**Desenvolvido com ❤️ para LIBRAS**

Versão: 3.0 (Express + SQLite Integration)
Última atualização: 2024

