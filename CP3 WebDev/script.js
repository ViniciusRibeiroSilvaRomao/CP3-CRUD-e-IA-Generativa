/**
 * script.js — GameVault
 * Sistema CRUD de catálogo de jogos
 * HTML + CSS + JavaScript puro (sem frameworks ou bibliotecas)
 *
 * Funções principais:
 *  - realizarLogin()
 *  - realizarLogout()
 *  - renderizarLista()
 *  - adicionarInicio()
 *  - adicionarFinal()
 *  - editarJogo(indice)
 *  - salvarEdicao()
 *  - fecharModal()
 *  - removerJogo(indice)
 *  - exibirToast(mensagem, tipo)
 *  - limparErrosLogin()
 */

/* =====================================================
   VARIÁVEIS GLOBAIS
   (apenas declarações e valores iniciais fora de funções)
====================================================== */

/** @type {string[]} Array de strings com os nomes dos jogos */
var jogos = ['God of War', 'Elden Ring', 'Minecraft'];

/** @type {number} Índice do jogo que está sendo editado no momento */
var indiceEditando = -1;

/** @type {number|null} ID do timer do toast atual */
var toastTimer = null;

/* Credenciais válidas (hardcoded conforme requisito) */
var USUARIO_VALIDO = 'Aluno';
var SENHA_VALIDA   = 'fiap2025';


/* =====================================================
   INICIALIZAÇÃO
   Única chamada de função fora de funções — renderiza
   a lista com os 3 jogos iniciais ao carregar a página.
====================================================== */
renderizarLista();


/* =====================================================
   FUNÇÃO: realizarLogin
   Valida os campos de login, exibe erros visuais se
   necessário e, em caso de sucesso, troca as views.
====================================================== */
function realizarLogin() {
  // Recupera os valores dos campos
  var usuario = document.getElementById('inputUsuario').value.trim();
  var senha   = document.getElementById('inputSenha').value.trim();

  // Limpa erros anteriores antes de re-validar
  limparErrosLogin();

  var temErro = false;

  // Valida campo usuário vazio
  if (!usuario) {
    mostrarErroCampo('erroUsuario', 'Informe seu usuário.');
    document.getElementById('inputUsuario').focus();
    temErro = true;
  }

  // Valida campo senha vazio
  if (!senha) {
    mostrarErroCampo('erroSenha', 'Informe sua senha.');
    if (!temErro) document.getElementById('inputSenha').focus();
    temErro = true;
  }

  // Se algum campo estiver vazio, interrompe aqui
  if (temErro) return;

  // Valida credenciais
  if (usuario !== USUARIO_VALIDO || senha !== SENHA_VALIDA) {
    mostrarErroLogin('Usuário ou senha incorretos. Tente novamente.');
    document.getElementById('inputSenha').value = '';
    document.getElementById('inputUsuario').focus();
    return;
  }

  // Login bem-sucedido: oculta login, exibe app
  document.getElementById('loginSection').classList.add('hidden');
  document.getElementById('appSection').classList.remove('hidden');

  // Renderiza a lista (garante atualização)
  renderizarLista();

  exibirToast('Bem-vindo, ' + USUARIO_VALIDO + '! 🎮', 'success');
}


/* =====================================================
   FUNÇÃO: realizarLogout
   Desloga o usuário: oculta o app, exibe o login
   e limpa os campos para nova sessão.
====================================================== */
function realizarLogout() {
  // Oculta app, exibe login
  document.getElementById('appSection').classList.add('hidden');
  document.getElementById('loginSection').classList.remove('hidden');

  // Limpa campos de login para nova entrada
  document.getElementById('inputUsuario').value = '';
  document.getElementById('inputSenha').value   = '';
  limparErrosLogin();

  // Foca no campo usuário
  document.getElementById('inputUsuario').focus();
}


