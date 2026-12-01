/* ==========================================================================
   1. MODELAGEM ORIENTADA A OBJETOS: CLASSE JOGO
   ========================================================================== */
class Jogo {
  constructor({
    id,
    titulo,
    categoria,
    preco,
    ano,
    desenvolvedor,
    descricao,
    recursos,
    dimensaoCapa,
    descricaoImagem
  }) {
    this.id = id;
    this.titulo = titulo;
    this.categoria = categoria;
    this.preco = preco;
    this.ano = ano;
    this.desenvolvedor = desenvolvedor;
    this.descricao = descricao;
    this.recursos = recursos;
    this.dimensaoCapa = dimensaoCapa;
    this.descricaoImagem = descricaoImagem;
  }

  // Formata o valor numérico para moeda brasileira (R$)
  formatarPreco() {
    return this.preco.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
  }

  // Gera o HTML completo do card para a página jogos.html
  gerarCardCatalogoHTML() {
    return `
      <article class="card-jogo-catalogo">
        <div>
          <!-- INSERIR IMAGEM AQUI -->
          <div class="espaco-imagem espaco-capa-catalogo">
            [ ESPAÇO PARA IMAGEM: ${this.descricaoImagem} - ${this.dimensaoCapa} ]
          </div>
          <span class="etiqueta-secao">${this.categoria}</span>
          <h2>${this.titulo}</h2>
          <p class="meta-card-jogo">${this.desenvolvedor} • ${this.ano}</p>
          <p class="descricao-curta-jogo">${this.descricao}</p>
        </div>

        <div class="rodape-card-jogo">
          <p class="preco-card-catalogo">${this.formatarPreco()}</p>
          <div class="acoes-card-catalogo">
            <button type="button" class="btn-steam-primario btn-adicionar-carrinho" data-id="${this.id}">
              + Carrinho
            </button>
            <a href="jogo.html?id=${this.id}" class="btn-steam-secundario">
              Detalhes
            </a>
          </div>
        </div>
      </article>
    `;
  }
}

/* ==========================================================================
   2. INSTANCIAÇÃO DOS JOGOS COMO OBJETOS DA CLASSE JOGO
   ========================================================================== */
const catalogoJogos = [
  new Jogo({
    id: 1,
    titulo: "Half-Life 2 (Edição Bronze)",
    categoria: "FPS / Ação",
    preco: 49.90,
    ano: 2004,
    desenvolvedor: "Valve Corporation",
    descricao:
      "Assuma o papel do cientista Gordon Freeman em City 17, liderando a resistência humana contra a ocupação alienígena Combine com física avançada do motor Source.",
    recursos: [
      "Campanha completa de Half-Life 2",
      "Counter-Strike: Source incluso no pacote",
      "Atualizações automáticas via plataforma Steam",
      "Suporte completo a mods da comunidade"
    ],
    dimensaoCapa: "300x400px",
    descricaoImagem: "Capa Half-Life 2 Bronze"
  }),
  new Jogo({
    id: 2,
    titulo: "Counter-Strike: Condition Zero",
    categoria: "Tático / Multiplayer",
    preco: 14.95,
    ano: 2004,
    desenvolvedor: "Valve / Ritual Entertainment",
    descricao:
      "Inclui o clássico Counter-Strike 1.6 multiplayer além de campanhas individuais com missões táticas, bots inteligentes e arsenal completo de operações especiais.",
    recursos: [
      "Inclui Counter-Strike 1.6 multiplayer oficial",
      "Campanha Tour of Duty single-player",
      "12 missões exclusivas em Condition Zero Deleted Scenes",
      "Sistema anti-trapaça VAC integrado"
    ],
    dimensaoCapa: "300x400px",
    descricaoImagem: "Capa CS Condition Zero"
  }),
  new Jogo({
    id: 3,
    titulo: "Valve Premiere Pack",
    categoria: "Pacote Completo",
    preco: 19.95,
    ano: 2003,
    desenvolvedor: "Valve Corporation",
    descricao:
      "Coletânea definitiva com 6 jogos clássicos da Valve: Half-Life, Opposing Force, Blue Shift, Team Fortress Classic, Day of Defeat e Ricochet.",
    recursos: [
      "6 jogos completos licenciados na sua conta",
      "Acesso imediato aos servidores clássicos GoldSrc",
      "Campanhas completas de Half-Life e suas expansões",
      "Ideal para fãs de FPS clássicos de PC"
    ],
    dimensaoCapa: "300x400px",
    descricaoImagem: "Capa Valve Premiere Pack"
  }),
  new Jogo({
    id: 4,
    titulo: "Counter-Strike 1.6 Anthology",
    categoria: "Tático / Multiplayer",
    preco: 24.90,
    ano: 2000,
    desenvolvedor: "Valve Corporation",
    descricao:
      "O jogo de tiro tático em equipes que definiu o cenário competitivo mundial. Partidas rápidas entre Terroristas e Contraterroristas em mapas lendários como de_dust2.",
    recursos: [
      "Mapas oficiais clássicos: Dust2, Inferno, Nuke e Train",
      "Navegador integrado de servidores dedicados",
      "Chat de voz em tempo real durante as partidas",
      "Baixo consumo de hardware e alta taxa de quadros"
    ],
    dimensaoCapa: "300x400px",
    descricaoImagem: "Capa Counter-Strike 1.6"
  }),
  new Jogo({
    id: 5,
    titulo: "Half-Life 2 (Edição Silver)",
    categoria: "Edição Especial",
    preco: 59.90,
    ano: 2004,
    desenvolvedor: "Valve Corporation",
    descricao:
      "Edição expandida contendo Half-Life 2, Counter-Strike: Source, Day of Defeat: Source e o catálogo completo de jogos clássicos da Valve.",
    recursos: [
      "Todos os itens da Edição Bronze",
      "Day of Defeat: Source incluso",
      "Catálogo histórico completo da Valve",
      "Download imediato e ilimitado"
    ],
    dimensaoCapa: "300x400px",
    descricaoImagem: "Capa Half-Life 2 Silver"
  }),
  new Jogo({
    id: 6,
    titulo: "Half-Life 2 (Edição Gold)",
    categoria: "Edição Especial",
    preco: 84.90,
    ano: 2004,
    desenvolvedor: "Valve Corporation",
    descricao:
      "O pacote definitivo para colecionadores: inclui todo o conteúdo da Edição Silver mais trilha sonora oficial, artbook digital e conteúdos extras de desenvolvimento.",
    recursos: [
      "Todos os jogos das edições Bronze e Silver",
      "Trilha sonora oficial remasterizada",
      "Livro digital de arte conceitual Raising the Bar",
      "Selo exclusivo de apoiador na comunidade"
    ],
    dimensaoCapa: "300x400px",
    descricaoImagem: "Capa Half-Life 2 Gold"
  })
];

