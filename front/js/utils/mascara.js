export default {
    telefone: function (value) {

        return value.replace(/\D/g, "")
        // removendo tudo o que não é dígito
            .replace(/^(\d{2})(\d)/g, "($1) $2")
            // colocando parênteses em volta dos dois primeiros dígitos
            .replace(/(\d)(\d{4})$/, "$1-$2")
            // colocando hífen entre o quarto e o quinto dígitos
    },
    cep:  function (value) {
        return value.replace(/\D/g, "")
        // Remove tudo o que não é dígito
            .replace(/^(\d{5})(\d{3})/, "$1-$2");
            // Coloca hífen entre o quinto e o sexto dígitos
    }
}