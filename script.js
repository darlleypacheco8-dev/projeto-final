let produtos = [
  {
    nome: "mouse",
    preco: 80,
    imagem:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?w=300",
  },
  {
    nome: "teclado",
    preco: 120,
    imagem:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300",
  },
  {
    nome: "headset",
    preco: 150,
    imagem:
      "https://images.unsplash.com/photo-1599669454699-248893623440?w=300",
  },
  {
    nome: "monitor",
    preco: 700,
    imagem:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300",
  },
  {
    nome: "mousepad",
    preco: 45,
    imagem:
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=300",
  },
  {
    nome: "webcam",
    preco: 180,
    imagem:
      "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=300",
  },
  {
    nome: "teclado gamer",
    preco: 200,
    imagem:
      "https://images.unsplash.com/photo-1595225476474-87563907a212?w=300",
  },
];

let carrinho = [];

function mostrarMensagem(texto) {
  let mensagem = document.getElementById("mensagem");

  mensagem.innerText = texto;
  mensagem.style.display = "block";
}

function mostrarProdutos(lista = produtos) {
  let area = document.getElementById("produtos");

  area.innerHTML = "";

  if (lista.length === 0) {
    area.innerHTML = "<p>nenhum produto encontrado.</p>";
    return;
  }

  lista.forEach(function (produto) {
    let index = produtos.indexOf(produto);

    area.innerHTML += `
            <div class="produto">
                <img src="${produto.imagem}" alt="${produto.nome}">
                <h3>${produto.nome}</h3>
                <p>R$ ${produto.preco.toFixed(2).replace(".", ",")}</p>

                <button onclick="adicionarCarrinho(${index})">
                    adicionar ao carrinho
                </button>
            </div>
        `;
  });
}

function buscarProduto() {
  let pesquisa = document.getElementById("pesquisa").value.toLowerCase();

  let resultado = produtos.filter(function (produto) {
    return produto.nome.includes(pesquisa);
  });

  mostrarProdutos(resultado);
}

function adicionarCarrinho(index) {
  carrinho.push(produtos[index]);

  atualizarCarrinho();

  mostrarMensagem("produto adicionado ao carrinho!");
}

function atualizarCarrinho() {
  let area = document.getElementById("itens");
  let total = 0;

  area.innerHTML = "";

  carrinho.forEach(function (produto, index) {
    area.innerHTML += `
            <p>
                ${produto.nome} - R$ ${produto.preco.toFixed(2).replace(".", ",")}
                <button onclick="removerProduto(${index})">
                    remover
                </button>
            </p>
        `;

    total += produto.preco;
  });

  if (carrinho.length === 0) {
    area.innerHTML = "<p>seu carrinho está vazio.</p>";
  }

  document.getElementById("total").innerText = total
    .toFixed(2)
    .replace(".", ",");

  document.getElementById("contador").innerText = carrinho.length;
}

function removerProduto(index) {
  carrinho.splice(index, 1);
  atualizarCarrinho();

  mostrarMensagem("produto removido do carrinho!");
}

function limparCarrinho() {
  carrinho = [];
  atualizarCarrinho();

  mostrarMensagem("carrinho limpo!");
}

function abrirCarrinho() {
  document.getElementById("carrinho").style.display = "block";

  document.getElementById("carrinho").scrollIntoView({
    behavior: "smooth",
  });
}

function fecharCarrinho() {
  document.getElementById("carrinho").style.display = "none";
}

function finalizarCompra() {
  if (carrinho.length === 0) {
    mostrarMensagem("seu carrinho está vazio!");
  } else {
    let mensagem = "Olá! Gostaria de finalizar minha compra:\n\n";
    let total = 0;

    carrinho.forEach((item) => {
      mensagem += `- ${item.nome}: R$ ${item.preco.toFixed(2)}\n`;
      total += item.preco;
    });

    mensagem += `\nTotal da compra: R$ ${total.toFixed(2)}`;

    const telefone = "5533987395971"; // DDD + número
    const url = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;

    window.open(url, "_blank");

    carrinho = [];
    atualizarCarrinho();
    fecharCarrinho();

    mostrarMensagem("compra realizada com sucesso!");
  }
}

mostrarProdutos();
atualizarCarrinho();
