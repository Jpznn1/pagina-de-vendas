function comprar() {
    window.location.href = "produto1.html"
}

function comprar2() {
    window.location.href = "produto2.html"
}

function comprar3() {
    window.location.href = "produto3.html"
}

function comprado(){
    window.alert("O produto já foi adicionado ao seu carrinho\nObrigado pela preferencia")
}

function enviarComentario() {

    let nome = document.getElementById("nome").value;
    let texto = document.getElementById("comentario").value;

    if(nome === "" || texto === ""){
        alert("Preencha nome e comentário");
        return;
    }

    let novoComentario = document.createElement("div");
    novoComentario.classList.add("comentarios_escritos");

    novoComentario.innerHTML = `
        <p>${texto}</p>
        <span>${nome}</span>
    `;

    document.querySelector(".comentarios").appendChild(novoComentario);

    document.getElementById("nome").value = "";
    document.getElementById("comentario").value = "";
}