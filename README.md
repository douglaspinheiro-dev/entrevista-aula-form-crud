# 📸 Fernanda Vieira Photos - Sistema de Gerenciamento de Eventos Fotográficos

Aplicação web completa para gerenciamento de eventos fotográficos, desenvolvida com **JavaScript vanilla (ES6 modules)** no frontend e **Node.js/Express** no backend.

## 🎯 Sobre o Projeto

**Fernanda Vieira Photos** é um sistema educacional desenvolvido como projeto prático de um curso de 8 semanas sobre **Desenvolvimento Web com JavaScript Moderno**. A aplicação permite gerenciar eventos fotográficos de forma intuitiva, com funcionalidades de cadastro, edição, listagem e deleção de eventos.

### Características Principais
- ✅ Interface responsiva com Bootstrap 5
- ✅ CRUD completo de eventos
- ✅ Integração com ViaCEP para busca de endereços
- ✅ Validação de formulários (HTML5 + JavaScript)
- ✅ Sistema de notificações visual
- ✅ Mascaramento de dados (telefone, CEP)
- ✅ Arquitetura modular com ES6 Modules
- ✅ API REST com SQLite e Sequelize

---

## 🏗️ Arquitetura do Projeto

```
aula/
├── back/                      # Backend - API REST
│   ├── app.js                 # Servidor Express
│   ├── package.json           # Dependências
│   └── database.sqlite        # Banco de dados (gerado na primeira execução)
│
└── front/                     # Frontend - Interface Web
    ├── index.html             # Página de listagem de eventos
    ├── cadastro.html          # Página de cadastro/edição
    └── js/
        ├── env.js             # Variáveis de ambiente
        ├── cadastro/
        │   ├── cadastro.js    # Lógica do formulário
        │   └── inputs.js      # Gerenciador de inputs e máscaras
        ├── eventos/
        │   └── index.js       # Lógica da listagem
        ├── services/
        │   └── service.js     # Requisições HTTP (CRUD)
        └── utils/
            ├── alerts.js      # Sistema de notificações
            └── mascara.js     # Formatação de dados
```

