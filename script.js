function enviarFormulario() {
    console.log("Apertou")

    let contaCliente = new Object()

    contaCliente.nome = document.getElementById('nome').value
    contaCliente.sobrenome = document.getElementById('sobrenome').value
    contaCliente.nascimento = document.getElementById('nascimento').value
    contaCliente.rg = document.getElementById('rg').value
    contaCliente.cpf = document.getElementById('cpf').value
    contaCliente.nacionalidade = document.getElementById('nacionalidade').value
    contaCliente.naturalidade = document.getElementById('naturalidade').value
    contaCliente.altura = document.getElementById('altura').value
    contaCliente.peso = document.getElementById('peso').value

    let meuJSON = JSON.stringify(contaCliente)

    console.log(meuJSON)
    console.log(contaCliente)
}