/* =====================================================
   FUNÇÃO: renderizarLista
   Lê o array 'jogos' e constrói dinamicamente os cards
   na grade. Controla o estado vazio da lista.
====================================================== */
function renderizarLista() {
  var container  = document.getElementById('listaJogos');
  var emptyState = document.getElementById('emptyState');
  var countBadge = document.getElementById('gameCount');

  // Limpa o container antes de re-renderizar
  container.innerHTML = '';

  // Atualiza badge de contagem
  countBadge.textContent = jogos.length;

  // Se não houver jogos, exibe estado vazio
  if (jogos.length === 0) {
    emptyState.classList.remove('hidden');
    return;
  }

  // Garante que o estado vazio esteja oculto
  emptyState.classList.add('hidden');

  // Cria um card para cada jogo do array
  for (var i = 0; i < jogos.length; i++) {
    // Usa IIFE para capturar o índice correto no closure
    (function(indice) {
      var card = document.createElement('article');
      card.className = 'game-card';
      card.setAttribute('role', 'listitem');
      card.setAttribute('aria-label', 'Jogo: ' + jogos[indice]);

      // HTML interno do card
      card.innerHTML =
        '<span class="card-index">#' + (indice + 1) + '</span>' +

        '<div class="card-icon" aria-hidden="true">' +
          '<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">' +
            '<rect x="2" y="6" width="16" height="10" rx="3" stroke="currentColor" stroke-width="1.5"/>' +
            '<path d="M7 10h2m-1-1v2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>' +
            '<circle cx="13" cy="10" r="1" fill="currentColor"/>' +
            '<circle cx="11" cy="12" r="1" fill="currentColor"/>' +
          '</svg>' +
        '</div>' +

        '<h3 class="card-title">' + escaparHTML(jogos[indice]) + '</h3>' +

        '<div class="card-actions">' +
          '<button class="btn-edit" aria-label="Editar ' + escaparHTML(jogos[indice]) + '">' +
            '<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
              '<path d="M3 13l1.5-1.5 6-6-1.5-1.5-6 6L3 13zm7.5-9.5l1.5 1.5 1-1a1.06 1.06 0 0 0 0-1.5l-.5-.5a1.06 1.06 0 0 0-1.5 0l-1 1z" fill="currentColor"/>' +
            '</svg>' +
            'Editar' +
          '</button>' +
          '<button class="btn-remove" aria-label="Remover ' + escaparHTML(jogos[indice]) + '">' +
            '<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
              '<path d="M3 4h10M6 4V2h4v2M5 4l.5 9h5L11 4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>' +
            '</svg>' +
            'Remover' +
          '</button>' +
        '</div>';

      // Vincula eventos aos botões após criação
      card.querySelector('.btn-edit').addEventListener('click', function() {
        editarJogo(indice);
      });

      card.querySelector('.btn-remove').addEventListener('click', function() {
        removerJogo(indice);
      });

      container.appendChild(card);
    })(i);
  }
}


/* =====================================================
   FUNÇÃO: adicionarInicio
   Lê o campo de texto, valida e insere o novo jogo
   no INÍCIO do array (índice 0).
====================================================== */
function adicionarInicio() {
  var nome = obterNomeNovoJogo();
  if (!nome) return; // validação falhou

  // unshift() insere no início do array
  jogos.unshift(nome);

  // Limpa o campo após inserção
  document.getElementById('inputNovoJogo').value = '';

  // Re-renderiza a lista
  renderizarLista();

  exibirToast('"' + nome + '" adicionado ao início! 🎮', 'success');
}


/* =====================================================
   FUNÇÃO: adicionarFinal
   Lê o campo de texto, valida e insere o novo jogo
   no FINAL do array.
====================================================== */
function adicionarFinal() {
  var nome = obterNomeNovoJogo();
  if (!nome) return; // validação falhou

  // push() insere no final do array
  jogos.push(nome);

  // Limpa o campo após inserção
  document.getElementById('inputNovoJogo').value = '';

  // Re-renderiza a lista
  renderizarLista();

  exibirToast('"' + nome + '" adicionado ao final! 🎮', 'success');
}


/* =====================================================
   FUNÇÃO: obterNomeNovoJogo (auxiliar)
   Lê e valida o campo de input do novo jogo.
   Retorna o nome se válido, ou null se inválido.
====================================================== */
function obterNomeNovoJogo() {
  var input = document.getElementById('inputNovoJogo');
  var nome  = input.value.trim();
  var erro  = document.getElementById('addError');

  // Oculta erros anteriores
  erro.classList.remove('visible');
  erro.textContent = '';

  if (!nome) {
    // Exibe erro e foca no campo
    erro.textContent = 'Digite o nome do jogo antes de adicionar.';
    erro.classList.add('visible');
    input.focus();

    // Remove o erro automaticamente após 3 segundos
    setTimeout(function() {
      erro.classList.remove('visible');
      erro.textContent = '';
    }, 3000);

    return null;
  }

  return nome;
}


/* =====================================================
   FUNÇÃO: editarJogo
   Abre o modal de edição com o nome atual do jogo
   pré-preenchido e armazena o índice sendo editado.
====================================================== */
function editarJogo(indice) {
  // Armazena qual índice está sendo editado
  indiceEditando = indice;

  // Preenche o input do modal com o nome atual
  var inputEdicao = document.getElementById('inputEdicao');
  inputEdicao.value = jogos[indice];

  // Exibe o modal
  document.getElementById('editModal').classList.remove('hidden');

  // Foca no campo após a animação (pequeno delay)
  setTimeout(function() {
    inputEdicao.focus();
    inputEdicao.select(); // seleciona o texto para fácil edição
  }, 100);
}


/* =====================================================
   FUNÇÃO: salvarEdicao
   Lê o valor do input do modal e:
   - Se válido e diferente: atualiza o array e fecha o modal
   - Se vazio ou cancelado: mantém o valor original
====================================================== */
function salvarEdicao() {
  var inputEdicao = document.getElementById('inputEdicao');
  var novoNome    = inputEdicao.value.trim();

  // Se o campo estiver vazio, mantém o original e fecha
  if (!novoNome) {
    exibirToast('Edição cancelada — nome não pode ser vazio.', 'info');
    fecharModal();
    return;
  }

  // Verifica se o nome realmente mudou
  if (novoNome === jogos[indiceEditando]) {
    exibirToast('Nenhuma alteração detectada.', 'info');
    fecharModal();
    return;
  }

  var nomeAntigo = jogos[indiceEditando];

  // Atualiza apenas o item pelo índice armazenado
  jogos[indiceEditando] = novoNome;

  // Fecha o modal e re-renderiza
  fecharModal();
  renderizarLista();

  exibirToast('"' + nomeAntigo + '" renomeado para "' + novoNome + '"', 'success');
}


