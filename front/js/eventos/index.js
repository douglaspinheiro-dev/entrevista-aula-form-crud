
import { service } from "../services/service.js";
import { env } from "../env.js"
import alerts from "../utils/alerts.js";


document.addEventListener('DOMContentLoaded', (event) => {
  console.log("event DOMContentLoaded");

  initApplication();

});

async function initApplication() {

  let tbody = document.querySelector("#tbody")
  
  const eventos = await service.get({
    route: env.API + 'eventos'
  }).catch(err => alerts.erro(err));

  const tiposEventos = await service.get({
    route: env.API + 'tiposDeEventos'
  }).catch(err => alerts.erro(err));


  eventos.forEach(e => {
    Object.keys(e).forEach(campo => {
      e[campo] = e[campo] === null ? '' : e[campo];
    })

    const tr = document.createElement('tr');

    const thId = document.createElement('th');
    thId.innerText = e.id;

    const tdTipoEvento = document.createElement('td'); 
    const labelTipoEvento = tiposEventos.find(te => te.value === e.tipoEvento).label;

    tdTipoEvento.innerText = labelTipoEvento;
    const tdNome = document.createElement('td'); 
    tdNome.innerText = e.nome;

    const tdTelefone = document.createElement('td'); 
    tdTelefone.innerText = `${e.telefone}`;

    const tdEmail = document.createElement('td'); 
    tdEmail.innerText = e.email;

    const tdData = document.createElement('td'); 
    const data = e.data.split('-').reverse().join('/')
    tdData.innerText = `${data} - ${e.inicio} às ${e.fim}`;

    const tdQuantidadeDePessoas = document.createElement('td'); 
    tdQuantidadeDePessoas.innerText = e.quantidadeDePessoas;

    const tdEndereco = document.createElement('td'); 
    tdEndereco.innerText = `${e.bairro} - ${e.municipio}`;
    // tdEndereco.innerText = `${e.rua}, ${e.numero} - ${e.bairro} - ${e.municipio} - ${e.estado}`;

    const tdAcoes = document.createElement('td'); 

    const aEditar = document.createElement('a');
    aEditar.href = `cadastro.html?id=${e.id}`;
    const iEditar = document.createElement('i');
    iEditar.classList.add('bi', 'bi-pencil');
    aEditar.appendChild(iEditar);
    const iRemover = document.createElement('i');
    iRemover.classList.add('bi', 'bi-trash');
    iRemover.style.cursor = 'pointer';  

    iRemover.addEventListener('click', function() {
      service.delete({
        route: env.API + 'eventos/' + e.id
      }).then(() => {
        tbody.removeChild(tr);
      }).catch(err => {
        alerts.erro(err);
      });
      
    });


    tdAcoes.appendChild(aEditar);
    tdAcoes.appendChild(document.createTextNode(' '));
    tdAcoes.appendChild(iRemover);

    tr.appendChild(thId);
    tr.appendChild(tdData);
    tr.appendChild(tdTipoEvento);
    tr.appendChild(tdNome);
    tr.appendChild(tdTelefone);
    // tr.appendChild(tdEmail);
    tr.appendChild(tdQuantidadeDePessoas);
    tr.appendChild(tdEndereco);
    tr.appendChild(tdAcoes);

    tbody.append(tr); 
  });
  document.getElementById("tabelaEventos").classList.remove("invisible");

  

}    


