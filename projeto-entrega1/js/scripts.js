// Máscara CPF
document.getElementById("cpf").addEventListener("input", function () {
    let value = this.value.replace(/\D/g, "");
    value = value.replace(/(\d{3})(\d)/, "$1.$2");
    value = value.replace(/(\d{3})(\d)/, "$1.$2");
    value = value.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
    this.value = value;
});

// Máscara Telefone
document.getElementById("telefone").addEventListener("input", function () {
    let value = this.value.replace(/\D/g, "");
    value = value.replace(/^(\d{2})(\d)/g, "($1) $2");
    value = value.replace(/(\d{5})(\d)/, "$1-$2");
    this.value = value;
});

// Máscara CEP
document.getElementById("cep").addEventListener("input", function () {
    let value = this.value.replace(/\D/g, "");
    value = value.replace(/(\d{5})(\d)/, "$1-$2");
    this.value = value;
});
