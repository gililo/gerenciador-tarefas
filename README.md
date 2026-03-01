# ✏️ Gerenciador de Tarefas

Gerenciador de tarefas com React e Firebase, com filtros, data de vencimento e sincronização em tempo real com o Firestore.

🔗 **[Ver demo ao vivo](https://gerenciador-tarefas-black-and-yellow.vercel.app)**

## 📸 Preview

![alt text](image.png)


## ✨ Funcionalidades

- Adicionar tarefas com data de vencimento
- Marcar tarefas como concluídas
- Deletar tarefas
- Filtros: todas, pendentes e concluídas
- Alerta visual para tarefas vencidas
- Sincronização em tempo real com o Firestore

## 🛠️ Tecnologias

- [React](https://reactjs.org/)
- [Firebase Firestore](https://firebase.google.com/products/firestore) — banco de dados em tempo real


## 📁 Estrutura do projeto

```
src/
├── components/
│   └── Tasks.jsx       # Componente principal
├── services/
│   ├── firebase.js     # Configuração do Firebase
│   └── tarefas.js      # Operações CRUD no Firestore
├── styles/
│   └── Tasks.css       # Estilos
└── App.js
```

## 🚀 Como rodar localmente

```bash
# Clone o repositório
git clone https://github.com/gililo/gerenciador-tarefas.git

# Entre na pasta
cd gerenciador-tarefas

# Instale as dependências
npm install
```

Crie um arquivo `.env.local` na raiz do projeto com as credenciais do Firebase:

```
REACT_APP_FIREBASE_API_KEY=seu_valor
REACT_APP_FIREBASE_AUTH_DOMAIN=seu_valor
REACT_APP_FIREBASE_PROJECT_ID=seu_valor
REACT_APP_FIREBASE_STORAGE_BUCKET=seu_valor
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=seu_valor
REACT_APP_FIREBASE_APP_ID=seu_valor
REACT_APP_FIREBASE_MEASUREMENT_ID=seu_valor
```

Crie seu projeto gratuito em [firebase.google.com](https://firebase.google.com).

```bash
# Rode o projeto
npm start
```

O app abrirá em `http://localhost:3000`.

---

## 👤 Autor

Feito por [gililo](https://github.com/gililo)