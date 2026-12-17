// =========================================================================
// COMUM.JS - GERENCIAMENTO DE SESSÃO PERSISTENTE E CONTROLE DE ACESSO
// =========================================================================

// Migra qualquer dado antigo de sessionStorage para localStorage (retrocompatibilidade)
if (sessionStorage.getItem('matricula') && !localStorage.getItem('ifma_sessao_matricula')) {
    localStorage.setItem('ifma_sessao_matricula', sessionStorage.getItem('matricula'));
    localStorage.setItem('ifma_sessao_perfil', sessionStorage.getItem('perfil'));
}

/**
 * Obtém a sessão salva permanentemente no navegador.
 */
function obterSessao() {
    const matricula = localStorage.getItem('ifma_sessao_matricula');
    const perfil = localStorage.getItem('ifma_sessao_perfil');
    const nome = localStorage.getItem('ifma_sessao_nome') || '';
    return matricula && perfil ? { matricula, perfil, nome } : null;
}

/**
 * Salva a sessão no localStorage (permanece salva mesmo fechando o navegador).
 */
function salvarSessao(matricula, perfil, nome = '') {
    localStorage.setItem('ifma_sessao_matricula', matricula);
    localStorage.setItem('ifma_sessao_perfil', perfil);
    if (nome) localStorage.setItem('ifma_sessao_nome', nome);

    // Mantém espelho no sessionStorage caso algum script legado consulte
    sessionStorage.setItem('matricula', matricula);
    sessionStorage.setItem('perfil', perfil);
    if (nome) sessionStorage.setItem('nomeProfessorLogado', nome);
}

/**
 * Limpa a sessão apenas quando o usuário clica explicitamente em "Sair".
 */
function encerrarSessao() {
    localStorage.removeItem('ifma_sessao_matricula');
    localStorage.removeItem('ifma_sessao_perfil');
    localStorage.removeItem('ifma_sessao_nome');
    sessionStorage.clear();
}

/**
 * Verifica se o perfil salvo na sessão permite acessar a página atual.
 * Servidor pode acessar todas as páginas; Professor pode acessar Professor e Aluno.
 */
function verificarAcesso(perfilEsperado) {
    const sessao = obterSessao();

    if (!sessao) {
        window.location.href = 'index.html';
        return null;
    }

    const permitido =
        sessao.perfil === perfilEsperado ||
        sessao.perfil === 'Servidor' ||
        (perfilEsperado === 'Aluno' && sessao.perfil === 'Professor');

    if (!permitido) {
        alert(`Acesso negado: Este painel é restrito para o perfil ${perfilEsperado}.`);
        window.location.href = 'index.html';
        return null;
    }

    const elMatricula = document.getElementById('dashMatricula');
    const elPerfil = document.getElementById('dashPerfil');

    if (elMatricula) elMatricula.textContent = sessao.matricula;
    if (elPerfil) elPerfil.textContent = sessao.perfil;

    return sessao;
}

/**
 * Configura o botão "Sair" e a navegação do menu lateral em todas as páginas.
 */
/**
 * Configura o botão "Sair" e a navegação do menu lateral em todas as páginas.
 */
function configurarBotaoSair() {
    const btnSair = document.getElementById('btnSair');
    if (btnSair) {
        btnSair.addEventListener('click', function () {
            encerrarSessao();
            window.location.href = 'index.html';
        });
    }

    const itensMenu = document.querySelectorAll('.menu-item');
    itensMenu.forEach(item => {
        item.addEventListener('click', function (e) {
            const targetPainel = this.getAttribute('data-target');
            const href = this.getAttribute('href') || '';
            const sessao = obterSessao();
            const perfilUsuario = sessao ? sessao.perfil : null;

            // Identifica o destino pelo data-target OU pelo href
            let destino = targetPainel;
            if (!destino) {
                if (href.includes('professor.html')) destino = 'professor';
                else if (href.includes('adm.html')) destino = 'servidor';
                else if (href.includes('index.html')) destino = 'aluno';
            }

            if (destino === 'aluno') {
                e.preventDefault();
                if (!window.location.pathname.endsWith('index.html') && window.location.pathname !== '/') {
                    window.location.href = 'index.html';
                }
            } else if (destino === 'professor') {
                e.preventDefault();
                if (perfilUsuario === 'Professor' || perfilUsuario === 'Servidor') {
                    window.location.href = 'professor.html';
                } else {
                    alert('Acesso negado: Este painel é restrito para Professores.');
                }
            } else if (destino === 'servidor') {
                e.preventDefault();
                if (perfilUsuario === 'Servidor') {
                    window.location.href = 'adm.html';
                } else {
                    alert('Acesso negado: Este painel é de uso exclusivo da equipe de Servidores.');
                }
            }
        });
    });
}
// =========================================================================
// CONTROLE DA BARRA LATERAL RETRÁTIL (SIDEBAR TIPO GEMINI)
// =========================================================================
function inicializarSidebarRetratil() {
    const sidebar = document.getElementById("sidebar");
    const btnToggle = document.getElementById("btnToggleSidebar");

    if (!sidebar || !btnToggle) return;

    // Lembra se o usuário deixou aberta ou recolhida (padrão: recolhida)
    const estadoSalvo = localStorage.getItem("sidebar_recolhida");
    if (estadoSalvo === "false") {
        sidebar.classList.remove("recolhida");
    } else {
        sidebar.classList.add("recolhida");
    }

    btnToggle.addEventListener("click", () => {
        sidebar.classList.toggle("recolhida");
        const estaRecolhida = sidebar.classList.contains("recolhida");
        localStorage.setItem("sidebar_recolhida", String(estaRecolhida));
    });
}

document.addEventListener("DOMContentLoaded", inicializarSidebarRetratil);