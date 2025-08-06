# 🔐 Projeto Gerador de QR Code e Senhas Seguras

Este é um kit de utilidades para e-commerce desenvolvido com Node.js, que permite:

- 🔳 Gerar QR Codes a partir de links ou textos digitados no terminal
- 🔐 Criar senhas aleatórias e seguras com base em critérios personalizados

## 🗂️ Estrutura do Projeto

```

projeto-qrcode/
│
├── src/
│   ├── index.js
│   └── services/
│       ├── qrcode/
│       │   └── create.js
│       └── password/
│           └── generate.js
│
├── .env (opcional)
├── .gitignore
├── package.json
└── README.md

````

## ▶️ Como executar

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/projeto-qrcode.git
cd projeto-qrcode
````

2. Instale as dependências:

```bash
npm install
```

3. Inicie o projeto:

```bash
npm start
```

4. Escolha no terminal:

* Digite `1` para gerar um QR Code
* Digite `2` para gerar uma senha aleatória


## 📌 Variáveis de ambiente

Você pode criar um arquivo `.env` com:

```
LENGTH=8
CHARSET=alphanumeric
```

Essas variáveis são usadas para gerar senhas personalizadas.

## 💡 Aprendizados

Durante o desenvolvimento deste projeto, pratiquei:

* Módulos ES6 (`import` / `export`)
* Entrada de dados no terminal
* Organização de código por responsabilidade
* Boas práticas com Node.js e npm

## 📄 Licença

Este projeto está licenciado sob a licença MIT.

```

---
