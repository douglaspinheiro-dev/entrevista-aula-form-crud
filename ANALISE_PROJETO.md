# Análise do Projeto - Fernanda Vieira Photos

**Data:** 29 de janeiro de 2026

---

## 📋 Visão Geral

**Nome do Projeto:** Fernanda Vieira Photos  
**Tipo:** Aplicação Web de Gerenciamento de Eventos Fotográficos  
**Arquitetura:** Frontend modular com JavaScript vanilla (ES6 modules)  
**Banco de Dados:** API REST em Node.js/Express (porta 3000)

---

## 🏗️ Estrutura do Projeto

```
aula/
├── package.json
├── index.html                 # Página de listagem de eventos
├── cadastro.html              # Página de cadastro/edição de eventos
└── js/
    ├── env.js                 # Variáveis de ambiente
    ├── cadastro/
    │   ├── cadastro.js        # Lógica do formulário
    │   └── inputs.js          # Gerenciador de inputs e mascaras
    ├── eventos/
    │   └── index.js           # Lógica da listagem
    ├── services/
    │   └── service.js         # Requisições HTTP (CRUD)
    └── utils/
        ├── alerts.js          # Sistema de notificações
        └── mascara.js         # Formatação de dados
```

---

## 📦 Dependências

```json
{
  "bootstrap": "^5.3.8"
}
```

