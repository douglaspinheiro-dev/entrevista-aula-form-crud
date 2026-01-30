# Plano de Aula - Desenvolvimento Web com JavaScript Moderno
## Projeto: Fernanda Vieira Photos - Sistema de Gerenciamento de Eventos

**Duração:** 8 semanas (2 aulas por semana)  
**Público:** Iniciantes a intermediários em desenvolvimento web  
**Pré-requisitos:** HTML básico, CSS básico, JavaScript fundamental

---

## 📚 Estrutura Geral do Curso

| Semana | Tópico | Duração |
|--------|--------|---------|
| 1 | HTML5 Avançado e Bootstrap | 4h |
| 2 | JavaScript ES6 Modules | 4h |
| 3 | Requisições HTTP e APIs REST | 4h |
| 4 | Manipulação de DOM e Eventos | 4h |
| 5 | Formulários e Validação | 4h |
| 6 | Integração com APIs Externas | 4h |
| 7 | Projeto Prático Integrado | 4h |
| 8 | Deploy e Boas Práticas | 4h |

**Total:** 32 horas

---

## 📅 SEMANA 1: HTML5 Avançado e Bootstrap

### Objetivos
- Entender HTML5 semântico
- Dominar Bootstrap 5
- Estruturar formulários HTML
- Trabalhar com validação nativa

### Aula 1.1: HTML5 Semântico e Estrutura
**Duração:** 2 horas

#### Conteúdo Teórico
- Elementos semânticos: `<nav>`, `<header>`, `<section>`, `<article>`
- Atributos de validação HTML5
- Tipos de input modernos
- Atributos data-*

#### Prática Prática
**Tarefa 1:** Analisar a estrutura do `index.html` do projeto
```html
<nav class="navbar bg-primary navbar-expand-lg">
  <!-- Navbar responsiva -->
</nav>
<table class="table table-striped">
  <!-- Tabela semântica -->
</table>
```

**Tarefa 2:** Criar página HTML com:
- Navbar responsiva
- Formulário com validação (min/max length, required, type)
- Seções com h1-h3
- Input de tipos diversos (date, time, tel, email, number)

#### Avaliação
- ✅ Estrutura semântica correta
- ✅ Validação HTML5 implementada
- ✅ Responsividade testada

---

### Aula 1.2: Bootstrap 5 Grid e Componentes
**Duração:** 2 horas

#### Conteúdo Teórico
- Sistema de Grid (12 colunas)
- Classes de responsividade (xs, sm, md, lg, xl)
- Componentes: Button, Alert, Form, Table
- Temas dark/light
- Utilitários de espaçamento (m, p)

#### Prática Prática
**Tarefa 1:** Reconstruir `cadastro.html` com Bootstrap
- 3 seções com `col-md-3`, `col-md-4`
- Botões com estilos variados
- Feedback visual (valid/invalid-feedback)

**Tarefa 2:** Criar variações responsivas
- Desktop (md): 3 colunas
- Tablet (sm): 2 colunas
- Mobile (xs): 1 coluna

**Tarefa 3:** Adicionar tema dark
```html
<nav class="navbar bg-primary" data-bs-theme="dark">
```

#### Avaliação
- ✅ Layout funciona em 3 resoluções diferentes
- ✅ Grid está semanticamente correto
- ✅ Componentes Bootstrap aplicados corretamente

---

## 📅 SEMANA 2: JavaScript ES6 Modules

### Objetivos
- Entender módulos e imports/exports
- Separação de responsabilidades
- Padrão de arquitetura
- Reutilização de código

### Aula 2.1: Módulos ES6
**Duração:** 2 horas

#### Conteúdo Teórico
- `export` vs `export default`
- `import` de múltiplos exports
- Ciclos de vida do módulo
- Tree-shaking e otimização
- Caminhos relativos

#### Prática Prática
**Tarefa 1:** Analisar estrutura do projeto
```javascript
// env.js - export const
export const env = { API: "..." }

// service.js - export named
export { service }

// alerts.js - export default
export default { criado() {...} }
```

**Tarefa 2:** Criar módulos próprios
```javascript
// math-utils.js
export function soma(a, b) { return a + b; }
export function mult(a, b) { return a * b; }
export default { soma, mult }

// main.js
import { soma } from './math-utils.js'
import mathUtils from './math-utils.js'
```

**Tarefa 3:** Refatorar código anterior em módulos
- `page.js` - Lógica de página
- `ui.js` - Manipulação DOM
- `config.js` - Configurações