/* =====================================================
   FUNÇÃO: fecharModal
   Oculta o modal de edição e reseta o índice de edição.
====================================================== */
function fecharModal() {
  document.getElementById('editModal').classList.add('hidden');
  document.getElementById('inputEdicao').value = '';
  indiceEditando = -1;
}


/* =====================================================
   FUNÇÃO: removerJogo
   Remove o jogo do array usando splice() pelo índice,
   re-renderiza e exibe feedback visual.
====================================================== */
function removerJogo(indice) {
  var nomeRemovido = jogos[indice];

  // splice(índice, 1) remove exatamente 1 elemento na posição indicada
  jogos.splice(indice, 1);

  // Re-renderiza a lista atualizada
  renderizarLista();

  exibirToast('"' + nomeRemovido + '" removido da biblioteca.', 'error');
}


/* =====================================================
   FUNÇÃO: exibirToast
   Exibe uma notificação temporal no canto da tela.
   @param {string} mensagem - Texto a exibir
   @param {string} tipo     - 'success' | 'error' | 'info'
====================================================== */
function exibirToast(mensagem, tipo) {
  var toast = document.getElementById('toast');

  // Cancela timer anterior se houver toast ativo
  if (toastTimer) {
    clearTimeout(toastTimer);
    toast.classList.remove('toast-out');
  }

  // Define tipo e constrói o HTML interno
  toast.className = 'toast ' + (tipo || 'info');
  toast.innerHTML =
    '<span class="toast-dot" aria-hidden="true"></span>' +
    '<span>' + escaparHTML(mensagem) + '</span>';

  // Exibe o toast
  toast.classList.remove('hidden');

  // Oculta automaticamente após 3.5 segundos
  toastTimer = setTimeout(function() {
    toast.classList.add('toast-out');
    setTimeout(function() {
      toast.classList.add('hidden');
      toast.classList.remove('toast-out');
    }, 300);
  }, 3500);
}


/* =====================================================
   FUNÇÕES AUXILIARES DE ERRO DO LOGIN
====================================================== */

/**
 * mostrarErroCampo
 * Exibe mensagem de erro abaixo de um campo específico.
 * @param {string} idElemento - ID do span de erro
 * @param {string} mensagem   - Texto do erro
 */
function mostrarErroCampo(idElemento, mensagem) {
  var el = document.getElementById(idElemento);
  el.textContent = mensagem;

  // Remove automaticamente após 4 segundos
  setTimeout(function() {
    el.textContent = '';
  }, 4000);
}

/**
 * mostrarErroLogin
 * Exibe o banner de erro geral do login.
 * @param {string} mensagem - Texto do erro
 */
function mostrarErroLogin(mensagem) {
  var el = document.getElementById('loginError');
  el.textContent = '⚠ ' + mensagem;
  el.classList.add('visible');

  // Remove automaticamente após 4 segundos
  setTimeout(function() {
    el.classList.remove('visible');
    el.textContent = '';
  }, 4000);
}

/**
 * limparErrosLogin
 * Limpa todos os feedbacks de erro da tela de login.
 */
function limparErrosLogin() {
  document.getElementById('loginError').classList.remove('visible');
  document.getElementById('loginError').textContent   = '';
  document.getElementById('erroUsuario').textContent  = '';
  document.getElementById('erroSenha').textContent    = '';
}


/* =====================================================
   FUNÇÃO: escaparHTML (segurança)
   Previne injeção de HTML ao renderizar nomes de jogos.
   @param {string} str - String a escapar
   @returns {string}   - String com entidades HTML seguras
====================================================== */
function escaparHTML(str) {
  var mapa = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return String(str).replace(/[&<>"']/g, function(m) {
    return mapa[m];
  });
}


/* =====================================================
   EVENTOS DE TECLADO
   Permite submeter login com Enter e salvar edição
   com Enter no modal.
====================================================== */

// Enter nos campos de login dispara o login
document.getElementById('inputUsuario').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') realizarLogin();
});

document.getElementById('inputSenha').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') realizarLogin();
});

// Enter no campo de adição de jogo adiciona ao final
document.getElementById('inputNovoJogo').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') adicionarFinal();
});

// Enter no modal de edição salva as alterações
document.getElementById('inputEdicao').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') salvarEdicao();
});

// Fechar modal ao clicar no overlay fora do card
document.getElementById('editModal').addEventListener('click', function(e) {
  if (e.target === this) fecharModal();
});

// Fechar modal com tecla Escape
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    var modal = document.getElementById('editModal');
    if (!modal.classList.contains('hidden')) {
      fecharModal();
    }
  }
});