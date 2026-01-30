import mascara from "../utils/mascara.js";
import { service } from "../services/service.js";
import { env } from "../env.js";

async function iniciaInputs() {

    const cepCarregando = document.getElementById('cepCarregando');
    const buttonReset = document.getElementById('buttonReset');
    const cepInvalido = document.getElementById('cepInvalido');
    const cepValido = document.getElementById('cepValido');
    const alertContainer = document.getElementById('alert');

    let timer = null;

    let input = {

    rua:  document.getElementById('rua'),
    bairro: document.getElementById('bairro'),
    municipio: document.getElementById('municipio'),
    estado: document.getElementById('estado'),
    numero: document.getElementById('numero'),
    data:  document.getElementById('data'),
    inicio:  document.getElementById('inicio'),
    fim:  document.getElementById('fim'),
    tipoEvento: document.getElementById("tipoEvento"),
    nome: document.getElementById("nome"),
    telefone: document.getElementById("telefone"),
    email: document.getElementById("email"),
    quantidadeDePessoas: document.getElementById("quantidadeDePessoas"),
    cep: document.getElementById('cep'),
    detalhes: document.getElementById('detalhes'),
    complemento: document.getElementById('complemento'),
    termos: document.getElementById('termos')
    };

    // aplicando mascaras em telefone e cep
    input.telefone.addEventListener("keyup", function(event) {
    event.target.value = mascara.telefone(event.target.value);
    });

    input.cep.addEventListener("keyup", function(event) {
    event.target.value = mascara.cep(event.target.value);
    });


    input.data.min = new Date().toLocaleDateString('en-CA');


    input.cep.addEventListener("change", function(event) {
        cepValido.style.display = 'none';
        cepInvalido.style.display = 'none';
        cepCarregando.style.display = 'block';

        clearTimeout(timer);
        timer = setTimeout(function () {
    
        let cep = input.cep.value
        if (cep.length < 8) return;
    
        service.get({
            route: `https://viacep.com.br/ws/${cep}/json/`
        }).then(result => {
            if (result.erro) {
            cepValido.style.display = 'none';
            cepCarregando.style.display = 'none';
            cepInvalido.style.display = 'block';
            
            input.rua.value = '';
            input.bairro.value = '';
            input.municipio.value = '';
            input.estado.value = null;
            return;
            }
            cepInvalido.style.display = 'none';
            cepCarregando.style.display = 'none';
            cepValido.style.display = 'block';

            input.rua.value = result.logradouro;
            input.bairro.value = result.bairro;
            input.municipio.value = result.localidade
            input.estado.value = result.uf
    
            input.numero.focus();
    
        }).catch(err => {
            console.log('erro ao consultar cep, ',err);
            
            cepInvalido.style.display = 'block';
        });
        }, 500);

    });

    const tiposEvento = await service.get({route: env.API + 'tiposDeEventos'});
    tiposEvento.forEach(element => {
        const newInput = document.createElement('option');
        newInput.value = element.value;
        newInput.text = element.label;
        input.tipoEvento.append(newInput)
    });

    buttonReset.addEventListener('click', function(event) {
        cepValido.style.display = 'none';
        cepInvalido.style.display = 'none';
        cepCarregando.style.display = 'none';
        alertContainer.innerHTML = '';
        history.replaceState({}, '', 'cadastro.html');

    });


    return input;
}

export default iniciaInputs;