#### Avaliação
- ✅ Módulos importados corretamente
- ✅ Sem erro de circular dependency
- ✅ Código reutilizável

---

### Aula 2.2: Padrão de Arquitetura
**Duração:** 2 horas

#### Conteúdo Teórico
- Model View Controller (MVC)
- Separação de Concerns
- Single Responsibility Principle
- Padrão Service/Repository

#### Prática Prática
**Tarefa 1:** Mapear arquitetura do projeto Fernanda Vieira
```
js/
├── env.js              ← Configuração (Model)
├── services/
│   └── service.js      ← Lógica de negócio (Service)
├── utils/
│   ├── alerts.js       ← UI (View)
│   └── mascara.js      ← Utilities
├── cadastro/
│   ├── cadastro.js     ← Controller
│   └── inputs.js       ← ViewModel
└── eventos/
    └── index.js        ← Controller
```

**Tarefa 2:** Entender fluxo de dados
```
User Input → Controller → Service → API → Service → View → User
```

**Tarefa 3:** Implementar padrão em novo módulo
- Criar `js/validators/`
- Criar `js/formatters/`
- Integrar ao projeto

#### Avaliação
- ✅ Arquitetura entendida e documentada
- ✅ Novo módulo segue o padrão
- ✅ Sem acoplamento entre módulos

---

## 📅 SEMANA 3: Requisições HTTP e APIs REST

### Objetivos
- Entender HTTP e métodos REST
- Dominar Fetch API
- Tratar erros e promises
- Async/await

### Aula 3.1: HTTP e Fetch API
**Duração:** 2 horas

#### Conteúdo Teórico
- Métodos HTTP: GET, POST, PUT, DELETE
- Status codes: 200, 201, 400, 404, 500
- Headers e Content-Type
- Promise chain vs async/await
- Try/catch para erro handling

#### Prática Prática
**Tarefa 1:** Analisar service.js do projeto
```javascript
service.get({route})    // GET simples
service.post({route, data})  // POST com body
service.put({route, data})   // PUT (atualizar)
service.delete({route})  // DELETE
```

**Tarefa 2:** Reescrever service.js com async/await
```javascript
async get(route) {
  try {
    const response = await fetch(route, {method: 'GET'})
    if (!response.ok) throw new Error('HTTP ' + response.status)
    return await response.json()
  } catch(err) {
    console.error(err)
    throw err
  }
}
```

**Tarefa 3:** Criar novo serviço para API externa
- Consumir API pública (JSONPlaceholder, OpenWeatherMap)
- Estruturar com try/catch
- Adicionar spinner de loading

#### Avaliação
- ✅ Entende ciclo completo HTTP
- ✅ Trata erros corretamente
- ✅ Code é limpo e legível

---

### Aula 3.2: Requisições com Promises e Async/Await
**Duração:** 2 horas

#### Conteúdo Teórico
- Promise: pending, fulfilled, rejected
- `.then()`, `.catch()`, `.finally()`
- Promise.all() para requisições paralelas
- async/await syntax
- Error handling assíncrono

#### Prática Prática
**Tarefa 1:** Entender fluxo do projeto Fernanda Vieira
```javascript
// Busca eventos E tipos de eventos em paralelo
Promise.all([
  service.get({route: env.API + 'eventos'}),
  service.get({route: env.API + 'tiposDeEventos'})
]).then(([eventos, tipos]) => {
  // Processa ambas as respostas
})
```

**Tarefa 2:** Refatorar com async/await
```javascript
async function initApplication() {
  try {
    const eventos = await service.get({...})
    const tipos = await service.get({...})
    renderTable(eventos, tipos)
  } catch(err) {
    showError(err)
  }
}
```

**Tarefa 3:** Implementar retry automático
```javascript
async function fetchWithRetry(url, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      return await fetch(url)
    } catch(err) {
      if (i === retries - 1) throw err
      await delay(1000 * Math.pow(2, i)) // exponential backoff
    }
  }
}
```

#### Avaliação
- ✅ Code é assíncrono e não bloqueia
- ✅ Erros são capturados corretamente
- ✅ UI mostra estado de loading

---

## 📅 SEMANA 4: Manipulação de DOM e Eventos

### Objetivos
- Selecionar elementos eficientemente
- Manipular atributos e classes
- Trabalhar com eventos
- Event delegation

