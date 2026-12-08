// professor.js

const sessaoAtual = verificarAcesso('Professor');
configurarBotaoSair();

document.getElementById('btnImprimirHorario').addEventListener('click', function () {
    window.print();
});

document.addEventListener("DOMContentLoaded", () => {
    const sessao = obterSessao();
    const matriculaLogada = sessao ? sessao.matricula : "";
    let nomeProfessorLogado = sessao ? sessao.nome : "";
    const perfil = sessao ? sessao.perfil : "";
    const selectDocente = document.getElementById("filtroDocente");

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

    // Resolve o nome real pela matrícula caso o cache antigo tenha salvo "Usuário XXXXX"
    if (matriculaLogada) {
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
        selectDocente.value = "Luiz Carlos Costa Fonseca";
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

    function processarLinhas(linhas, curso) {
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
                    return `<strong>${materiaNome}</strong><br><small style="color:#28a745">${curso.toUpperCase()}${salaTexto}</small>`;
                }
                return null;
            }

            const segAula = filtrarDia(linha.seg);
            const terAula = filtrarDia(linha.ter);
            const quaAula = filtrarDia(linha.qua);
            const quiAula = filtrarDia(linha.qui);
            const sexAula = filtrarDia(linha.sex);

            if (segAula) mapaPorHora[linha.hora].seg = segAula;
            if (terAula) mapaPorHora[linha.hora].ter = terAula;
            if (quaAula) mapaPorHora[linha.hora].qua = quaAula;
            if (quiAula) mapaPorHora[linha.hora].qui = quiAula;
            if (sexAula) mapaPorHora[linha.hora].sex = sexAula;
        });
    }

    for (let curso in bancoHorarios) {
        const blocoSemestre = bancoHorarios[curso]["atual"] || Object.values(bancoHorarios[curso])[0];
        if (!blocoSemestre) continue;

        if (Array.isArray(blocoSemestre)) {
            processarLinhas(blocoSemestre, curso);
        } else {
            ['manha', 'tarde', 'noite'].forEach(turno => {
                if (Array.isArray(blocoSemestre[turno])) {
                    processarLinhas(blocoSemestre[turno], curso);
                }
            });
        }
    }

    const linhasOrdenadas = Object.values(mapaPorHora).sort((a, b) => a.hora.localeCompare(b.hora));

    corpoTabela.innerHTML = "";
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
        { sala: "Sala 09", curso: "Contra-turnos: TEA 1º/2º/3º • TJD 2º/3º • TAI 1º/3º • TIA 1º", prof: "Fábia Holanda, Wellyza, Bruna, Natália, Adriana, Torreão, Marcos", status: "Em Uso" }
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