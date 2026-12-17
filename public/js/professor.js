// professor.js

// Permite acesso tanto para Professor quanto para Servidor
const sessaoAtual = typeof obterSessao === 'function' ? obterSessao() : null;
if (!sessaoAtual || (sessaoAtual.perfil !== 'Professor' && sessaoAtual.perfil !== 'Servidor')) {
    alert("Acesso restrito a Professores e Servidores. Faça login pelo sistema.");
    window.location.href = 'index.html';
}

if (typeof configurarBotaoSair === 'function') {
    configurarBotaoSair();
}

const btnImprimir = document.getElementById('btnImprimirHorario');
if (btnImprimir) {
    btnImprimir.addEventListener('click', function () {
        window.print();
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const sessao = obterSessao();
    const matriculaLogada = sessao ? sessao.matricula : "";
    let nomeProfessorLogado = sessao ? sessao.nome : "";
    const perfil = sessao ? sessao.perfil : "";
    const selectDocente = document.getElementById("filtroDocente");

    // Preenche os dados do usuário na sidebar
    const elMatricula = document.getElementById("dashMatricula");
    const elPerfil = document.getElementById("dashPerfil");
    if (elMatricula) elMatricula.textContent = matriculaLogada;
    if (elPerfil) elPerfil.textContent = perfil;

    carregarMapaSalas();

    if (!selectDocente) return;

    const professoresCadastrados = JSON.parse(localStorage.getItem("professores") || "[]");
    selectDocente.innerHTML = '<option value="">-- Escolha um professor --</option>';

    professoresCadastrados.forEach(prof => {
        const option = document.createElement("option");
        option.value = prof.nome;
        option.textContent = `${prof.nome} (Mat. ${prof.matricula})`;
        selectDocente.appendChild(option);
    });

    if (matriculaLogada && perfil === "Professor") {
        const profPelaMatricula = professoresCadastrados.find(p => p.matricula === matriculaLogada);
        if (profPelaMatricula) {
            nomeProfessorLogado = profPelaMatricula.nome;
            localStorage.setItem('ifma_sessao_nome', nomeProfessorLogado);
        }
    }

    if (perfil === "Professor" && nomeProfessorLogado) {
        selectDocente.value = nomeProfessorLogado;
        selectDocente.disabled = true;
        carregarHorariosDoProfessor(nomeProfessorLogado);
    } else if (professoresCadastrados.length > 0) {
        // Para Servidor, mantém o seletor livre para consultar qualquer docente
        selectDocente.disabled = false;
        const padrao = professoresCadastrados.find(p => p.nome === "Tâmara") || professoresCadastrados[0];
        selectDocente.value = padrao.nome;
        carregarHorariosDoProfessor(selectDocente.value);
    }

    selectDocente.addEventListener("change", function () {
        carregarHorariosDoProfessor(this.value);
    });
});

function carregarHorariosDoProfessor(nomeProfessor) {
    const corpoTabela = document.getElementById("corpoTabelaProfessor");
    const tituloGrade = document.getElementById("tituloGradeProfessor");

    if (!corpoTabela) return;

    if (!nomeProfessor) {
        corpoTabela.innerHTML = '<tr><td colspan="6" style="color:#999;padding:20px;">Selecione um docente para ver a grade.</td></tr>';
        if (tituloGrade) tituloGrade.textContent = "Grade Consolidada do Docente";
        return;
    }

    if (tituloGrade) tituloGrade.textContent = `Grade Consolidada do Docente: ${nomeProfessor}`;

    const bancoHorarios = JSON.parse(localStorage.getItem('bancoHorarios') || '{}');
    const mapaPorHora = {};

    function processarLinhas(linhas, curso, ano = "") {
        linhas.forEach(linha => {
            if (!mapaPorHora[linha.hora]) {
                mapaPorHora[linha.hora] = { hora: linha.hora, seg: "-", ter: "-", qua: "-", qui: "-", sex: "-" };
            }

            function filtrarDia(celulaConteudo) {
                if (celulaConteudo && celulaConteudo.toLowerCase().includes(nomeProfessor.toLowerCase())) {
                    const divTemporaria = document.createElement("div");
                    divTemporaria.innerHTML = celulaConteudo;
                    const materiaNome = divTemporaria.childNodes[0].textContent.trim();
                    const detalheProf = divTemporaria.querySelector('.professor')?.textContent || '';
                    const salaMatch = detalheProf.match(/\(([^)]+)\)/);
                    const salaTexto = salaMatch ? ` • ${salaMatch[1]}` : '';
                    const anoTexto = ano ? ` • ${ano}º Ano` : '';
                    return `<strong>${materiaNome}</strong><br><small style="color:#28a745">${curso.toUpperCase()}${anoTexto}${salaTexto}</small>`;
                }
                return null;
            }

            function mesclarCelula(atual, nova) {
                if (!nova) return atual;
                if (!atual || atual === "-") return nova;
                if (atual.includes(nova)) return atual;
                return `${atual}<hr style="margin:4px 0; border:0; border-top:1px dashed #ccc;">${nova}`;
            }

            mapaPorHora[linha.hora].seg = mesclarCelula(mapaPorHora[linha.hora].seg, filtrarDia(linha.seg));
            mapaPorHora[linha.hora].ter = mesclarCelula(mapaPorHora[linha.hora].ter, filtrarDia(linha.ter));
            mapaPorHora[linha.hora].qua = mesclarCelula(mapaPorHora[linha.hora].qua, filtrarDia(linha.qua));
            mapaPorHora[linha.hora].qui = mesclarCelula(mapaPorHora[linha.hora].qui, filtrarDia(linha.qui));
            mapaPorHora[linha.hora].sex = mesclarCelula(mapaPorHora[linha.hora].sex, filtrarDia(linha.sex));
        });
    }

    function percorrerBlocoSemestre(blocoSemestre, curso, ano = "") {
        if (!blocoSemestre) return;
        if (Array.isArray(blocoSemestre)) {
            processarLinhas(blocoSemestre, curso, ano);
        } else {
            ['manha', 'tarde', 'noite'].forEach(turno => {
                if (Array.isArray(blocoSemestre[turno])) {
                    processarLinhas(blocoSemestre[turno], curso, ano);
                }
            });
        }
    }

    for (let curso in bancoHorarios) {
        const dadosCurso = bancoHorarios[curso];
        if (!dadosCurso) continue;

        const chavesAno = Object.keys(dadosCurso).filter(k => ["1", "2", "3"].includes(k));

        if (chavesAno.length > 0) {
            chavesAno.forEach(ano => {
                const blocoSemestre = dadosCurso[ano]?.["atual"] || Object.values(dadosCurso[ano] || {})[0];
                percorrerBlocoSemestre(blocoSemestre, curso, ano);
            });
        } else {
            const blocoSemestre = dadosCurso["atual"] || Object.values(dadosCurso)[0];
            percorrerBlocoSemestre(blocoSemestre, curso, "");
        }
    }

    const linhasOrdenadas = Object.values(mapaPorHora).sort((a, b) => a.hora.localeCompare(b.hora));

    corpoTabela.innerHTML = "";
    if (linhasOrdenadas.length === 0) {
        corpoTabela.innerHTML = '<tr><td colspan="6" style="color:#666;padding:20px;">Nenhuma aula alocada para este docente no semestre atual (2026.2).</td></tr>';
        return;
    }

    linhasOrdenadas.forEach(linha => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>${linha.hora}</strong></td>
            <td>${linha.seg}</td>
            <td>${linha.ter}</td>
            <td>${linha.qua}</td>
            <td>${linha.qui}</td>
            <td>${linha.sex}</td>
        `;
        corpoTabela.appendChild(tr);
    });
}

// =========================================================================
// MAPA FÍSICO REAL DE SALAS - IFMA CAMPUS SÃO JOSÉ DE RIBAMAR (2026.2)
// =========================================================================
function carregarMapaSalas() {
    const corpoMapa = document.getElementById("corpoMapaSalas");
    if (!corpoMapa) return;

    const salasCampus = [
        { sala: "Laboratório 1", curso: "TIA (1º/2º/3º) • TJD (2º/3º) • TEA (3º) • EJA Redes", prof: "Artur, De Paula, Tâmara, Karoline Leão, Eduardo, Gerson, Plácido", status: "Em Uso" },
        { sala: "Laboratório 2", curso: "TEA (1º/2º/3º) • TIA (3º) • TAI (1º) • EJA Redes", prof: "Marcos, Letícia, Gerson, Tâmara, Eduardo, Sidney, Karoline Leão", status: "Em Uso" },
        { sala: "Fábrica de Inovação", curso: "Ambiente de Projetos e Inovação", prof: "Disponível para agendamento", status: "Livre" },
        { sala: "Sala 01", curso: "TJD 2º Ano [M] • TAI 1º Ano [V] • Esp. Ed. Especial [N]", prof: "Flávio, Glauco, Luana, Jane Lindoso, Carvalho Jr, Analya", status: "Em Uso" },
        { sala: "Sala 02", curso: "TJD 3º Ano [M] • TAI 3º Ano [V] • Grad. PRG 2º Per. [N]", prof: "Karina, Ronald, Flávya, Isabel Marques, Sidney, Virginia", status: "Em Uso" },
        { sala: "Sala 03", curso: "TEA 3º Ano [M] • TIA 2º Ano [V] • Grad. PRG 4º Per. [N]", prof: "Marcos, Luana Alves, Glauco, Anderson, Maranhão, Luzimar", status: "Em Uso" },
        { sala: "Sala 04", curso: "TIA 1º Ano [M] • TIA 3º Ano [V] • Grad. PRG 6º Per. [N]", prof: "Debora Macedo, Ronald, Vilson, Neuma Cunha, Karina, Cleo", status: "Em Uso" },
        { sala: "Sala 05", curso: "TAI 2º Ano [M] • EJA Redes 2º Módulo [V]", prof: "Dulce Borges, Samuel, Glauco, Virginia, Ivana Duailibe", status: "Em Uso" },
        { sala: "Sala 06", curso: "TEA 1º Ano [M] • EJA Redes 4º Módulo [V]", prof: "Ronald, Dulce Borges, Dayana, Marcelle, Vilson", status: "Em Uso" },
        { sala: "Sala 07", curso: "TIA 2º Ano / TAI 2º Ano • EJA Redes 6º Módulo [V]", prof: "Ronaldo, Ronaldo Junior, Adriana, Chagas, Garcês", status: "Em Uso" },
        { sala: "Sala 08", curso: "TEA 2º Ano [V]", prof: "Deidla Moraes, Marcos, Glauco, Torreão, Letícia, Luzyanne", status: "Em Uso" },
        { sala: "Sala 09", curso: "Contraturnos: TEA 1º/2º/3º • TJD 2º/3º • TAI 1º/2º/3º • TIA 1º/2º", prof: "Fábia Holanda, Wellyza, Bruna, Natália, Adriana, Torreão, Marcos", status: "Em Uso" }
    ];

    let mapaHTML = "";
    salasCampus.forEach(item => {
        const classeStatus = item.status === "Em Uso"
            ? "color: #2e7d32; font-weight: bold;"
            : "color: #1565c0; font-weight: bold;";

        mapaHTML += `
            <tr>
                <td><strong>${item.sala}</strong></td>
                <td>${item.curso}</td>
                <td>${item.prof}</td>
                <td style="${classeStatus}">${item.status}</td>
            </tr>
        `;
    });

    corpoMapa.innerHTML = mapaHTML;
}