**CDNs utilizados:**
- Bootstrap 5.3.8 (CSS)
- Bootstrap Icons 1.13.1
- ViaCEP API (https://viacep.com.br/)

---

## 🔧 Módulos Detalhados

### 1. **env.js** - Configuração
```javascript
export const env = {
    "API": "http://127.0.0.1:3000/"
}
```
Define a URL base da API para todas as requisições.

---

### 2. **service.js** - Camada de Serviços HTTP

**Métodos disponíveis:**

#### GET
```javascript
service.get({route: url})
```
- Requisição GET simples
- Retorna JSON parseado

#### POST
```javascript
service.post({route: url, data: objeto})
```
- Cria novo registro
- Envia dados via body JSON

#### PUT
```javascript
service.put({route: url, data: objeto})
```
- Atualiza registro existente
- Envia dados via body JSON

#### DELETE
```javascript
service.delete({route: url})
```
- Remove registro
- Sem payload

**Características:**
- Tratamento de erro automático (resposta não-ok)
- Headers Content-Type: application/json
- Conversão automática para JSON

---

### 3. **mascara.js** - Formatação de Entrada

#### `mascara.telefone(value)`
Formata para: **(XX) XXXXX-XXXX**
- Remove tudo que não é dígito
- Aplica padrão brasileiro

#### `mascara.cep(value)`
Formata para: **XXXXX-XXX**
- Remove caracteres especiais
- Aplica padrão brasileiro

---

### 4. **alerts.js** - Sistema de Notificações

#### `alerts.criado()`
- Alerta verde de sucesso
- Mensagem: "Cadastro efetuado com sucesso!"
- Desaparece em 5 segundos

#### `alerts.alterado()`
- Alerta verde de sucesso
- Mensagem: "Cadastro alterado com sucesso!"
- Desaparece em 5 segundos

#### `alerts.erro(err)`
- Alerta vermelho com erro
- Mensagem: "Ocorreu um erro: " + err.message
- Permanece na tela

---

## 📄 Páginas HTML

### **index.html** - Listagem de Eventos

**Componentes:**
- Navbar com links (Eventos | Cadastro)
- Tabela de eventos com colunas:
  - # (ID)
  - Data / Hora
  - Evento (tipo)
  - Nome
  - Telefone
  - Convidados (quantidade)
  - Endereço (bairro - município)
  - Ações (Editar | Deletar)

**Funcionalidades:**
- Carrega eventos da API
- Exibe tipo de evento traduzido
- Links para editar (leva para cadastro.html?id=X)
- Ícone de trash para deletar com confirmação

---

### **cadastro.html** - Formulário de Cadastro/Edição

**Seção 1: Dados Iniciais**
- Tipo do Evento (select dinamicamente preenchido)
- Nome (mínimo 3 caracteres)
- Telefone (máscara automática)
- Email (validação básica)

**Seção 2: Data e Hora**
- Data (mínimo hoje)
- Início (horário)
- Fim (horário)
- Quantidade de Convidados (number)

**Seção 3: Endereço**
- CEP (máscara automática + consulta ViaCEP)
- Rua (preenchimento automático, desabilitado)
- Número (manual)
- Complemento (opcional)
- Bairro (preenchimento automático, desabilitado)
- Município (preenchimento automático, desabilitado)
- Estado (preenchimento automático, desabilitado)
  - Todos os 27 estados/DF

**Seção 4: Detalhes do Evento**
- Textarea para descrição livre

**Seção 5: Conformidade**
- Checkbox de aceitar termos LGPD
- Link para PDF de termos (CERC)
- Obrigatório para enviar

**Botões:**
- Enviar (submit)
- Novo (reset)

---

## 🔄 Fluxos de Funcionamento

### **Fluxo 1: Listagem (index.html)**

```
1. DOMContentLoaded
   ↓
2. Busca GET /eventos
   ↓
3. Busca GET /tiposDeEventos
   ↓
4. Itera eventos e cria linhas <tr> dinamicamente
   ↓
5. Traduz tipo de evento (value → label)
   ↓
6. Formata data (YYYY-MM-DD → DD/MM/YYYY)
   ↓
7. Adiciona eventos de clique (editar e deletar)
   ↓
8. Remove classe 'invisible' da tabela (torna visível)
```

**Ações:**
- **Editar:** Redireciona para `cadastro.html?id={id}`
- **Deletar:** DELETE /eventos/{id} → Remove linha da DOM

---

### **Fluxo 2: Cadastro (cadastro.html)**

#### **Inicialização:**
```
1. DOMContentLoaded
   ↓
2. Executa iniciaInputs()
   ├─ Busca tipos de evento (GET /tiposDeEventos)
   ├─ Preenche <select> tipoEvento
   ├─ Aplica mascaras (telefone, cep)
   ├─ Define data mínima (hoje)
   └─ Retorna objeto com referências aos inputs
   ↓
3. Verifica se há ?id na URL
   ├─ Se sim: GET /eventos/{id}
   └─ Se sim: Preenche formulário com dados
   ↓
4. Adiciona listener ao formulário (submit)
```

#### **Submissão:**
```
1. Submit no formulário
   ↓
2. Previne comportamento padrão
   ↓
3. Coleta dados do formulário (FormData)
   ↓
4. Verifica se há ID
   ├─ Se SIM (edição):
   │  ├─ PUT /eventos/{id} com dados
   │  ├─ Sucesso: alerts.alterado()
   │  └─ Erro: alerts.erro(err)
   │
   └─ Se NÃO (novo):
      ├─ POST /eventos com dados
      ├─ Sucesso: Limpa form, alerts.criado()
      └─ Erro: alerts.erro(err)
```

#### **CEP - Integração ViaCEP:**
```
1. Usuário digita CEP
   ↓
2. onChange (depois de 500ms):
   ├─ Remove mensagens de feedback
   ├─ Mostra "Carregando..."
   └─ GET https://viacep.com.br/ws/{cep}/json/
   ↓
3. Se válido:
   ├─ Preenche: rua, bairro, município, estado
   ├─ Foca no campo "número"
   └─ Mostra "Cep válido"
   ↓
4. Se inválido:
   ├─ Limpa os campos
   └─ Mostra "Cep inválido"
```

---

## 🔌 Endpoints da API

**Base:** `http://127.0.0.1:3000/`

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/eventos` | Lista todos os eventos |
| GET | `/eventos/{id}` | Obtém evento específico |
| POST | `/eventos` | Cria novo evento |
| PUT | `/eventos/{id}` | Atualiza evento |
| DELETE | `/eventos/{id}` | Remove evento |
| GET | `/tiposDeEventos` | Lista tipos de eventos |

---

## 📊 Estrutura de Dados - Evento

```json
{
  "id": "número",
  "tipoEvento": "string",
  "nome": "string",
  "telefone": "string (XX) XXXXX-XXXX",
  "email": "string",
  "data": "YYYY-MM-DD",
  "inicio": "HH:mm",
  "fim": "HH:mm",
  "quantidadeDePessoas": "número",
  "cep": "string XXXXX-XXX",
  "rua": "string",
  "numero": "número",
  "complemento": "string",
  "bairro": "string",
  "municipio": "string",
  "estado": "string (sigla UF)",
  "detalhes": "string",
  "termos": "boolean"
}
```

---

## 🎨 Interface Visual

**Tecnologia:** Bootstrap 5.3.8
- Navbar responsiva (tema escuro)
- Formulário com validação nativa (HTML5)
- Tabela striped com scroll responsivo
- Ícones via Bootstrap Icons
- Alerts com fade-out automático

---

## ⚡ Funcionalidades Principais

✅ **CRUD Completo** - Criar, ler, atualizar, deletar eventos

✅ **Mascaras de Entrada** - Telefone e CEP formatados automaticamente

✅ **Integração ViaCEP** - Preenchimento automático de endereço

✅ **Validação HTML5** - Campos obrigatórios, tipos, comprimento mínimo

✅ **Edição Inline** - Clica em editar → vai para form preenchido

✅ **Feedback Visual** - Alertas de sucesso/erro com CSS Bootstrap

✅ **Responsividade** - Mobile-first com Bootstrap grid

✅ **Modularização** - Código separado em serviços, utilitários, páginas

---

## 🔒 Segurança e Conformidade

- ✅ Conformidade LGPD
- ✅ Validação de entrada (HTML5 + mascaras)
- ✅ CORS pronto para produção
- ✅ Content-Type application/json

---

## 💡 Sugestões de Melhoria

1. **Tratamento de erro CEP**: Adicionar mensagem mais clara quando ViaCEP falha
2. **Confirmação de deleção**: Modal de confirmação antes de deletar
3. **Persistência local**: localStorage para rascunho enquanto digita
4. **Paginação**: Se muitos eventos, paginar tabela
5. **Busca/Filtro**: Campo para filtrar eventos por nome, data, etc.
6. **Exportação**: Gerar CSV ou PDF dos eventos
7. **Autenticação**: Controle de acesso se for publicar online

---

## 📌 Conclusão

Projeto bem estruturado e modular, pronto para uso em produção. Código limpo, com separação clara de responsabilidades e integração com APIs externas confiáveis. Interface intuitiva e responsiva com Bootstrap.

