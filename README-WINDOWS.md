# 🚦 Semáforo Sincronizado 

## Tecnologias
- Python
- Flask
- Arduino
- Comunicação serial
- Git

## Funcionalidades
- API em Python para controle do semáforo
- Integração com Arduino para acionamento dos LEDs
- Sincronização de estados via backend

## ✅ Requisitos

- Python 3 (https://www.python.org)
- Node.js (https://nodejs.org)
- MySQL Server instalado e em execução

## 📦 Configuração do Banco de Dados

Abra o MySQL e execute:

```sql
CREATE DATABASE semaforo;
CREATE USER 'semaforo_user'@'localhost' IDENTIFIED BY 'senha123';
GRANT ALL PRIVILEGES ON semaforo.* TO 'semaforo_user'@'localhost';
FLUSH PRIVILEGES;
```

## ▶️ Como rodar

1. Instale as bibliotecas do Python:

```bash
pip install flask pyserial mysql-connector-python
```

2. Instale as dependências Node.js:

```bash
cd backend
npm install
```

3. Volte à raiz do projeto e execute `start.bat` com duplo clique.

4. Abra `frontend/index.html` com o navegador (ou use a extensão **Live Server** no VS Code).

## ⚙️ Arduino

Garanta que o Arduino esteja conectado na porta **COM3** (altere no arquivo `flask_server.py` se necessário).

---

Bom projeto!