/* ==========================================================================
   3. GERENCIAMENTO DO CARRINHO DE COMPRAS (PERSISTÊNCIA VIA LOCALSTORAGE)
   ========================================================================== */
class CarrinhoCompras {
  constructor(chaveStorage = "steam_classic_carrinho") {
    this.chaveStorage = chaveStorage;
    this.itens = this.carregar();
  }

  carregar() {
    try {
      const dados = localStorage.getItem(this.chaveStorage);
      return dados ? JSON.parse(dados) : [];
    } catch (erro) {
      return [];
    }
  }

  salvar() {
    localStorage.setItem(this.chaveStorage, JSON.stringify(this.itens));
    this.atualizarContadorMenu();
  }

  adicionar(idJogo) {
    const idNumerico = Number(idJogo);
    const jogoEncontrado = catalogoJogos.find((j) => j.id === idNumerico);
    if (!jogoEncontrado) return null;

    const itemExistente = this.itens.find((item) => item.id === idNumerico);
    if (itemExistente) {
      itemExistente.quantidade += 1;
    } else {
      this.itens.push({ id: idNumerico, quantidade: 1 });
    }

    this.salvar();
    return jogoEncontrado;
  }

  alterarQuantidade(idJogo, delta) {
    const idNumerico = Number(idJogo);
    const indice = this.itens.findIndex((item) => item.id === idNumerico);
    if (indice === -1) return;

    this.itens[indice].quantidade += delta;
    if (this.itens[indice].quantidade <= 0) {
      this.itens.splice(indice, 1);
    }

    this.salvar();
  }

  remover(idJogo) {
    const idNumerico = Number(idJogo);
    this.itens = this.itens.filter((item) => item.id !== idNumerico);
    this.salvar();
  }

  limpar() {
    this.itens = [];
    this.salvar();
  }

  obterQuantidadeTotal() {
    return this.itens.reduce((soma, item) => soma + item.quantidade, 0);
  }

  obterValorTotal() {
    return this.itens.reduce((soma, item) => {
      const jogo = catalogoJogos.find((j) => j.id === item.id);
      return jogo ? soma + jogo.preco * item.quantidade : soma;
    }, 0);
  }

  atualizarContadorMenu() {
    const contadores = document.querySelectorAll("#contador-carrinho");
    const total = this.obterQuantidadeTotal();
    contadores.forEach((el) => {
      el.textContent = total;
    });
  }
}

const carrinho = new CarrinhoCompras();

