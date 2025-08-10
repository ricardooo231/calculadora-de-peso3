body {
    background-image: url('https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif'); /* Gato dançando */
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    font-family: 'Comic Sans MS', cursive; /* Fonte tosca */
    text-align: center;
    color: #00ff00; /* Verde limão */
    margin: 0;
    padding: 20px;
}
h1 {
    font-size: 3em;
    text-shadow: 3px 3px #000;
    margin-bottom: 20px;
}
.container {
    background-color: rgba(0, 0, 0, 0.7); /* Fundo preto semi-transparente */
    padding: 20px;
    border-radius: 10px;
    display: inline-block;
}
body {
    background-color: #f4f4f4; /* Cinza claro */
    font-family: Arial, sans-serif; /* Fonte séria */
    text-align: center;
    color: #333; /* Cinza escuro */
    margin: 0;
    padding: 20px;
}
h1 {
    font-size: 2.5em;
    color: #2c3e50; /* Azul escuro */
    margin-bottom: 20px;
}
.container {
    background-color: #fff; /* Fundo branco */
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1); /* Sombra suave */
    display: inline-block;
    max-width: 400px;
}
label {
    font-size: 1.2em;
    color: #2c3e50; /* Azul escuro */
body {
    background-color: #f4f4f4; /* Cinza claro */
    font-family: Arial, sans-serif; /* Fonte séria */
    text-align: center;
    color: #333; /* Cinza escuro */
    margin: 0;
    padding: 20px;
}
h1 {
    font-size: 2.5em;
    color: #2c3e50; /* Azul escuro */
    margin-bottom: 20px;
}
.container {
    background-color: #fff; /* Fundo branco */
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1); /* Sombra suave */
    display: inline-block;
    max-width: 400px;
}
label {
    font-size: 1.2em;
    color: #2c3e50; /* Azul escuro */
    display: block;
    margin: 10px 0 5px;
}
input {
    font-size: 1em;
    padding: 10px;
    border: 1px solid #ccc; /* Borda cinza */
function calcularPeso() {
    const nome = document.getElementById("nome").value;
    const peso = document.getElementById("peso").value;

    if (nome === "" || peso === "") {
        alert("Por favor, preencha todos os campos corretamente.");
    } else if (isNaN(peso) || peso <= 0) {
        alert("Por favor, insira um peso válido (maior que zero).");
    } else {
        alert(`Olá, ${nome}, você tem ${peso} kg!`);
    }
}