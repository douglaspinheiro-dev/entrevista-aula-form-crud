
import { service } from "../services/service.js";
import { env } from "../env.js";
import alerts from "../utils/alerts.js";
import iniciaInputs from "./inputs.js";

document.addEventListener('DOMContentLoaded', (event) => {
  initApplication();
});

async function initApplication() {
  const input = await iniciaInputs();
  const queryString = window.location.search;
  
  let form = document.getElementById('formCadastro');
  let id;
  if (queryString) {
    const urlParams = new URLSearchParams(queryString);
    // 3. Obtém o valor de um parâmetro específico
    id = urlParams.get('id'); // 'livro'
  }

  if (id) {
    service.get({
      route: env.API + 'eventos/' + id,
    }).then(result => {

      // assim seria se fizesse manualmente

      // input.tipoEvento.value = result.tipoEvento;
      // input.nome.value = result.nome;
      // input.ddd.value = result.ddd;
      // input.telefone.value = result.telefone;
      // input.email.value = result.email;
      // input.data.value = result.data;
      // input.quantidadeDePessoas.value = result.quantidadeDePessoas;
      // input.cep.value = result.cep;
      // input.rua.value = result.rua;
      // input.numero.value = result.numero;
      // input.bairro.value = result.bairro;
      // input.municipio.value = result.municipio;
      // input.estado.value = result.estado;
      // input.detalhes.value = result.detalhes;
      // input.complemento.value = result.complemento;
      // input.termos.checked = result.termos;

      Object.keys(input).forEach(campo => {
        input[campo].value = result[campo];
      })
      input.termos.checked = result.termos;

    });

  } 

  form.addEventListener('submit', function(event) {
    event.preventDefault();
    event.stopPropagation();

    console.log("event submit");
    
    const formData = new FormData(form);
    const dados = Object.fromEntries(formData);
    
    if (id) {
      // alterar o formulário
      service.put({
        route:  env.API + 'eventos/' + id,
        data: dados
      }).then(result => {
        if (result) alerts.alterado();
      }).catch(err => {
        alerts.erro(err);
      })

    } else {
      // gravar novo registro

      service.post({
        route: env.API + 'eventos',
        data: dados
      }).then(result => {
        
        if (result) {
          buttonReset.click();
          // history.replaceState({}, '', 'cadastro.html?id=' + result.id);
          alerts.criado();
        }
      }).catch(err => {
        alerts.erro(err);
      })
      
    }
  })
}
  