### Aula 4.1: Seletores e Manipulação de DOM
**Duração:** 2 horas

#### Conteúdo Teórico
- querySelector vs getElementById
- querySelectorAll e loops
- textContent vs innerHTML
- classList: add, remove, toggle
- setAttribute e removeAttribute
- Creating elements: createElement

#### Prática Prática
**Tarefa 1:** Analisar eventos/index.js
```javascript
// Criar elemento dinamicamente
const tr = document.createElement('tr')
const th = document.createElement('th')
th.innerText = e.id
tr.appendChild(th)
tbody.append(tr)
```

**Tarefa 2:** Refatorar com innerHTML
```javascript
tbody.innerHTML += `
  <tr>
    <th>${e.id}</th>
    <td>${e.nome}</td>
  </tr>
`
```

**Tarefa 3:** Criar função utilitária
```javascript
function createTableRow(data) {
  return `<tr>
    <th>${data.id}</th>
    <td>${data.nome}</td>
  </tr>`
}
```

#### Avaliação
- ✅ DOM é manipulado eficientemente
- ✅ Sem memory leaks (listeners removidos)
- ✅ Code é legível e reutilizável

---

### Aula 4.2: Eventos e Event Delegation
**Duração:** 2 horas

#### Conteúdo Teórico
- addEventListener vs onevent
- Event object (target, preventDefault, stopPropagation)
- Bubbling vs Capturing
- Event delegation pattern
- removeEventListener

#### Prática Prática
**Tarefa 1:** Analisar eventos do projeto
```javascript
// Evento de botão deletar
iRemover.addEventListener('click', function() {
  service.delete({route: env.API + 'eventos/' + e.id})
})

// Evento de submit do form
form.addEventListener('submit', function(event) {
  event.preventDefault()
  // Validar e enviar dados
})
```

**Tarefa 2:** Implementar event delegation
```javascript
// Ao invés de adicionar listener em cada botão delete
// Adicionar uma única vez na tabela
tbody.addEventListener('click', (e) => {
  if (e.target.classList.contains('btn-delete')) {
    const id = e.target.closest('tr').dataset.id
    deleteEvent(id)
  }
})
```

**Tarefa 3:** Implementar keyboard shortcuts
```javascript
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal()
  if (e.ctrlKey && e.key === 's') saveForm()
})
```

#### Avaliação
- ✅ Event delegation implementado
- ✅ Previne comportamentos padrão quando necessário
- ✅ Sem duplicação de listeners

---

## 📅 SEMANA 5: Formulários e Validação

### Objetivos
- Validação HTML5 e JavaScript
- Mascaras de entrada
- Feedback visual
- FormData API

### Aula 5.1: Validação de Formulários
**Duração:** 2 horas

#### Conteúdo Teórico
- Validação HTML5 (required, minlength, pattern, type)
- Constraint validation API
- Mensagens de erro customizadas
- Validação cruzada (campo A depende de B)
- CSS classes: valid, invalid

#### Prática Prática
**Tarefa 1:** Analisar validação em cadastro.html
```html
<input type="tel" minlength="15" maxlength="15" required />
<input type="email" required />
<input type="date" required />
<input type="checkbox" required /> <!-- Termos -->
```

**Tarefa 2:** Implementar validação JavaScript
```javascript
form.addEventListener('submit', (e) => {
  if (!form.checkValidity()) {
    e.preventDefault()
    e.stopPropagation()
  }
  form.classList.add('was-validated')
})
```

**Tarefa 3:** Validação customizada
```javascript
function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}

function validatePhone(phone) {
  // Validar formato (XX) 9XXXX-XXXX
  return /^\(\d{2}\)\s9\d{4}-\d{4}$/.test(phone)
}
```

#### Avaliação
- ✅ Validação HTML5 funciona
- ✅ Mensagens de erro são claras
- ✅ Evita submissão de dados inválidos

---

### Aula 5.2: Mascaras e FormData
**Duração:** 2 horas

#### Conteúdo Teórico
- Input masks com regex
- Formatação em tempo real
- FormData API
- Serialização de dados
- Integração com service

#### Prática Prática
**Tarefa 1:** Entender mascara.js do projeto
```javascript
// Telefone: remove tudo, aplica padrão
telefone(value) {
  return value.replace(/\D/g, "")
    .replace(/^(\d{2})(\d)/g, "($1) $2")
    .replace(/(\d)(\d{4})$/, "$1-$2")
}

// CEP: remove tudo, aplica padrão
cep(value) {
  return value.replace(/\D/g, "")
    .replace(/^(\d{5})(\d{3})/, "$1-$2")
}
```