---

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** (versão 14 ou superior) - [Download](https://nodejs.org/)
- **npm** (vem com Node.js)
- **Git** (opcional)
- Um navegador web moderno (Chrome, Firefox, Edge, Safari)

### Verificar Instalação

```bash
node --version    # Deve retornar v14.0.0 ou superior
npm --version     # Deve retornar 6.0.0 ou superior
```

---

## 🚀 Instalação e Configuração

### 1️⃣ Clonar ou Baixar o Projeto

```bash
# Opção 1: Com Git
git clone <url-do-repositorio>
cd aula

# Opção 2: Ou baixar o ZIP e extrair
# Depois abrir a pasta em seu editor de código
```

### 2️⃣ Instalar Dependências do Backend

```bash
cd back
npm install
```

Isso instalará os pacotes:
- **express** - Framework web
- **cors** - Habilitação de CORS
- **body-parser** - Parser de JSON
- **sequelize** - ORM para banco de dados
- **sqlite3** - Banco de dados
- **nodemon** - Desenvolvimento com reload automático

### 3️⃣ Iniciar o Backend

```bash
npm run dev
```

Você deverá ver a mensagem:
```
Server is running on http://localhost:3000
```

⚠️ **Deixe o servidor rodando em um terminal separado**

### 4️⃣ Abrir o Frontend

**Opção 1: Com Live Server (Recomendado)**
- Instale a extensão **Live Server** no VS Code
- Clique com botão direito no arquivo `index.html`
- Selecione "Open with Live Server"
- O navegador abrirá automaticamente em `http://localhost:5500`

**Opção 2: Abrir diretamente**
- Navegue até a pasta `front/`
- Abra `index.html` diretamente no navegador

**Opção 3: Com Python SimpleHTTPServer**
```bash
cd front
python -m http.server 8000
# Ou para Python 3+:
python -m http.server 8000
```

---

## 🎨 Usando a Aplicação

### Página Principal (index.html)
- **Visualize** todos os eventos cadastrados em uma tabela
- **Edite** um evento clicando no botão ✏️
- **Exclua** um evento clicando no botão 🗑️
- **Crie um novo evento** clicando em "Novo Evento"

### Página de Cadastro (cadastro.html)
1. **Preencha os campos:**
   - Tipo de Evento (dropdown)
   - Nome completo
   - Telefone (máscara: (XX) XXXXX-XXXX)
   - Email
   - Data do evento
   - Horário início/fim
   - Quantidade de pessoas

2. **Busque endereço por CEP:**
   - Digite o CEP (máscara: XXXXX-XXX)
   - Os campos de rua, bairro, município e estado preenchem automaticamente

3. **Complete os dados do endereço:**
   - Número
   - Complemento (opcional)

4. **Clique em "Salvar"** para registrar o evento

---

## 🔌 Endpoints da API

### Base URL
```
http://localhost:3000/
```

### Eventos

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/eventos` | Lista todos os eventos |
| GET | `/eventos/:id` | Obtém um evento específico |
| POST | `/eventos` | Cria novo evento |
| PUT | `/eventos/:id` | Atualiza um evento |
| DELETE | `/eventos/:id` | Deleta um evento |

### Exemplo de Requisição
```javascript
// Listar todos os eventos
GET http://localhost:3000/eventos

// Resposta (exemplo)
[
  {
    "id": 1,
    "tipoEvento": "Casamento",
    "nome": "João Silva",
    "telefone": "(11) 98765-4321",
    "email": "joao@example.com",
    ...
  }
]
```

---

## 📚 Stack Tecnológico

### Backend
- **Node.js** - Runtime JavaScript
- **Express** - Framework web minimalista
- **Sequelize** - ORM para banco de dados
- **SQLite** - Banco de dados relacional
- **CORS** - Habilitação de requisições cruzadas

### Frontend
- **HTML5** - Estrutura semântica
- **CSS3** - Estilização (via Bootstrap)
- **JavaScript ES6+** - Lógica e interatividade
- **Bootstrap 5** - Framework CSS responsivo
- **Bootstrap Icons** - Ícones vetoriais
- **ViaCEP API** - Busca de endereços por CEP

---

## 🧩 Estrutura de Módulos Frontend

### `env.js` - Configuração
Define variáveis de ambiente e URLs da API.

```javascript
export const env = {
    "API": "http://127.0.0.1:3000/"
}
```

### `service.js` - Camada HTTP
Encapsula todas as requisições REST:
- `service.get({route})`
- `service.post({route, data})`
- `service.put({route, data})`
- `service.delete({route})`

### `mascara.js` - Formatação
Aplica máscaras aos campos:
- Telefone: `(XX) XXXXX-XXXX`
- CEP: `XXXXX-XXX`

### `alerts.js` - Notificações
Exibe mensagens de sucesso/erro:
- `alerts.success(mensagem)`
- `alerts.error(mensagem)`
- `alerts.warning(mensagem)`

---

## 🐛 Solução de Problemas

### Erro: "Cannot GET /eventos"
- ✅ Verifique se o servidor backend está rodando (`npm run dev`)
- ✅ Verifique se a porta 3000 não está sendo usada por outro aplicativo

### Erro: "CORS error" no console
- ✅ O backend deve estar com CORS habilitado (já está no `app.js`)
- ✅ Verifique se a URL da API em `env.js` está correta

### Banco de dados vazio
- ✅ Na primeira execução, o arquivo `database.sqlite` é criado automaticamente
- ✅ O banco inicia vazio - você pode começar a cadastrar eventos

### Campos não preenchem ao buscar CEP
- ✅ Verifique se o CEP é válido
- ✅ A API ViaCEP pode estar indisponível (tente em alguns minutos)
- ✅ Verifique o console do navegador para mensagens de erro

---

## 📖 Recursos Educacionais

Este projeto cobre os seguintes tópicos:

- ✅ HTML5 semântico
- ✅ CSS3 e responsividade
- ✅ JavaScript ES6+ (classes, módulos, async/await)
- ✅ DOM manipulation e eventos
- ✅ Formulários e validação
- ✅ HTTP requests (fetch API)
- ✅ Integração de APIs externas
- ✅ Node.js e Express
- ✅ Banco de dados e ORM (Sequelize)
- ✅ CORS e requisições cruzadas

---

## 📝 Estrutura de Aprendizado

O projeto foi desenvolvido ao longo de **8 semanas** com os seguintes tópicos:

| Semana | Tema |
|--------|------|
| 1 | HTML5 Avançado e Bootstrap |
| 2 | JavaScript ES6 Modules |
| 3 | Requisições HTTP e APIs REST |
| 4 | Manipulação de DOM e Eventos |
| 5 | Formulários e Validação |
| 6 | Integração com APIs Externas |
| 7 | Projeto Prático Integrado |
| 8 | Deploy e Boas Práticas |

Para mais detalhes, veja [PLANO_DE_AULA.md](PLANO_DE_AULA.md).

---

## 📄 Documentação Adicional

- **[ANALISE_PROJETO.md](ANALISE_PROJETO.md)** - Análise técnica completa do projeto
- **[PLANO_DE_AULA.md](PLANO_DE_AULA.md)** - Plano de aula com 8 semanas de conteúdo

---

## 💡 Dicas de Desenvolvimento

### Debug no Backend
```bash
# O nodemon já inicia com --inspect para debug
# Abra chrome://inspect no Chrome para usar o DevTools
```

### Debug no Frontend
- Abra o Console do navegador (F12)
- Use `console.log()` nos módulos JavaScript
- Verifique a aba Network para requisições HTTP

### Expandir o Projeto
Considere adicionar:
- 🔐 Autenticação de usuários
- 📸 Upload de imagens
- 📧 Envio de emails
- 🗓️ Calendário de eventos
- 💳 Integração com pagamentos
- 📊 Relatórios e estatísticas

---

## 📄 Licença

Este projeto é fornecido para fins educacionais.

---

## 👨‍💻 Suporte e Contribuições

Se encontrar problemas ou tiver sugestões, verifique:
1. A aba "Issues" deste repositório
2. Os logs no console do navegador (F12)
3. Os logs no terminal do Node.js

---

**Desenvolvido como projeto educacional | Última atualização: 29 de janeiro de 2026**
