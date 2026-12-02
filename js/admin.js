/* ==========================================================================
   DevPulse Academy - Painel Administrativo (admin.js)
   Implementação utilizando exclusivamente APIs nativas: DOM e Web Storage.
   Armazenamento em chave única no Local Storage com estrutura de objeto JSON.
   ========================================================================== */

const STORAGE_KEY = 'devpulse_usuarios';

const formAdmin = document.getElementById('form-admin');
const inputNome = document.getElementById('admin-nome');
const inputEmail = document.getElementById('admin-email');
const btnLimpar = document.getElementById('btn-limpar');
const btnExcluirTodos = document.getElementById('btn-excluir-todos');
const inputPesquisa = document.getElementById('campo-pesquisa');
const selectTipoPesquisa = document.getElementById('tipo-pesquisa');
const btnLimparPesquisa = document.getElementById('btn-limpar-pesquisa');
const listaUsuarios = document.getElementById('lista-usuarios');
const contadorUsuarios = document.getElementById('contador-usuarios');
const feedbackMsg = document.getElementById('feedback-msg');

/**
 * Lê o objeto JSON salvo na chave única do Local Storage.
 * @returns {{ usuarios: Array<{id: number, dataEnvio: string, nome: string, email: string}> }}
 */
function carregarDados() {
  const dadosSalvos = localStorage.getItem(STORAGE_KEY);
  if (!dadosSalvos) {
    return { usuarios: [] };
  }

  try {
    const objetoJson = JSON.parse(dadosSalvos);
    if (objetoJson && Array.isArray(objetoJson.usuarios)) {
      return objetoJson;
    }
    return { usuarios: [] };
  } catch (erro) {
    return { usuarios: [] };
  }
}

/**
 * Persiste o objeto JSON na chave única do Local Storage.
 * @param {{ usuarios: Array }} dados
 */
function salvarDados(dados) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(dados));
}

/**
 * Formata a data e hora atual no padrão brasileiro (DD/MM/AAAA HH:MM:SS).
 * @returns {string}
 */
function obterDataAtualFormatada() {
  const agora = new Date();
  return agora.toLocaleString('pt-BR');
}

/**
 * Exibe uma mensagem temporária de retorno ao usuário.
 * @param {string} texto
 */
function exibirFeedback(texto) {
  feedbackMsg.textContent = texto;
}

/**
 * Limpa os campos do formulário de cadastro.
 */
function limparCamposFormulario() {
  inputNome.value = '';
  inputEmail.value = '';
  inputNome.focus();
}

/**
 * Cadastra um novo usuário na lista e no Local Storage.
 * @param {Event} evento
 */
function cadastrarUsuario(evento) {
  evento.preventDefault();

  const nome = inputNome.value.trim();
  const email = inputEmail.value.trim();

  if (!nome || !email) {
    exibirFeedback('Preencha o nome e o e-mail antes de cadastrar.');
    return;
  }

  const dados = carregarDados();
  const novoUsuario = {
    id: Date.now(),
    dataEnvio: obterDataAtualFormatada(),
    nome: nome,
    email: email
  };

  dados.usuarios.push(novoUsuario);
  salvarDados(dados);

  limparCamposFormulario();
  exibirFeedback('Usuário cadastrado com sucesso.');
  renderizarLista();
}

/**
 * Exclui um item específico da lista e do Local Storage pelo seu ID.
 * @param {number} idUsuario
 */
function excluirUsuario(idUsuario) {
  const dados = carregarDados();
  dados.usuarios = dados.usuarios.filter(function (usuario) {
    return usuario.id !== idUsuario;
  });

  salvarDados(dados);
  exibirFeedback('Usuário excluído com sucesso.');
  renderizarLista();
}

/**
 * Exclui todos os itens da lista e remove os dados do Local Storage.
 */
function excluirTodosUsuarios() {
  const dados = carregarDados();
  if (dados.usuarios.length === 0) {
    exibirFeedback('Não há usuários cadastrados para excluir.');
    return;
  }

  localStorage.removeItem(STORAGE_KEY);
  exibirFeedback('Todos os usuários foram excluídos.');
  renderizarLista();
}

/**
 * Filtra os usuários com base no termo pesquisado e no campo escolhido.
 * @param {Array} usuarios
 * @returns {Array}
 */
function pesquisarUsuarios(usuarios) {
  const termo = inputPesquisa.value.trim().toLowerCase();
  const tipo = selectTipoPesquisa.value;

  if (!termo) {
    return usuarios;
  }

  return usuarios.filter(function (usuario) {
    const nomeLower = usuario.nome.toLowerCase();
    const emailLower = usuario.email.toLowerCase();

    if (tipo === 'nome') {
      return nomeLower.includes(termo);
    }
    if (tipo === 'email') {
      return emailLower.includes(termo);
    }
    return nomeLower.includes(termo) || emailLower.includes(termo);
  });
}

/**
 * Renderiza a lista não ordenada (<ul>) de usuários no DOM.
 */
function renderizarLista() {
  const dados = carregarDados();
  const usuariosFiltrados = pesquisarUsuarios(dados.usuarios);

  listaUsuarios.innerHTML = '';

  const total = usuariosFiltrados.length;
  contadorUsuarios.textContent = total === 1 ? '1 usuário' : total + ' usuários';

  if (usuariosFiltrados.length === 0) {
    const itemVazio = document.createElement('li');
    itemVazio.className = 'empty-message';
    itemVazio.textContent = dados.usuarios.length === 0
      ? 'Nenhum usuário cadastrado até o momento.'
      : 'Nenhum usuário encontrado para a pesquisa informada.';
    listaUsuarios.appendChild(itemVazio);
    return;
  }

  usuariosFiltrados.forEach(function (usuario) {
    const item = document.createElement('li');
    item.className = 'user-item';

    const infoDiv = document.createElement('div');
    infoDiv.className = 'user-info';

    const spanData = document.createElement('span');
    spanData.className = 'user-date';
    spanData.textContent = 'Data de envio: ' + usuario.dataEnvio;

    const spanNome = document.createElement('span');
    spanNome.className = 'user-name';
    spanNome.textContent = 'Nome: ' + usuario.nome;

    const spanEmail = document.createElement('span');
    spanEmail.className = 'user-email';
    spanEmail.textContent = 'E-mail: ' + usuario.email;

    infoDiv.appendChild(spanData);
    infoDiv.appendChild(spanNome);
    infoDiv.appendChild(spanEmail);

    const btnExcluir = document.createElement('button');
    btnExcluir.type = 'button';
    btnExcluir.className = 'btn btn-danger btn-sm';
    btnExcluir.textContent = 'Excluir';
    btnExcluir.addEventListener('click', function () {
      excluirUsuario(usuario.id);
    });

    item.appendChild(infoDiv);
    item.appendChild(btnExcluir);
    listaUsuarios.appendChild(item);
  });
}

// Eventos
formAdmin.addEventListener('submit', cadastrarUsuario);
btnLimpar.addEventListener('click', function () {
  limparCamposFormulario();
  exibirFeedback('Campos do formulário limpos.');
});
btnExcluirTodos.addEventListener('click', excluirTodosUsuarios);
inputPesquisa.addEventListener('input', renderizarLista);
selectTipoPesquisa.addEventListener('change', renderizarLista);
btnLimparPesquisa.addEventListener('click', function () {
  inputPesquisa.value = '';
  selectTipoPesquisa.value = 'todos';
  renderizarLista();
});

// Inicialização ao carregar a página
document.addEventListener('DOMContentLoaded', renderizarLista);