**Tarefa 2:** Aplicar mascaras em inputs.js
```javascript
input.telefone.addEventListener("keyup", (e) => {
  e.target.value = mascara.telefone(e.target.value)
})

input.cep.addEventListener("keyup", (e) => {
  e.target.value = mascara.cep(e.target.value)
})
```

**Tarefa 3:** Usar FormData para coletar dados
```javascript
const formData = new FormData(form)
const dados = Object.fromEntries(formData)

// Enviar para API
service.post({route: env.API + 'eventos', data: dados})
```

#### Avaliação
- ✅ Mascaras funcionam em tempo real
- ✅ FormData coleta dados corretamente
- ✅ Dados são enviados no formato correto

---

## 📅 SEMANA 6: Integração com APIs Externas

### Objetivos
- Consumir APIs externas
- Lidar com CORS
- Implementar cache
- Tratamento de erros

### Aula 6.1: ViaCEP - Preenchimento Automático
**Duração:** 2 horas

#### Conteúdo Teórico
- CORS e permissões cross-origin
- API pública vs privada
- Rate limiting
- Debouncing e throttling
- Error handling em APIs externas

#### Prática Prática
**Tarefa 1:** Analisar integração ViaCEP em inputs.js
```javascript
input.cep.addEventListener("change", function(event) {
  // Debounce de 500ms
  clearTimeout(timer)
  timer = setTimeout(() => {
    let cep = input.cep.value
    if (cep.length < 8) return
    
    // Buscar endereço
    service.get({
      route: `https://viacep.com.br/ws/${cep}/json/`
    }).then(result => {
      // Preencher campos
      input.rua.value = result.logradouro
      input.bairro.value = result.bairro
      input.municipio.value = result.localidade
      input.estado.value = result.uf
    })
  }, 500)
})
```

**Tarefa 2:** Implementar feedback visual
```javascript
cepCarregando.style.display = 'block'  // Mostra spinner

// Após resposta
if (result.erro) {
  cepInvalido.style.display = 'block'  // Mostra erro
} else {
  cepValido.style.display = 'block'    // Mostra sucesso
}
```

**Tarefa 3:** Implementar cache
```javascript
const cepCache = {}

async function buscarCEP(cep) {
  if (cepCache[cep]) return cepCache[cep]
  
  const result = await service.get({
    route: `https://viacep.com.br/ws/${cep}/json/`
  })
  
  cepCache[cep] = result
  return result
}
```

#### Avaliação
- ✅ CEP busca endereço corretamente
- ✅ Validação de CEP funciona
- ✅ Feedback visual é claro

---

### Aula 6.2: CRUD Completo e Sincronização
**Duração:** 2 horas

#### Conteúdo Teórico
- REST principles (GET, POST, PUT, DELETE)
- Padrão de resposta API
- Sincronização entre páginas
- Optimistic updates
- Undo/Redo

#### Prática Prática
**Tarefa 1:** Mapear fluxo CRUD do projeto
```
CREATE: POST /eventos
READ:   GET /eventos ou GET /eventos/{id}
UPDATE: PUT /eventos/{id}
DELETE: DELETE /eventos/{id}
```

**Tarefa 2:** Implementar CREATE no cadastro.js
```javascript
service.post({
  route: env.API + 'eventos',
  data: dados
}).then(result => {
  if (result) {
    alerts.criado()
    form.reset()
    // Redirecionar ou atualizar lista
  }
}).catch(err => {
  alerts.erro(err)
})
```

**Tarefa 3:** Implementar UPDATE
```javascript
if (id) {
  service.put({
    route: env.API + 'eventos/' + id,
    data: dados
  }).then(result => {
    alerts.alterado()
  })
}
```

**Tarefa 4:** Implementar DELETE com confirmação
```javascript
if (confirm('Tem certeza que deseja deletar?')) {
  service.delete({
    route: env.API + 'eventos/' + e.id
  }).then(() => {
    tbody.removeChild(tr)  // Remove da UI
    alerts.deletado()
  })
}
```

#### Avaliação
- ✅ CRUD funciona completo
- ✅ Confirmações e feedbacks apropriados
- ✅ Sincronização entre páginas

---

## 📅 SEMANA 7: Projeto Prático Integrado

### Objetivos
- Aplicar tudo aprendido
- Criar features novas
- Debug e otimização
- Code review

### Aula 7.1: Expansões do Projeto
**Duração:** 2 horas

#### Tarefas
**Tarefa 1: Busca e Filtro**
```javascript
// Adicionar input de busca em index.html
<input type="text" id="searchEvento" placeholder="Buscar...">

