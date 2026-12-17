// =========================================================================
// 1. AUTENTICAÇÃO E INICIALIZAÇÃO DO PAINEL DO SERVIDOR
// =========================================================================
const turnoPadraoAdm = {
    informatica: { "1": "manha", "2": "tarde", "3": "tarde" },
    adm:         { "1": "tarde", "2": "manha", "3": "tarde" },
    jogos:       { "1": "manha", "2": "manha", "3": "manha" },
    eletro:      { "1": "manha", "2": "tarde", "3": "manha" }
};

function aplicarTurnoAutomaticoAdm() {
    const curso = document.getElementById("admCurso")?.value;
    const ano = document.getElementById("admAno")?.value;
    const selectTurno = document.getElementById("admTurno");

    if (curso && ano && selectTurno && turnoPadraoAdm[curso]?.[ano]) {
        selectTurno.value = turnoPadraoAdm[curso][ano];
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const sessao = typeof obterSessao === "function" ? obterSessao() : null;

    if (!sessao || sessao.perfil !== "Servidor") {
        alert("Acesso restrito aos Servidores. Faça login pelo sistema.");
        window.location.href = "index.html";
        return;
    }

    const elMatricula = document.getElementById("dashMatricula");
    const elPerfil = document.getElementById("dashPerfil");
    if (elMatricula) elMatricula.textContent = sessao.matricula;
    if (elPerfil) elPerfil.textContent = sessao.perfil;

    if (typeof configurarBotaoSair === "function") {
        configurarBotaoSair();
    }

    configurarNavegacaoCards();
    atualizarResumoNumeros();
    aplicarTurnoAutomaticoAdm();
    carregarGradeParaEdicao();
    renderizarTabelaProfessores();

    // Listeners de filtro e salvamento de grade (com vínculo automático de Turno)
    document.getElementById("admCurso")?.addEventListener("change", () => {
        aplicarTurnoAutomaticoAdm();
        carregarGradeParaEdicao();
    });
    document.getElementById("admAno")?.addEventListener("change", () => {
        aplicarTurnoAutomaticoAdm();
        carregarGradeParaEdicao();
    });
    document.getElementById("admSemestre")?.addEventListener("change", carregarGradeParaEdicao);
    document.getElementById("admTurno")?.addEventListener("change", carregarGradeParaEdicao);
    document.getElementById("btnSalvarGrade")?.addEventListener("click", salvarGradeEditada);

    // Listener de cadastro de professores
    document.getElementById("formCadastroProfessor")?.addEventListener("submit", cadastrarNovoProfessor);

    // Listener de importação XML
    document.getElementById("formImportarXml")?.addEventListener("submit", processarImportacaoXml);

    // Listeners de exportação (XML, CSV e Impressão/PDF)
    document.getElementById("btnExportarXml")?.addEventListener("click", exportarGradeAtualXML);
    document.getElementById("btnExportarCsv")?.addEventListener("click", exportarTodosHorariosCSV);
    document.getElementById("btnImprimirAdm")?.addEventListener("click", () => window.print());
});

