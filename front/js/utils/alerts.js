const alertContainer = document.getElementById('alert');
function clearAlerts() {
  setTimeout(() => {
    alertContainer.innerHTML = '';
  }, 5000);
}
export default {
  criado() {
    alertContainer.innerHTML = `
      <div class="alert alert-success mt-4" role="alert" id="alert-criado">
        Cadastro efetuado com sucesso!
      </div>
    `;
    clearAlerts()
  },

  alterado() {
    alertContainer.innerHTML = `
      <div class="alert alert-success mt-4" role="alert" id="alert-alterado">
        Cadastro alterado com sucesso!
      </div>
    `;
    clearAlerts()
  },
  erro(err) {
    alertContainer.innerHTML = `
      <div class="alert alert-danger mt-4" role="alert" id="alert-erro">
        Ocorreu um erro: ${err.message}
      </div>
    `;
    
  }
};