// Filtrar tabela em tempo real
searchEvento.addEventListener('keyup', (e) => {
  const termo = e.target.value.toLowerCase()
  Array.from(tbody.querySelectorAll('tr')).forEach(tr => {
    const visivel = tr.innerText.toLowerCase().includes(termo)
    tr.style.display = visivel ? '' : 'none'
  })
})
```

**Tarefa 2: Paginação**
```javascript
function paginarTabela(dados, porPagina = 10) {
  return {
    total: dados.length,
    paginas: Math.ceil(dados.length / porPagina),
    ir: (numPagina) => {
      const inicio = (numPagina - 1) * porPagina
      return dados.slice(inicio, inicio + porPagina)
    }
  }
}
```

**Tarefa 3: Exportação CSV**
```javascript
function exportarCSV() {
  let csv = 'ID,Nome,Telefone,Data\n'
  eventos.forEach(e => {
    csv += `${e.id},"${e.nome}",${e.telefone},${e.data}\n`
  })
  
  const blob = new Blob([csv], {type: 'text/csv'})
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'eventos.csv'
  a.click()
}
```

**Tarefa 4: Confirmação de Delete com Modal**
```javascript
// Bootstrap Modal para confirmar
const modal = new bootstrap.Modal(document.getElementById('deleteModal'))
modal.show()

// Se confirmar
confirmDeleteBtn.addEventListener('click', () => {
  service.delete({route: env.API + 'eventos/' + eventoId})
  modal.hide()
})
```

#### Avaliação
- ✅ Cada feature funciona corretamente
- ✅ Code segue padrão do projeto
- ✅ UI é intuitiva

---

### Aula 7.2: Otimização e Code Review
**Duração:** 2 horas

#### Tarefas
**Tarefa 1: Performance**
- Medir tempo de carregamento
- Identificar requisições lentas
- Implementar lazy loading

**Tarefa 2: Acessibilidade**
- Adicionar labels a inputs
- Testar com screen reader
- Adicionar alt text em imagens
- Testar com teclado (Tab)

**Tarefa 3: Limpeza de Código**
- Remover código duplicado
- Refatorar funções grandes
- Adicionar comentários
- Verificar linter (ESLint)

**Tarefa 4: Segurança**
- Validar dados no servidor
- Escapar HTML (XSS protection)
- Validar tokens (se houver)
- Revisar CORS

#### Avaliação
- ✅ Code é limpo e bem documentado
- ✅ Sem erros de console
- ✅ Acessibilidade testada

---

## 📅 SEMANA 8: Deploy e Boas Práticas

### Objetivos
- Preparar projeto para produção
- Hospedagem
- Monitoramento
- Documentação

### Aula 8.1: Preparação para Produção
**Duração:** 2 horas

#### Conteúdo
**Minificação e Bundle**
```bash
npm install --save-dev webpack webpack-cli
npm install --save-dev @babel/core @babel/preset-env babel-loader
```

**Variáveis de Ambiente**
```javascript
// .env.development
API_URL=http://localhost:3000

// .env.production
API_URL=https://api.fernandavieraphoto.com

// main.js
const API_URL = process.env.API_URL
```

**Checklist Pré-Deploy**
- ✅ Remover console.log em produção
- ✅ Adicionar tratamento de erro robusto
- ✅ Testar em diferentes navegadores
- ✅ Otimizar imagens
- ✅ Verificar links quebrados
- ✅ Validar formulários

#### Prática
**Tarefa 1: Preparar project.json**
```json
{
  "scripts": {
    "dev": "serve",
    "build": "webpack --mode production",
    "start": "webpack --mode development --watch"
  }
}
```

**Tarefa 2: Criar arquivo .env**
```
API_URL=http://127.0.0.1:3000
ENV=development
DEBUG=true
```

**Tarefa 3: Configurar HTTPS em dev**
```javascript
// Gerar certificado auto-assinado
// Configurar servidor local com HTTPS
```

#### Avaliação
- ✅ Build process funciona
- ✅ Variáveis de ambiente corretas
- ✅ Sem erros em console

---

### Aula 8.2: Hospedagem e Monitoramento
**Duração:** 2 horas

#### Opções de Hospedagem
1. **GitHub Pages** (estático)
2. **Vercel** (estático + serverless)
3. **Netlify** (estático + CI/CD)
4. **Heroku** (com backend)
5. **DigitalOcean** (VPS)

#### Deploy no GitHub Pages
```bash
# Criar repositório
git init
git add .
git commit -m "Initial commit"

