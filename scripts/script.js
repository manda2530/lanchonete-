const inputPedido = document.getElementById("inputPedido");
const btnAdicionar = document.getElementById("btnAdicionar");
const listaPedidos = document.getElementById("listaPedidos");
const btnAtender = document.getElementById("btnAtender");
const pedidoAtual = document.getElementById("pedidoAtual");

let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];

function mostrarPedidos() {
    listaPedidos.innerHTML = "";

    pedidos.forEach(function(pedido, indice) {

        const li = document.createElement("li");
        li.innerText = pedido.texto;

        if (pedido.pronto === true) {
            li.style.textDecoration = "line-through";
        }

        li.addEventListener("click", function() {

            pedido.pronto = !pedido.pronto;

            salvarPedidos();
            mostrarPedidos();
        });

        const btnRemover = document.createElement("button");
        btnRemover.innerText = "❌";

        btnRemover.addEventListener("click", function(event) {

            event.stopPropagation();

            pedidos.splice(indice, 1);

            salvarPedidos();
            mostrarPedidos();
        });

        li.appendChild(btnRemover);

        listaPedidos.appendChild(li);
    });
}

function adicionarPedido() {

    const textoPedido = inputPedido.value.trim();

    if (textoPedido === "") {
        return;
    }

    pedidos.push({
        texto: textoPedido,
        pronto: false
    });

    salvarPedidos();

    mostrarPedidos();

    inputPedido.value = "";
}

function atenderPedido() {

    if (pedidos.length === 0) {
        pedidoAtual.innerText = "Nenhum pedido sendo atendido";
        return;
    }

    const primeiroPedido = pedidos.shift();

    pedidoAtual.innerText = "Atendendo: " + primeiroPedido.texto;

    salvarPedidos();

    mostrarPedidos();
}

function salvarPedidos() {
    localStorage.setItem("pedidos", JSON.stringify(pedidos));
}

btnAdicionar.addEventListener("click", adicionarPedido);

btnAtender.addEventListener("click", atenderPedido);

mostrarPedidos();