// =========================================================================
// 2. NAVEGAÇÃO ENTRE SECÇÕES DAS AÇÕES ADMINISTRATIVAS
// =========================================================================
function configurarNavegacaoCards() {
    const botoesAcao = document.querySelectorAll(".acao-card");
    const secoes = document.querySelectorAll(".secao-painel");

    botoesAcao.forEach(botao => {
        botao.addEventListener("click", () => {
            const alvo = botao.dataset.target;
            secoes.forEach(sec => sec.classList.remove("ativa"));

            const secaoAlvo = document.getElementById(`secao-${alvo}`);
            if (secaoAlvo) {
                secaoAlvo.classList.add("ativa");
                secaoAlvo.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    });
}

function atualizarResumoNumeros() {
    const professores = JSON.parse(localStorage.getItem("professores") || "[]");
    const elProf = document.getElementById("resumoProfessores");
    if (elProf) elProf.textContent = professores.length;
}

// =========================================================================
// 3. EDIÇÃO E SALVAMENTO DA GRADE HORÁRIA (INCLUINDO CONTRATURNOS)
// =========================================================================
function escaparAtributo(valor) {
    return String(valor || "")
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

function obterFiltrosGrade() {
    return {
        curso: document.getElementById("admCurso")?.value || "informatica",
        ano: document.getElementById("admAno")?.value || "1",
        semestre: document.getElementById("admSemestre")?.value || "atual",
        turno: document.getElementById("admTurno")?.value || "manha"
    };
}

function obterLinhasGrade(bancoHorarios, curso, ano, semestre, turno) {
    const dadosPorAno = bancoHorarios[curso]?.[ano]?.[semestre];
    if (dadosPorAno) {
        return Array.isArray(dadosPorAno) ? dadosPorAno : (dadosPorAno[turno] || []);
    }

    if (ano === "1" && bancoHorarios[curso]?.[semestre]) {
        const dadosLegado = bancoHorarios[curso][semestre];
        return Array.isArray(dadosLegado) ? dadosLegado : (dadosLegado[turno] || []);
    }

    return [];
}

function gerarModelosVaziosPorTurno(turno) {
    const horariosPorTurno = {
        manha: ["07:10 - 08:00", "08:00 - 08:50", "08:50 - 09:40", "10:00 - 10:50", "10:50 - 11:40", "11:40 - 12:30"],
        tarde: ["13:10 - 14:00", "14:00 - 14:50", "14:50 - 15:40", "16:00 - 16:50", "16:50 - 17:40", "17:40 - 18:30"],
        noite: ["19:00 - 20:00", "20:00 - 21:00", "21:00 - 22:00"]
    };
    return (horariosPorTurno[turno] || horariosPorTurno.manha).map(hora => ({
        hora, seg: "-", ter: "-", qua: "-", qui: "-", sex: "-"
    }));
}

function criarGradeVaziaParaEdicao() {
    const { curso, ano, semestre, turno } = obterFiltrosGrade();
    const bancoHorarios = JSON.parse(localStorage.getItem("bancoHorarios") || "{}");

    if (!bancoHorarios[curso]) bancoHorarios[curso] = {};
    if (!bancoHorarios[curso][ano]) bancoHorarios[curso][ano] = {};
    if (!bancoHorarios[curso][ano][semestre] || Array.isArray(bancoHorarios[curso][ano][semestre])) {
        bancoHorarios[curso][ano][semestre] = { manha: [], tarde: [], noite: [] };
    }

    bancoHorarios[curso][ano][semestre][turno] = gerarModelosVaziosPorTurno(turno);
    localStorage.setItem("bancoHorarios", JSON.stringify(bancoHorarios));
    carregarGradeParaEdicao();
}

function carregarGradeParaEdicao() {
    const tbody = document.getElementById("corpoTabelaAdmHorarios");
    if (!tbody) return;

    const bancoHorarios = JSON.parse(localStorage.getItem("bancoHorarios") || "{}");
    const { curso, ano, semestre, turno } = obterFiltrosGrade();

    const linhas = obterLinhasGrade(bancoHorarios, curso, ano, semestre, turno);

    tbody.innerHTML = "";

    if (!linhas || linhas.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center; padding:22px; color:#666;">
                    Nenhuma grade ou contraturno cadastrado para o ${ano}º Ano neste turno/período.<br><br>
                    <button type="button" class="btn-acao-primaria" onclick="criarGradeVaziaParaEdicao()">+ Criar Horário / Contraturno neste Turno</button>
                </td>
            </tr>`;
        return;
    }

    linhas.forEach((linha, idx) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><input type="text" class="input-grade" data-idx="${idx}" data-campo="hora" value="${escaparAtributo(linha.hora)}"></td>
            <td><input type="text" class="input-grade" data-idx="${idx}" data-campo="seg" value="${escaparAtributo(linha.seg)}"></td>
            <td><input type="text" class="input-grade" data-idx="${idx}" data-campo="ter" value="${escaparAtributo(linha.ter)}"></td>
            <td><input type="text" class="input-grade" data-idx="${idx}" data-campo="qua" value="${escaparAtributo(linha.qua)}"></td>
            <td><input type="text" class="input-grade" data-idx="${idx}" data-campo="qui" value="${escaparAtributo(linha.qui)}"></td>
            <td><input type="text" class="input-grade" data-idx="${idx}" data-campo="sex" value="${escaparAtributo(linha.sex)}"></td>
        `;
        tbody.appendChild(tr);
    });
}

function salvarGradeEditada() {
    const inputs = document.querySelectorAll("#corpoTabelaAdmHorarios .input-grade");
    if (inputs.length === 0) {
        alert("Não há linhas para salvar neste turno.");
        return;
    }

    const { curso, ano, semestre, turno } = obterFiltrosGrade();

    const novasLinhas = [];
    inputs.forEach(input => {
        const idx = Number(input.dataset.idx);
        const campo = input.dataset.campo;
        if (!novasLinhas[idx]) novasLinhas[idx] = {};
        novasLinhas[idx][campo] = input.value;
    });

    const bancoHorarios = JSON.parse(localStorage.getItem("bancoHorarios") || "{}");
    if (!bancoHorarios[curso]) bancoHorarios[curso] = {};
    if (!bancoHorarios[curso][ano]) bancoHorarios[curso][ano] = {};
    if (!bancoHorarios[curso][ano][semestre] || Array.isArray(bancoHorarios[curso][ano][semestre])) {
        bancoHorarios[curso][ano][semestre] = { manha: [], tarde: [], noite: [] };
    }

    bancoHorarios[curso][ano][semestre][turno] = novasLinhas;
    localStorage.setItem("bancoHorarios", JSON.stringify(bancoHorarios));

    alert(`Alterações salvas com sucesso na grade do ${ano}º Ano (${turno})!`);
}

// =========================================================================
// 4. CADASTRO E LISTAGEM DE PROFESSORES
// =========================================================================
function renderizarTabelaProfessores() {
    const tbody = document.getElementById("corpoTabelaProfessores");
    if (!tbody) return;

    const professores = JSON.parse(localStorage.getItem("professores") || "[]");
    tbody.innerHTML = "";

    const nomesAreas = {
        informatica: "Informática",
        adm: "Administração",
        jogos: "Jogos Digitais",
        eletro: "EletroEletrônica"
    };

    professores.forEach((prof, index) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>${prof.nome}</strong></td>
            <td>${prof.matricula}</td>
            <td>${nomesAreas[prof.turma] || prof.turma}</td>
            <td>
                <button type="button" class="btn-remover-prof" onclick="removerProfessor(${index})">Remover</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function cadastrarNovoProfessor(event) {
    event.preventDefault();

    const nome = document.getElementById("profNome").value.trim();
    const matricula = document.getElementById("profMatricula").value.trim();
    const turma = document.getElementById("profTurma").value;

    if (!nome || !matricula) return;

    const professores = JSON.parse(localStorage.getItem("professores") || "[]");
    if (professores.some(p => p.matricula === matricula)) {
        alert("Esta matrícula já está cadastrada no corpo docente.");
        return;
    }

    professores.push({ nome, matricula, turma });
    professores.sort((a, b) => a.nome.localeCompare(b.nome));
    localStorage.setItem("professores", JSON.stringify(professores));

    document.getElementById("formCadastroProfessor").reset();
    atualizarResumoNumeros();
    renderizarTabelaProfessores();
    alert(`Docente ${nome} cadastrado com sucesso!`);
}

function removerProfessor(index) {
    const professores = JSON.parse(localStorage.getItem("professores") || "[]");
    const prof = professores[index];
    if (!prof) return;

    if (confirm(`Deseja remover ${prof.nome} (${prof.matricula}) da lista de docentes?`)) {
        professores.splice(index, 1);
        localStorage.setItem("professores", JSON.stringify(professores));
        atualizarResumoNumeros();
        renderizarTabelaProfessores();
    }
}

// =========================================================================
// 5. EXPORTAÇÃO E IMPORTAÇÃO DE XML (.XML) + CSV
// =========================================================================
function escaparXML(texto) {
    return String(texto || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");
}

function extrairDadosCelulaXML(htmlCelula) {
    if (!htmlCelula || htmlCelula.trim() === "-" || htmlCelula.trim() === "") {
        return { disciplina: "", professor: "", sala: "" };
    }

    const temp = document.createElement("div");
    temp.innerHTML = htmlCelula;

    const spanProf = temp.querySelector(".professor");
    let infoProfSala = "";
    if (spanProf) {
        infoProfSala = spanProf.textContent.trim();
        spanProf.remove();
    }

    const disciplina = temp.textContent.trim();
    let professor = infoProfSala;
    let sala = "";

    const matchSala = infoProfSala.match(/^(.*?)\s*\(([^)]+)\)$/);
    if (matchSala) {
        professor = matchSala[1].trim();
        sala = matchSala[2].trim();
    }

    return { disciplina, professor, sala };
}

function exportarGradeAtualXML() {
    const bancoHorarios = JSON.parse(localStorage.getItem("bancoHorarios") || "{}");
    const { curso, ano, semestre, turno } = obterFiltrosGrade();

    const linhas = obterLinhasGrade(bancoHorarios, curso, ano, semestre, turno);

    if (!linhas || linhas.length === 0) {
        alert(`Não há horários cadastrados para o ${ano}º Ano do curso e turno selecionados.`);
        return;
    }

    const dias = [
        { chave: "seg", nome: "Segunda-feira", id: 1 },
        { chave: "ter", nome: "Terça-feira", id: 2 },
        { chave: "qua", nome: "Quarta-feira", id: 3 },
        { chave: "qui", nome: "Quinta-feira", id: 4 },
        { chave: "sex", nome: "Sexta-feira", id: 5 }
    ];

    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
    xml += `<timetable campus="IFMA - São José de Ribamar" curso="${escaparXML(curso)}" ano="${escaparXML(ano)}" semestre="${escaparXML(semestre)}" turno="${escaparXML(turno)}" gerado_em="${new Date().toISOString()}">\n`;
    xml += `  <periods>\n`;

    linhas.forEach((linha, index) => {
        const [inicio, fim] = (linha.hora || "").split("-").map(s => s.trim());
        xml += `    <period period="${index + 1}" starttime="${escaparXML(inicio || "")}" endtime="${escaparXML(fim || "")}" />\n`;
    });

    xml += `  </periods>\n`;
    xml += `  <cards>\n`;

    linhas.forEach((linha, index) => {
        const periodo = index + 1;
        dias.forEach(dia => {
            const { disciplina, professor, sala } = extrairDadosCelulaXML(linha[dia.chave]);
            if (disciplina) {
                xml += `    <card day="${dia.id}" dayname="${dia.nome}" period="${periodo}" hora="${escaparXML(linha.hora)}">\n`;
                xml += `      <subject>${escaparXML(disciplina)}</subject>\n`;
                xml += `      <teacher>${escaparXML(professor)}</teacher>\n`;
                xml += `      <classroom>${escaparXML(sala)}</classroom>\n`;
                xml += `    </card>\n`;
            }
        });
    });

    xml += `  </cards>\n`;
    xml += `</timetable>`;

    const blob = new Blob([xml], { type: "application/xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `horario_ifma_${curso}_${ano}ano_${turno}_2026_2.xml`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

function processarImportacaoXml(event) {
    event.preventDefault();
    const inputArquivo = document.getElementById("arquivoXml");
    const arquivo = inputArquivo?.files[0];
    if (!arquivo) return;

    const statusBox = document.getElementById("statusImportacao");
    const logDiv = document.getElementById("logImportacao");

    const leitor = new FileReader();
    leitor.onload = function (e) {
        try {
            const parser = new DOMParser();
            const xmlDoc = parser.parseFromString(e.target.result, "application/xml");

            if (xmlDoc.querySelector("parsererror")) {
                throw new Error("O ficheiro XML está mal formatado ou corrompido.");
            }

            const periods = Array.from(xmlDoc.querySelectorAll("period"));
            const cards = Array.from(xmlDoc.querySelectorAll("card"));

            if (periods.length === 0 || cards.length === 0) {
                throw new Error("Estrutura XML incompatível: tags <period> ou <card> não encontradas.");
            }

            const mapaDias = { "1": "seg", "2": "ter", "3": "qua", "4": "qui", "5": "sex" };
            const novaGrade = periods.map(p => ({
                hora: `${p.getAttribute("starttime") || ""} - ${p.getAttribute("endtime") || ""}`,
                seg: "-", ter: "-", qua: "-", qui: "-", sex: "-"
            }));

            cards.forEach(card => {
                const diaId = card.getAttribute("day");
                const periodoIdx = Number(card.getAttribute("period")) - 1;
                const chaveDia = mapaDias[diaId];

                if (chaveDia && novaGrade[periodoIdx]) {
                    const subj = card.querySelector("subject")?.textContent?.trim() || "";
                    const teach = card.querySelector("teacher")?.textContent?.trim() || "";
                    const room = card.querySelector("classroom")?.textContent?.trim() || "";

                    const detalhe = room ? `${teach} (${room})` : teach;
                    novaGrade[periodoIdx][chaveDia] = detalhe
                        ? `${subj}<span class='professor'>${detalhe}</span>`
                        : subj;
                }
            });

            const { curso, ano, semestre, turno } = obterFiltrosGrade();

            const bancoHorarios = JSON.parse(localStorage.getItem("bancoHorarios") || "{}");
            if (!bancoHorarios[curso]) bancoHorarios[curso] = {};
            if (!bancoHorarios[curso][ano]) bancoHorarios[curso][ano] = {};
            if (!bancoHorarios[curso][ano][semestre] || Array.isArray(bancoHorarios[curso][ano][semestre])) {
                bancoHorarios[curso][ano][semestre] = { manha: [], tarde: [], noite: [] };
            }

            bancoHorarios[curso][ano][semestre][turno] = novaGrade;
            localStorage.setItem("bancoHorarios", JSON.stringify(bancoHorarios));

            carregarGradeParaEdicao();

            if (statusBox && logDiv) {
                statusBox.style.display = "block";
                logDiv.innerHTML = `<p style="color:#2e7d32;">✅ Importação concluída: <strong>${cards.length}</strong> aulas aplicadas em <strong>${curso.toUpperCase()} - ${ano}º Ano (${turno})</strong>.</p>`;
            }
            inputArquivo.value = "";
        } catch (erro) {
            if (statusBox && logDiv) {
                statusBox.style.display = "block";
                logDiv.innerHTML = `<p style="color:#c62828;">❌ ${erro.message}</p>`;
            }
        }
    };
    leitor.readAsText(arquivo, "UTF-8");
}

function exportarTodosHorariosCSV() {
    const bancoHorarios = JSON.parse(localStorage.getItem("bancoHorarios") || "{}");
    const linhasCSV = ["Curso;Ano;Semestre;Turno;Horario;Segunda;Terca;Quarta;Quinta;Sexta"];
    const limpar = txt => String(txt || "-").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

    Object.entries(bancoHorarios).forEach(([curso, nivel1]) => {
        Object.entries(nivel1).forEach(([chave1, conteudo1]) => {
            if (["1", "2", "3"].includes(chave1)) {
                const ano = `${chave1}º Ano`;
                Object.entries(conteudo1).forEach(([semestre, turnos]) => {
                    if (Array.isArray(turnos)) return;
                    Object.entries(turnos).forEach(([turno, aulas]) => {
                        aulas.forEach(a => {
                            linhasCSV.push(`${curso};${ano};${semestre};${turno};${limpar(a.hora)};${limpar(a.seg)};${limpar(a.ter)};${limpar(a.qua)};${limpar(a.qui)};${limpar(a.sex)}`);
                        });
                    });
                });
            } else {
                const semestre = chave1;
                if (Array.isArray(conteudo1)) return;
                Object.entries(conteudo1).forEach(([turno, aulas]) => {
                    aulas.forEach(a => {
                        linhasCSV.push(`${curso};1º Ano;${semestre};${turno};${limpar(a.hora)};${limpar(a.seg)};${limpar(a.ter)};${limpar(a.qua)};${limpar(a.qui)};${limpar(a.sex)}`);
                    });
                });
            }
        });
    });

    const blob = new Blob(["\uFEFF" + linhasCSV.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "horarios_completos_ifma_2026_2.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}