/* ==========================================================================
   4. FUNÇÕES AUXILIARES DE INTERFACE E RENDERIZAÇÃO POR PÁGINA
   ========================================================================== */
function formatarMoedaBRL(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

let temporizadorToast = null;
function exibirNotificacao(mensagem) {
  const toast = document.getElementById("toast-notificacao");
  if (!toast) return;

  toast.textContent = mensagem;
  toast.classList.add("visivel");

  clearTimeout(temporizadorToast);
  temporizadorToast = setTimeout(() => {
    toast.classList.remove("visivel");
  }, 2800);
}

// Renderiza o catálogo dinâmico na página jogos.html
function inicializarCatalogoJogos() {
  const gradeCatalogo = document.getElementById("grade-catalogo-jogos");
  if (!gradeCatalogo) return;

  const campoBusca = document.getElementById("campo-busca-jogo");
  const filtroCategoria = document.getElementById("filtro-categoria-jogo");

  function renderizarLista() {
    const termo = campoBusca ? campoBusca.value.trim().toLowerCase() : "";
    const categoriaSelecionada = filtroCategoria ? filtroCategoria.value : "todos";

    const jogosFiltrados = catalogoJogos.filter((jogo) => {
      const correspondeTexto =
        jogo.titulo.toLowerCase().includes(termo) ||
        jogo.descricao.toLowerCase().includes(termo);
      const correspondeCategoria =
        categoriaSelecionada === "todos" || jogo.categoria === categoriaSelecionada;

      return correspondeTexto && correspondeCategoria;
    });

    if (jogosFiltrados.length === 0) {
      gradeCatalogo.innerHTML = `
        <div class="aviso-sem-resultados">
          <p>Nenhum jogo encontrado com os filtros informados.</p>
        </div>
      `;
      return;
    }

    gradeCatalogo.innerHTML = jogosFiltrados
      .map((jogo) => jogo.gerarCardCatalogoHTML())
      .join("");
  }

  if (campoBusca) campoBusca.addEventListener("input", renderizarLista);
  if (filtroCategoria) filtroCategoria.addEventListener("change", renderizarLista);

  renderizarLista();
}

// Preenche dinamicamente a página modelo jogo.html com base no parâmetro ?id=
function inicializarPaginaModeloJogo() {
  const tituloElemento = document.getElementById("jogo-titulo");
  if (!tituloElemento) return;

  const parametros = new URLSearchParams(window.location.search);
  const idParam = Number(parametros.get("id")) || 1;
  const jogo = catalogoJogos.find((j) => j.id === idParam) || catalogoJogos[0];

  document.title = `${jogo.titulo} — STEAM Classic`;

  const breadcrumb = document.getElementById("jogo-breadcrumb");
  const espacoCapa = document.getElementById("jogo-espaco-capa");
  const categoria = document.getElementById("jogo-categoria");
  const meta = document.getElementById("jogo-meta");
  const preco = document.getElementById("jogo-preco");
  const descricao = document.getElementById("jogo-descricao");
  const listaRecursos = document.getElementById("jogo-lista-recursos");
  const btnComprar = document.getElementById("btn-comprar-detalhe");

  if (breadcrumb) breadcrumb.textContent = jogo.titulo;
  if (espacoCapa) {
    espacoCapa.textContent = `[ ESPAÇO PARA IMAGEM: ${jogo.descricaoImagem} - ${jogo.dimensaoCapa} ]`;
  }
  if (categoria) categoria.textContent = jogo.categoria;
  tituloElemento.textContent = jogo.titulo;
  if (meta) meta.textContent = `Desenvolvedora: ${jogo.desenvolvedor} | Lançamento: ${jogo.ano}`;
  if (preco) preco.textContent = jogo.formatarPreco();
  if (descricao) descricao.textContent = jogo.descricao;
  if (btnComprar) btnComprar.setAttribute("data-id", String(jogo.id));

  if (listaRecursos) {
    listaRecursos.innerHTML = jogo.recursos.map((rec) => `<li>${rec}</li>`).join("");
  }
}

// Renderiza e controla a página carrinho.html
function inicializarPaginaCarrinho() {
  const containerItens = document.getElementById("lista-itens-carrinho");
  if (!containerItens) return;

  const resumoQtd = document.getElementById("resumo-qtd-itens");
  const resumoSubtotal = document.getElementById("resumo-subtotal");
  const resumoTotal = document.getElementById("resumo-total");
  const btnFinalizar = document.getElementById("btn-finalizar-compra");
  const btnLimpar = document.getElementById("btn-limpar-carrinho");
  const boxCheckout = document.getElementById("mensagem-checkout");

  function renderizarCarrinho() {
    const totalItens = carrinho.obterQuantidadeTotal();
    const valorTotal = carrinho.obterValorTotal();

    if (resumoQtd) resumoQtd.textContent = String(totalItens);
    if (resumoSubtotal) resumoSubtotal.textContent = formatarMoedaBRL(valorTotal);
    if (resumoTotal) resumoTotal.textContent = formatarMoedaBRL(valorTotal);

    if (carrinho.itens.length === 0) {
      containerItens.innerHTML = `
        <div class="carrinho-vazio-aviso">
          <h2>Seu carrinho está vazio</h2>
          <p>Explore o catálogo para adicionar jogos clássicos e pacotes digitais.</p>
          <a href="jogos.html" class="btn-steam-primario">Ir para o Catálogo de Jogos</a>
        </div>
      `;
      return;
    }

    containerItens.innerHTML = carrinho.itens
      .map((item) => {
        const jogo = catalogoJogos.find((j) => j.id === item.id);
        if (!jogo) return "";
        const subtotalItem = jogo.preco * item.quantidade;

        return `
          <div class="item-carrinho-linha">
            <div class="item-carrinho-info">
              <!-- INSERIR IMAGEM AQUI -->
              <div class="espaco-imagem espaco-thumb-carrinho">
                [ ESPAÇO PARA IMAGEM: Miniatura ${jogo.titulo} - 76x96px ]
              </div>
              <div>
                <h3><a href="jogo.html?id=${jogo.id}">${jogo.titulo}</a></h3>
                <p class="item-carrinho-categoria">${jogo.categoria} • Unitário: ${jogo.formatarPreco()}</p>
                <strong>Subtotal: ${formatarMoedaBRL(subtotalItem)}</strong>
              </div>
            </div>

            <div class="controles-quantidade">
              <button type="button" class="btn-qtd" data-acao="diminuir" data-id="${jogo.id}" aria-label="Diminuir quantidade">-</button>
              <span><strong>${item.quantidade}</strong></span>
              <button type="button" class="btn-qtd" data-acao="aumentar" data-id="${jogo.id}" aria-label="Aumentar quantidade">+</button>
              <button type="button" class="btn-remover-item" data-acao="remover" data-id="${jogo.id}">
                Remover
              </button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  // Delegação de eventos para botões de quantidade e remoção no carrinho
  containerItens.addEventListener("click", (evento) => {
    const botao = evento.target.closest("button[data-acao]");
    if (!botao) return;

    const acao = botao.getAttribute("data-acao");
    const id = Number(botao.getAttribute("data-id"));

    if (acao === "aumentar") carrinho.alterarQuantidade(id, 1);
    if (acao === "diminuir") carrinho.alterarQuantidade(id, -1);
    if (acao === "remover") carrinho.remover(id);

    renderizarCarrinho();
  });

  if (btnLimpar) {
    btnLimpar.addEventListener("click", () => {
      if (carrinho.itens.length === 0) return;
      carrinho.limpar();
      if (boxCheckout) boxCheckout.hidden = true;
      renderizarCarrinho();
      exibirNotificacao("Carrinho esvaziado.");
    });
  }

  if (btnFinalizar) {
    btnFinalizar.addEventListener("click", () => {
      if (carrinho.itens.length === 0) {
        exibirNotificacao("Adicione pelo menos um jogo antes de finalizar.");
        return;
      }

      const totalPago = formatarMoedaBRL(carrinho.obterValorTotal());
      carrinho.limpar();
      renderizarCarrinho();

      if (boxCheckout) {
        boxCheckout.hidden = false;
        boxCheckout.textContent = `Pedido confirmado (${totalPago})! Suas chaves digitais foram vinculadas à sua conta Steam.`;
      }
      exibirNotificacao("Compra finalizada com sucesso!");
    });
  }

  renderizarCarrinho();
}

/* ==========================================================================
   5. INICIALIZAÇÃO GLOBAL AO CARREGAR QUALQUER PÁGINA
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  // Atualiza contador do menu em todas as páginas
  carrinho.atualizarContadorMenu();

  // Delegação global para botões "Adicionar ao Carrinho" (index.html, jogos.html e jogo.html)
  document.body.addEventListener("click", (evento) => {
    const botaoAdicionar = evento.target.closest(".btn-adicionar-carrinho");
    if (!botaoAdicionar) return;

    const idJogo = botaoAdicionar.getAttribute("data-id");
    const jogoAdicionado = carrinho.adicionar(idJogo);

    if (jogoAdicionado) {
      exibirNotificacao(`"${jogoAdicionado.titulo}" adicionado ao carrinho!`);
    }
  });

  // Inicializa módulos específicos conforme a página aberta
  inicializarCatalogoJogos();
  inicializarPaginaModeloJogo();
  inicializarPaginaCarrinho();
});