# Push para GitHub
git remote add origin https://github.com/user/projeto.git
git push -u origin main

# Habilitar Pages nas settings
# Acessar https://user.github.io/projeto
```

#### Deploy no Vercel
```bash
npm install -g vercel
vercel login
vercel deploy
```

#### Monitoramento
```javascript
// Google Analytics
<!-- Global site tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>

// Sentry para erros
import * as Sentry from "@sentry/browser"
Sentry.init({dsn: "https://key@sentry.io/projectid"})
```

#### Tarefa Final - Projeto Completo
1. Fazer fork do projeto
2. Adicionar 3 features novas
3. Deploy em plataforma gratuita
4. Documentar no README
5. Apresentar em 5 minutos

#### Avaliação Final
- ✅ Projeto funciona em produção
- ✅ Documentação completa
- ✅ Features novas implementadas
- ✅ Code bem estruturado
- ✅ Pode ser mantido por outro dev

---

## 📊 Avaliação Geral

### Critérios
| Critério | Peso |
|----------|------|
| Participação em aula | 10% |
| Tarefas práticas | 40% |
| Projeto final | 40% |
| Code quality | 10% |

### Projeto Final - Requisitos
- [ ] CRUD completo funciona
- [ ] API integrada
- [ ] Validação de entrada
- [ ] Tratamento de erro
- [ ] Interface responsiva
- [ ] Código documentado
- [ ] Deploy funcional
- [ ] README com instruções

### Rubricas de Code Quality
**Excelente (9-10)**
- Código limpo e bem organizado
- Sem erros ou warnings
- Totalmente comentado
- Reutilizável

**Bom (7-8)**
- Código funcional
- Poucos warnings
- Bem estruturado
- Documentação adequada

**Satisfatório (5-6)**
- Código funciona
- Alguns warnings
- Estrutura básica
- Documentação mínima

**Insuficiente (<5)**
- Código com erros
- Muitos warnings
- Sem estrutura
- Sem documentação

---

## 🎓 Recursos Adicionais

### Documentação
- [MDN Web Docs](https://developer.mozilla.org/)
- [JavaScript.info](https://javascript.info/)
- [Bootstrap 5 Docs](https://getbootstrap.com/docs/)
- [Fetch API Specs](https://fetch.spec.whatwg.org/)

### Ferramentas
- VSCode + Extensions (ES7+, Bootstrap intellisense)
- DevTools do navegador (F12)
- JSONPlaceholder (mock API)
- Postman (testar APIs)

### Práticas Recomendadas
- Commit frequente com mensagens claras
- Pull requests com descrição
- Code review com colega
- Testes manuais em múltiplos navegadores

---

## 💡 Dicas de Ensino

### Para o Professor
1. **Primeiras aulas:** Foco em conceitos, depois prática
2. **Exemplos vivos:** Código do projeto, não teoria pura
3. **Debugging colaborativo:** Mostrar como encontrar erros
4. **Encourage experiments:** Deixar alunos brincar com código
5. **Feedback construtivo:** Corrigir sem desmotivar

### Para os Alunos
1. **Type along:** Digitar código, não copiar
2. **Brincar com valores:** Alterar dados para ver efeito
3. **Ler erros:** Console é seu amigo
4. **Documentar enquanto aprende:** Resumos pessoais
5. **Compartilhar aprendizado:** Ensinar outro colega

---

## 📝 Conclusão

Este curso prepara alunos para:
- ✅ Entender arquitetura web moderna
- ✅ Trabalhar com APIs REST
- ✅ Escrever código modular e reutilizável
- ✅ Implementar interfaces responsivas
- ✅ Deploy em produção
- ✅ Estar pronto para mercado de trabalho

**Projeto Fernanda Vieira Photos** é um exemplo real de aplicação profissional que combina:
- HTML5 semântico
- CSS com Bootstrap
- JavaScript moderno (ES6+)
- APIs REST
- Integração com terceiros
- Boas práticas de código

---

**Criado em:** 29 de janeiro de 2026  
**Versão:** 1.0
