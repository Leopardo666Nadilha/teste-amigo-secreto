let listaAmigos = [];

function adicionar(){
    let nomeAmigo = document.getElementById("nome-amigo").value;
    if (nomeAmigo.trim() == "") {
        alert("Por favor insira um nome válido.");
        return;
    }
    else if (listaAmigos.includes(nomeAmigo)) {
        alert("Este amigo já está na lista.");
        return;
    }
    else {
        listaAmigos.push(nomeAmigo);
        atualizarLista();
        document.getElementById("nome-amigo").value = "";
    }
}

function sortear(){
    if (listaAmigos.length < 2) {
        alert("Precisa de pelo menos 2 nomes para realizar o sorteio.");
        return;
    }else {
        let sorteio = embaralhar([...listaAmigos]);
         for (let i = 0; i < listaAmigos.length; i++) {
            if (listaAmigos[i] === sorteio[i]) {
                return sortear();
            }
        }
        let resultado = "";
        for (let i = 0; i < listaAmigos.length; i++) {
            resultado += `${listaAmigos[i]} → ${sorteio[i]}<br>`;
        }
        
        document.getElementById("lista-sorteio").innerHTML = resultado;
    }
}

function atualizarLista() {
    document.getElementById("lista-amigos").innerHTML = listaAmigos.join("<br>");
}

function embaralhar(array) {
        for (let i = array.length - 1; i > 0; i--) {
            let j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    return array;
}

function reiniciar() {
    listaAmigos = [];
    atualizarLista();
    document.getElementById("lista-sorteio").innerHTML = "";
}