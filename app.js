let listaAmigos = [];

function adicionarAmigo() {
    let nomeAdicionado = document.getElementById("amigo").value;
    if (listaAmigos.includes(nomeAdicionado)) {
        alert("Esse amigo já foi adicionado.");
        document.getElementById("amigo").value = "";
    } else if (nomeAdicionado == "") {
        alert("Digite um nome.");
    } else {
        listaAmigos.push(nomeAdicionado);
        document.getElementById("amigo").value = "";
        document.getElementById("listaAmigos").textContent = listaAmigos + "\n";
    }

}

function sortearAmigo() {
    let numeroAmigos = listaAmigos.length;
    let numeroSorteado = parseInt(Math.random() * numeroAmigos + 1);
    let amigoSorteado = listaAmigos[numeroSorteado - 1];
    document.getElementById("resultado").textContent = "O amigo sorteado é " + amigoSorteado + "!";
}

