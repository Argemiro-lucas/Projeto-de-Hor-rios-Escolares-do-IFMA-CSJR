// =========================================================================
// 1. CONTROLE DE VERSÃO E SEED DA GRADE OFICIAL (IFMA SJR - 2026.2)
// =========================================================================
const VERSAO_BANCO_OFICIAL = "2026.2_OFICIAL_CONTRATURNOS_V2";

// Remove qualquer rastro de usuários simulados antigos do navegador
localStorage.removeItem('usuariosSimulados');

const professoresIFMAPadrao = [
    { nome: "Adriana", matricula: "100101", turma: "informatica" },
    { nome: "Alcione", matricula: "100102", turma: "informatica" },
    { nome: "Alcione Costa", matricula: "100103", turma: "adm" },
    { nome: "Alexsandra Lins", matricula: "100104", turma: "adm" },
    { nome: "Analya", matricula: "100105", turma: "adm" },
    { nome: "Anderson", matricula: "100106", turma: "adm" },
    { nome: "Aparecida", matricula: "100107", turma: "jogos" },
    { nome: "Aretusa", matricula: "100108", turma: "informatica" },
    { nome: "Arimatéia", matricula: "100109", turma: "eletro" },
    { nome: "Artur", matricula: "101010", turma: "jogos" },
    { nome: "Bruna", matricula: "100111", turma: "adm" },
    { nome: "Carlos Eduardo", matricula: "100112", turma: "jogos" },
    { nome: "Carvalho Jr", matricula: "100113", turma: "informatica" },
    { nome: "Chagas", matricula: "100114", turma: "jogos" },
    { nome: "Cláudio", matricula: "100115", turma: "informatica" },
    { nome: "Cláudio Pereira da Silva", matricula: "100116", turma: "adm" },
    { nome: "Cleo", matricula: "100117", turma: "adm" },
    { nome: "Cleomar Lima", matricula: "100118", turma: "adm" },
    { nome: "Cleuma Almeida", matricula: "100119", turma: "adm" },
    { nome: "Dayana", matricula: "100120", turma: "informatica" },
    { nome: "Dayana Delmiro", matricula: "100121", turma: "adm" },
    { nome: "De Paula", matricula: "101040", turma: "jogos" },
    { nome: "Debora Macedo", matricula: "100123", turma: "informatica" },
    { nome: "Deidla Moraes", matricula: "100124", turma: "eletro" },
    { nome: "Dulce Borges", matricula: "100125", turma: "adm" },
    { nome: "Edalton", matricula: "100126", turma: "eletro" },
    { nome: "Eduardo", matricula: "100127", turma: "informatica" },
    { nome: "Edvan Ferreira", matricula: "100128", turma: "adm" },
    { nome: "Évila", matricula: "100129", turma: "eletro" },
    { nome: "Fábia Holanda", matricula: "100130", turma: "adm" },
    { nome: "Flávio", matricula: "100131", turma: "jogos" },
    { nome: "Flávya", matricula: "100132", turma: "adm" },
    { nome: "Garcês", matricula: "100133", turma: "informatica" },
    { nome: "Gerson", matricula: "100134", turma: "informatica" },
    { nome: "Glauco", matricula: "100135", turma: "jogos" },
    { nome: "Gláucio", matricula: "100136", turma: "jogos" },
    { nome: "Isabel Marques", matricula: "100137", turma: "adm" },
    { nome: "Ivana Duailibe", matricula: "100138", turma: "adm" },
    { nome: "Jane Lindoso", matricula: "100139", turma: "adm" },
    { nome: "Jhose Costa", matricula: "100140", turma: "eletro" },
    { nome: "João Batista", matricula: "100141", turma: "eletro" },
    { nome: "Karina", matricula: "100142", turma: "adm" },
    { nome: "Karoline Leão", matricula: "101020", turma: "informatica" },
    { nome: "Keylla Lima", matricula: "100144", turma: "informatica" },
    { nome: "Letícia", matricula: "100145", turma: "eletro" },
    { nome: "Luana Alves", matricula: "100146", turma: "informatica" },
    { nome: "Luzimar", matricula: "100147", turma: "adm" },
    { nome: "Luzyanne", matricula: "100148", turma: "informatica" },
    { nome: "Maranhão", matricula: "100149", turma: "adm" },
    { nome: "Marcelle", matricula: "100150", turma: "informatica" },
    { nome: "Marcos", matricula: "100151", turma: "eletro" },
    { nome: "Mayara Anunciação", matricula: "100152", turma: "jogos" },
    { nome: "Meiriluce Portela", matricula: "100153", turma: "adm" },
    { nome: "Meirinalva", matricula: "100154", turma: "eletro" },
    { nome: "Natália", matricula: "100155", turma: "jogos" },
    { nome: "Neuma Cunha", matricula: "100156", turma: "adm" },
    { nome: "Plácido", matricula: "100157", turma: "informatica" },
    { nome: "Reginaldo", matricula: "100158", turma: "informatica" },
    { nome: "Rejane Santos", matricula: "100159", turma: "adm" },
    { nome: "Ronald", matricula: "100160", turma: "informatica" },
    { nome: "Ronaldo", matricula: "100161", turma: "adm" },
    { nome: "Ronaldo Junior", matricula: "100162", turma: "adm" },
    { nome: "Samuel", matricula: "100163", turma: "adm" },
    { nome: "Samuel Barroso", matricula: "100164", turma: "eletro" },
    { nome: "Sidney", matricula: "100165", turma: "informatica" },
    { nome: "Suzany", matricula: "100166", turma: "jogos" },
    { nome: "Tâmara", matricula: "101030", turma: "informatica" },
    { nome: "Torreão", matricula: "100168", turma: "eletro" },
    { nome: "Vilena", matricula: "100169", turma: "informatica" },
    { nome: "Vilson Morais", matricula: "100170", turma: "adm" },
    { nome: "Virginia", matricula: "100171", turma: "adm" },
    { nome: "Weline", matricula: "100172", turma: "jogos" },
    { nome: "Wellyza", matricula: "100173", turma: "eletro" },
    { nome: "Wilton", matricula: "100174", turma: "adm" }
];

// =========================================================================
// 2. GRADE HORÁRIA OFICIAL 2026.2 (TURNO REGULAR + CONTRATURNOS)
// =========================================================================
const bancoHorariosPadrao = {
    informatica: {
        "1": {
            atual: {
                manha: [
                    {
                        hora: "07:10 - 08:00",
                        seg: "Química 1<span class='professor'>Debora Macedo (Sala 04)</span>",
                        ter: "Geografia 1<span class='professor'>Reginaldo (Sala 04)</span>",
                        qua: "Informática Básica<span class='professor'>Gerson (Laboratório 1)</span>",
                        qui: "Matemática 1<span class='professor'>Ronald (Sala 04)</span>",
                        sex: "Programação I<span class='professor'>Plácido (Laboratório 1)</span>"
                    },
                    {
                        hora: "08:00 - 08:50",
                        seg: "Química 1<span class='professor'>Debora Macedo (Sala 04)</span>",
                        ter: "Geografia 1<span class='professor'>Reginaldo (Sala 04)</span>",
                        qua: "Informática Básica<span class='professor'>Gerson (Laboratório 1)</span>",
                        qui: "Matemática 1<span class='professor'>Ronald (Sala 04)</span>",
                        sex: "Programação I<span class='professor'>Plácido (Laboratório 1)</span>"
                    },
                    {
                        hora: "08:50 - 09:40",
                        seg: "Física 1<span class='professor'>Flávio (Sala 04)</span>",
                        ter: "Biologia 1<span class='professor'>Weline (Sala 04)</span>",
                        qua: "Redes de Computadores<span class='professor'>Artur (Laboratório 1)</span>",
                        qui: "Matemática 1<span class='professor'>Ronald (Sala 04)</span>",
                        sex: "Língua Espanhola I<span class='professor'>Keylla Lima (Sala 04)</span>"
                    },
                    {
                        hora: "10:00 - 10:50",
                        seg: "Física 1<span class='professor'>Flávio (Sala 04)</span>",
                        ter: "Biologia 1<span class='professor'>Weline (Sala 04)</span>",
                        qua: "Redes de Computadores<span class='professor'>Artur (Laboratório 1)</span>",
                        qui: "Língua Portuguesa 1<span class='professor'>Carvalho Jr (Sala 04)</span>",
                        sex: "Língua Espanhola I<span class='professor'>Keylla Lima (Sala 04)</span>"
                    },
                    {
                        hora: "10:50 - 11:40",
                        seg: "Programação WEB<span class='professor'>Tâmara (Laboratório 1)</span>",
                        ter: "Arte I<span class='professor'>Rejane Santos (Sala 04)</span>",
                        qua: "Sociologia 1<span class='professor'>Dayana (Sala 04)</span>",
                        qui: "Língua Portuguesa 1<span class='professor'>Carvalho Jr (Sala 04)</span>",
                        sex: "História 1<span class='professor'>Aretusa (Sala 04)</span>"
                    },
                    {
                        hora: "11:40 - 12:30",
                        seg: "Programação WEB<span class='professor'>Tâmara (Laboratório 1)</span>",
                        ter: "Arte I<span class='professor'>Rejane Santos (Sala 04)</span>",
                        qua: "Sociologia 1<span class='professor'>Dayana (Sala 04)</span>",
                        qui: "Língua Portuguesa 1<span class='professor'>Carvalho Jr (Sala 04)</span>",
                        sex: "História 1<span class='professor'>Aretusa (Sala 04)</span>"
                    }
                ],
                // Contraturno Vespertino (TIA 1º Ano)
                tarde: [
                    {
                        hora: "14:00 - 14:50",
                        seg: "-",
                        ter: "Educação Física 1 [Contraturno]<span class='professor'>Adriana (Sala 09)</span>",
                        qua: "-",
                        qui: "-",
                        sex: "-"
                    },
                    {
                        hora: "14:50 - 15:40",
                        seg: "-",
                        ter: "Educação Física 1 [Contraturno]<span class='professor'>Adriana (Sala 09)</span>",
                        qua: "-",
                        qui: "-",
                        sex: "-"
                    }
                ],
                noite: []
            },
            proximo: { manha: [], tarde: [], noite: [] },
            "2026.1": { manha: [], tarde: [], noite: [] }
        },
        "2": {
            atual: {
                // Contraturno Matutino (TIA 2º Ano)
                manha: [
                    {
                        hora: "08:50 - 09:40",
                        seg: "-",
                        ter: "-",
                        qua: "Educação Física 2 [Contraturno]<span class='professor'>Adriana (Sala 09)</span>",
                        qui: "-",
                        sex: "-"
                    },
                    {
                        hora: "10:00 - 10:50",
                        seg: "-",
                        ter: "-",
                        qua: "Educação Física 2 [Contraturno]<span class='professor'>Adriana (Sala 09)</span>",
                        qui: "-",
                        sex: "-"
                    }
                ],
                tarde: [
                    {
                        hora: "13:10 - 14:00",
                        seg: "Engenharia de Software<span class='professor'>Eduardo (Laboratório 1)</span>",
                        ter: "Projeto de Desenv. Sistema I<span class='professor'>Tâmara (Laboratório 1)</span>",
                        qua: "Química 2<span class='professor'>Aparecida (Sala 03)</span>",
                        qui: "Língua Portuguesa 2<span class='professor'>Luana Alves (Sala 03)</span>",
                        sex: "Banco de Dados<span class='professor'>Karoline Leão (Laboratório 1)</span>"
                    },
                    {
                        hora: "14:00 - 14:50",
                        seg: "Engenharia de Software<span class='professor'>Eduardo (Laboratório 1)</span>",
                        ter: "Projeto de Desenv. Sistema I<span class='professor'>Tâmara (Laboratório 1)</span>",
                        qua: "Química 2<span class='professor'>Aparecida (Sala 03)</span>",
                        qui: "Língua Portuguesa 2<span class='professor'>Luana Alves (Sala 03)</span>",
                        sex: "Banco de Dados<span class='professor'>Karoline Leão (Laboratório 1)</span>"
                    },
                    {
                        hora: "14:50 - 15:40",
                        seg: "Física 2<span class='professor'>Luzyanne (Sala 03)</span>",
                        ter: "Projeto de Desenv. Sistema I<span class='professor'>Tâmara (Laboratório 1)</span>",
                        qua: "Sociologia 2<span class='professor'>Alcione (Sala 03)</span>",
                        qui: "Língua Portuguesa 2<span class='professor'>Luana Alves (Sala 03)</span>",
                        sex: "Língua Inglesa 1<span class='professor'>Carvalho Jr (Sala 03)</span>"
                    },
                    {
                        hora: "16:00 - 16:50",
                        seg: "Física 2<span class='professor'>Luzyanne (Sala 03)</span>",
                        ter: "Projeto de Desenv. Sistema I<span class='professor'>Tâmara (Laboratório 1)</span>",
                        qua: "Sociologia 2<span class='professor'>Alcione (Sala 03)</span>",
                        qui: "Matemática 2<span class='professor'>Glauco (Sala 03)</span>",
                        sex: "Língua Inglesa 1<span class='professor'>Carvalho Jr (Sala 03)</span>"
                    },
                    {
                        hora: "16:50 - 17:40",
                        seg: "Geografia 2<span class='professor'>Flavya (Sala 03)</span>",
                        ter: "História 2<span class='professor'>Fábia Holanda (Sala 03)</span>",
                        qua: "Biologia 2<span class='professor'>Vilena (Sala 03)</span>",
                        qui: "Matemática 2<span class='professor'>Glauco (Sala 03)</span>",
                        sex: "Programação II<span class='professor'>Plácido (Laboratório 1)</span>"
                    },
                    {
                        hora: "17:40 - 18:30",
                        seg: "Geografia 2<span class='professor'>Flavya (Sala 03)</span>",
                        ter: "História 2<span class='professor'>Fábia Holanda (Sala 03)</span>",
                        qua: "Biologia 2<span class='professor'>Vilena (Sala 03)</span>",
                        qui: "Matemática 2<span class='professor'>Glauco (Sala 03)</span>",
                        sex: "Programação II<span class='professor'>Plácido (Laboratório 1)</span>"
                    }
                ],
                noite: []
            },
            proximo: { manha: [], tarde: [], noite: [] },
            "2026.1": { manha: [], tarde: [], noite: [] }
        },
        "3": {
            atual: {
                manha: [],
                tarde: [
                    {
                        hora: "13:10 - 14:00",
                        seg: "-",
                        ter: "-",
                        qua: "Química 3<span class='professor'>Meirinalva (Sala 04)</span>",
                        qui: "-",
                        sex: "Infraestrutura de Redes<span class='professor'>Tâmara (Laboratório 2)</span>"
                    },
                    {
                        hora: "14:00 - 14:50",
                        seg: "-",
                        ter: "-",
                        qua: "Química 3<span class='professor'>Meirinalva (Sala 04)</span>",
                        qui: "-",
                        sex: "Infraestrutura de Redes<span class='professor'>Tâmara (Laboratório 2)</span>"
                    },
                    {
                        hora: "14:50 - 15:40",
                        seg: "Projeto de Sistema II<span class='professor'>Karoline Leão (Laboratório 1)</span>",
                        ter: "-",
                        qua: "Geografia 3<span class='professor'>Flávya (Sala 04)</span>",
                        qui: "-",
                        sex: "Língua Portuguesa e Literatura 3<span class='professor'>Luana Alves (Sala 04)</span>"
                    },
                    {
                        hora: "16:00 - 16:50",
                        seg: "Projeto de Sistema II<span class='professor'>Karoline Leão (Laboratório 1)</span>",
                        ter: "-",
                        qua: "Geografia 3<span class='professor'>Flávya (Sala 04)</span>",
                        qui: "-",
                        sex: "Língua Portuguesa e Literatura 3<span class='professor'>Luana Alves (Sala 04)</span>"
                    },
                    {
                        hora: "16:50 - 17:40",
                        seg: "Empreendedorismo<span class='professor'>Cláudio (Sala 04)</span>",
                        ter: "História 3<span class='professor'>Carlos Eduardo (Sala 04)</span>",
                        qua: "Programação III<span class='professor'>Eduardo (Laboratório 2)</span>",
                        qui: "-",
                        sex: "Língua Portuguesa e Literatura 3<span class='professor'>Luana Alves (Sala 04)</span>"
                    },
                    {
                        hora: "17:40 - 18:30",
                        seg: "Empreendedorismo<span class='professor'>Cláudio (Sala 04)</span>",
                        ter: "História 3<span class='professor'>Carlos Eduardo (Sala 04)</span>",
                        qua: "Programação III<span class='professor'>Eduardo (Laboratório 2)</span>",
                        qui: "-",
                        sex: "-"
                    }
                ],
                noite: []
            },
            proximo: { manha: [], tarde: [], noite: [] },
            "2026.1": { manha: [], tarde: [], noite: [] }
        }
    },

    adm: {
        "1": {
            atual: {
                // Contraturno Matutino (TAI 1º Ano)
                manha: [
                    {
                        hora: "08:50 - 09:40",
                        seg: "-",
                        ter: "-",
                        qua: "-",
                        qui: "Educação Física 1 [Contraturno]<span class='professor'>Wellyza (Sala 09)</span>",
                        sex: "-"
                    },
                    {
                        hora: "10:00 - 10:50",
                        seg: "-",
                        ter: "-",
                        qua: "-",
                        qui: "Educação Física 1 [Contraturno]<span class='professor'>Wellyza (Sala 09)</span>",
                        sex: "-"
                    }
                ],
                tarde: [
                    {
                        hora: "13:10 - 14:00",
                        seg: "Biologia 1<span class='professor'>Jane Lindoso (Sala 01)</span>",
                        ter: "Física 1<span class='professor'>Jhose Costa (Sala 01)</span>",
                        qua: "Arte 1<span class='professor'>Rejane Santos (Sala 01)</span>",
                        qui: "Matemática 1<span class='professor'>Glauco (Sala 01)</span>",
                        sex: "Teoria Geral da Administração<span class='professor'>Analya (Sala 01)</span>"
                    },
                    {
                        hora: "14:00 - 14:50",
                        seg: "Biologia 1<span class='professor'>Jane Lindoso (Sala 01)</span>",
                        ter: "Física 1<span class='professor'>Jhose Costa (Sala 01)</span>",
                        qua: "Arte 1<span class='professor'>Rejane Santos (Sala 01)</span>",
                        qui: "Matemática 1<span class='professor'>Glauco (Sala 01)</span>",
                        sex: "Teoria Geral da Administração<span class='professor'>Analya (Sala 01)</span>"
                    },
                    {
                        hora: "14:50 - 15:40",
                        seg: "Sociologia 1<span class='professor'>Alcione Costa (Sala 01)</span>",
                        ter: "Geografia 1<span class='professor'>Reginaldo (Sala 01)</span>",
                        qua: "Língua Inglesa 1<span class='professor'>Alexsandra Lins (Sala 01)</span>",
                        qui: "Matemática 1<span class='professor'>Glauco (Sala 01)</span>",
                        sex: "Filosofia 1<span class='professor'>Edvan Ferreira (Sala 01)</span>"
                    },
                    {
                        hora: "16:00 - 16:50",
                        seg: "Sociologia 1<span class='professor'>Alcione Costa (Sala 01)</span>",
                        ter: "Geografia 1<span class='professor'>Reginaldo (Sala 01)</span>",
                        qua: "Língua Inglesa 1<span class='professor'>Alexsandra Lins (Sala 01)</span>",
                        qui: "Língua Portuguesa 1<span class='professor'>Carvalho Jr (Sala 01)</span>",
                        sex: "Filosofia 1<span class='professor'>Edvan Ferreira (Sala 01)</span>"
                    },
                    {
                        hora: "16:50 - 17:40",
                        seg: "Introdução ao Direito<span class='professor'>Ronaldo (Sala 01)</span>",
                        ter: "Química 1<span class='professor'>Wilton (Sala 01)</span>",
                        qua: "História 1<span class='professor'>Aretusa (Sala 01)</span>",
                        qui: "Língua Portuguesa 1<span class='professor'>Carvalho Jr (Sala 01)</span>",
                        sex: "-"
                    },
                    {
                        hora: "17:40 - 18:30",
                        seg: "Introdução ao Direito<span class='professor'>Ronaldo (Sala 01)</span>",
                        ter: "Química 1<span class='professor'>Wilton (Sala 01)</span>",
                        qua: "História 1<span class='professor'>Aretusa (Sala 01)</span>",
                        qui: "Língua Portuguesa 1<span class='professor'>Carvalho Jr (Sala 01)</span>",
                        sex: "Sociologia 1<span class='professor'>Alcione Costa (Sala 01)</span>"
                    }
                ],
                noite: [
                    {
                        hora: "19:00 - 20:00",
                        seg: "Contabilidade Financeira (2º Per.) / Empreendedorismo (4º Per.)<span class='professor'>Isabel Marques (Sala 02) / Anderson (Sala 03)</span>",
                        ter: "Tecnologias da Inf. (2º) / Economia (4º) / Gestão Projetos (6º)<span class='professor'>Sidney (Sala 02) / Maranhão (Sala 03) / Karina (Sala 04)</span>",
                        qua: "Gestão de Pessoas (2º) / Proj. Integrador II (4º) / E-commerce (6º)<span class='professor'>Virginia (Sala 02) / Bruna & Edalton (Sala 03) / Maranhão (Sala 04)</span>",
                        qui: "Estatística (2º) / Logística (4º) / Optativa II - Inglês (6º)<span class='professor'>Vilson Morais (Sala 02) / Cláudio Pereira (Sala 03) / Alexsandra (Sala 04)</span>",
                        sex: "Proj. Integrador I (2º) / Gestão Marketing (4º) / Ética Prof. (6º)<span class='professor'>Analya, Karina, Fabia (Sala 02) / Luzimar (Sala 03) / Edvan (Sala 04)</span>"
                    },
                    {
                        hora: "20:00 - 21:00",
                        seg: "Contabilidade Financeira (2º Per.) / Empreendedorismo (4º Per.) / Libras (6º)<span class='professor'>Isabel Marques (Sala 02) / Anderson (Sala 03) / Cleo (Sala 04)</span>",
                        ter: "Tecnologias da Inf. (2º) / Economia (4º) / Gestão Projetos (6º)<span class='professor'>Sidney (Sala 02) / Maranhão (Sala 03) / Karina (Sala 04)</span>",
                        qua: "Gestão de Pessoas (2º) / Proj. Integrador II (4º) / E-commerce (6º)<span class='professor'>Virginia (Sala 02) / Bruna & Edalton (Sala 03) / Maranhão (Sala 04)</span>",
                        qui: "Estatística (2º) / Logística (4º) / Optativa II - Inglês (6º)<span class='professor'>Vilson Morais (Sala 02) / Cláudio Pereira (Sala 03) / Alexsandra (Sala 04)</span>",
                        sex: "Proj. Integrador I (2º) / Gestão Marketing (4º) / Ética Prof. (6º)<span class='professor'>Analya, Karina, Fabia (Sala 02) / Luzimar (Sala 03) / Edvan (Sala 04)</span>"
                    },
                    {
                        hora: "21:00 - 22:00",
                        seg: "Contabilidade Financeira (2º Per.) / Empreendedorismo (4º Per.) / Libras (6º)<span class='professor'>Isabel Marques (Sala 02) / Anderson (Sala 03) / Cleo (Sala 04)</span>",
                        ter: "Tecnologias da Inf. (2º) / Economia (4º) / Gestão Projetos (6º)<span class='professor'>Sidney (Sala 02) / Maranhão (Sala 03) / Karina (Sala 04)</span>",
                        qua: "Gestão de Pessoas (2º) / Proj. Integrador II (4º) / Tópicos Esp. (6º)<span class='professor'>Virginia (Sala 02) / Bruna & Edalton (Sala 03) / Arimateia (Sala 04)</span>",
                        qui: "Estatística (2º) / Logística (4º) / Optativa II - Inglês (6º)<span class='professor'>Vilson Morais (Sala 02) / Cláudio Pereira (Sala 03) / Alexsandra (Sala 04)</span>",
                        sex: "Proj. Integrador I (2º) / Gestão Marketing (4º) / Ética Prof. (6º)<span class='professor'>Analya, Karina, Fabia (Sala 02) / Luzimar (Sala 03) / Edvan (Sala 04)</span>"
                    }
                ]
            },
            proximo: { manha: [], tarde: [], noite: [] },
            "2026.1": { manha: [], tarde: [], noite: [] }
        },
        "2": {
            atual: {
                manha: [
                    {
                        hora: "07:10 - 08:00",
                        seg: "Geografia 2<span class='professor'>Sala 05</span>",
                        ter: "Contabilidade Geral<span class='professor'>Samuel (Sala 05)</span>",
                        qua: "Língua Portuguesa e Literatura 2<span class='professor'>Dulce Borges (Sala 05)</span>",
                        qui: "Marketing<span class='professor'>Claudio (Sala 05)</span>",
                        sex: "Artes 2<span class='professor'>Meiriluce Portela (Sala 05)</span>"
                    },
                    {
                        hora: "08:00 - 08:50",
                        seg: "Geografia 2<span class='professor'>Sala 05</span>",
                        ter: "Contabilidade Geral<span class='professor'>Samuel (Sala 05)</span>",
                        qua: "Língua Portuguesa e Literatura 2<span class='professor'>Dulce Borges (Sala 05)</span>",
                        qui: "Marketing<span class='professor'>Claudio (Sala 05)</span>",
                        sex: "Artes 2<span class='professor'>Meiriluce Portela (Sala 05)</span>"
                    },
                    {
                        hora: "08:50 - 09:40",
                        seg: "Química 2<span class='professor'>Wilton (Sala 05)</span>",
                        ter: "Língua Portuguesa e Literatura 2<span class='professor'>Dulce Borges (Sala 05)</span>",
                        qua: "Física 2<span class='professor'>Flávio (Sala 05)</span>",
                        qui: "Sociologia 2<span class='professor'>Dayana (Sala 05)</span>",
                        sex: "Biologia 2<span class='professor'>Weline (Sala 05)</span>"
                    },
                    {
                        hora: "10:00 - 10:50",
                        seg: "Química 2<span class='professor'>Wilton (Sala 05)</span>",
                        ter: "Física 2<span class='professor'>Flávio (Sala 05)</span>",
                        qua: "Matemática 2<span class='professor'>Glauco (Sala 05)</span>",
                        qui: "Sociologia 2<span class='professor'>Dayana (Sala 05)</span>",
                        sex: "Biologia 2<span class='professor'>Weline (Sala 05)</span>"
                    },
                    {
                        hora: "10:50 - 11:40",
                        seg: "Língua Inglesa 2<span class='professor'>Ivana Duailibe (Sala 05)</span>",
                        ter: "Matemática 2<span class='professor'>Glauco (Sala 05)</span>",
                        qua: "História 2<span class='professor'>Fábia Holanda (Sala 05)</span>",
                        qui: "Planejamento Estratégico<span class='professor'>Bruna (Sala 05)</span>",
                        sex: "Gestão de Pessoas<span class='professor'>Virginia (Sala 05)</span>"
                    },
                    {
                        hora: "11:40 - 12:30",
                        seg: "Língua Inglesa 2<span class='professor'>Ivana Duailibe (Sala 05)</span>",
                        ter: "Matemática 2<span class='professor'>Glauco (Sala 05)</span>",
                        qua: "História 2<span class='professor'>Fábia Holanda (Sala 05)</span>",
                        qui: "Planejamento Estratégico<span class='professor'>Bruna (Sala 05)</span>",
                        sex: "Gestão de Pessoas<span class='professor'>Virginia (Sala 05)</span>"
                    }
                ],
                // Contraturno Vespertino (TAI 2º Ano)
                tarde: [
                    {
                        hora: "14:00 - 14:50",
                        seg: "-",
                        ter: "-",
                        qua: "-",
                        qui: "Educação Física 2 [Contraturno]<span class='professor'>Bruna (Sala 09)</span>",
                        sex: "-"
                    },
                    {
                        hora: "14:50 - 15:40",
                        seg: "-",
                        ter: "-",
                        qua: "-",
                        qui: "Educação Física 2 [Contraturno]<span class='professor'>Bruna (Sala 09)</span>",
                        sex: "-"
                    }
                ],
                noite: []
            },
            proximo: { manha: [], tarde: [], noite: [] },
            "2026.1": { manha: [], tarde: [], noite: [] }
        },
        "3": {
            atual: {
                // Contraturno Matutino (TAI 3º Ano)
                manha: [
                    {
                        hora: "08:50 - 09:40",
                        seg: "-",
                        ter: "Educação Física 2 [Contraturno]<span class='professor'>Wellyza (Sala 09)</span>",
                        qua: "-",
                        qui: "-",
                        sex: "-"
                    },
                    {
                        hora: "10:00 - 10:50",
                        seg: "-",
                        ter: "Educação Física 2 [Contraturno]<span class='professor'>Wellyza (Sala 09)</span>",
                        qua: "-",
                        qui: "-",
                        sex: "-"
                    }
                ],
                tarde: [
                    {
                        hora: "13:10 - 14:00",
                        seg: "Geografia 3<span class='professor'>Flávya (Sala 02)</span>",
                        ter: "Finanças Corporativas<span class='professor'>Isabel Marques (Sala 02)</span>",
                        qua: "Língua Espanhola 1<span class='professor'>Suzany (Sala 02)</span>",
                        qui: "Língua Portuguesa e Literatura 3<span class='professor'>Alexsandra Lins (Sala 02)</span>",
                        sex: "Biologia 3<span class='professor'>Weline (Sala 02)</span>"
                    },
                    {
                        hora: "14:00 - 14:50",
                        seg: "Geografia 3<span class='professor'>Flávya (Sala 02)</span>",
                        ter: "Finanças Corporativas<span class='professor'>Isabel Marques (Sala 02)</span>",
                        qua: "Língua Espanhola 1<span class='professor'>Suzany (Sala 02)</span>",
                        qui: "Língua Portuguesa e Literatura 3<span class='professor'>Alexsandra Lins (Sala 02)</span>",
                        sex: "Biologia 3<span class='professor'>Weline (Sala 02)</span>"
                    },
                    {
                        hora: "14:50 - 15:40",
                        seg: "Sustentabilidade<span class='professor'>Edalton (Sala 02)</span>",
                        ter: "Química 3<span class='professor'>Wilton (Sala 02)</span>",
                        qua: "História 3<span class='professor'>Carlos Eduardo (Sala 02)</span>",
                        qui: "Língua Portuguesa e Literatura 3<span class='professor'>Alexsandra Lins (Sala 02)</span>",
                        sex: "Gestão de Pessoas<span class='professor'>Virginia (Sala 02)</span>"
                    },
                    {
                        hora: "16:00 - 16:50",
                        seg: "Sustentabilidade<span class='professor'>Edalton (Sala 02)</span>",
                        ter: "Química 3<span class='professor'>Wilton (Sala 02)</span>",
                        qua: "História 3<span class='professor'>Carlos Eduardo (Sala 02)</span>",
                        qui: "Matemática 3<span class='professor'>Vilson Morais (Sala 02)</span>",
                        sex: "Gestão de Pessoas<span class='professor'>Virginia (Sala 02)</span>"
                    },
                    {
                        hora: "16:50 - 17:40",
                        seg: "Física 3<span class='professor'>Chagas (Sala 02)</span>",
                        ter: "Gestão da Produção<span class='professor'>Karina (Sala 02)</span>",
                        qua: "Língua Inglesa 3<span class='professor'>Neuma Cunha (Sala 02)</span>",
                        qui: "Matemática 3<span class='professor'>Vilson Morais (Sala 02)</span>",
                        sex: "Gestão de Compras e Materiais<span class='professor'>Luzimar (Sala 02)</span>"
                    },
                    {
                        hora: "17:40 - 18:30",
                        seg: "Física 3<span class='professor'>Chagas (Sala 02)</span>",
                        ter: "Gestão da Produção<span class='professor'>Karina (Sala 02)</span>",
                        qua: "Língua Inglesa 3<span class='professor'>Neuma Cunha (Sala 02)</span>",
                        qui: "Matemática 3<span class='professor'>Vilson Morais (Sala 02)</span>",
                        sex: "Gestão de Compras e Materiais<span class='professor'>Luzimar (Sala 02)</span>"
                    }
                ],
                noite: []
            },
            proximo: { manha: [], tarde: [], noite: [] },
            "2026.1": { manha: [], tarde: [], noite: [] }
        }
    },

    jogos: {
        "1": {
            atual: { manha: [], tarde: [], noite: [] },
            proximo: { manha: [], tarde: [], noite: [] },
            "2026.1": { manha: [], tarde: [], noite: [] }
        },
        "2": {
            atual: {
                manha: [
                    {
                        hora: "07:10 - 08:00",
                        seg: "Física 2<span class='professor'>Flávio (Sala 01)</span>",
                        ter: "Matemática 2<span class='professor'>Glauco (Sala 01)</span>",
                        qua: "Desenv. Personagens, Narrativas e Sonorização<span class='professor'>Alexsandra Lins (Sala 01)</span>",
                        qui: "Língua Portuguesa 2<span class='professor'>Luana Alves (Sala 01)</span>",
                        sex: "Língua Inglesa 2<span class='professor'>Carvalho Jr (Sala 01)</span>"
                    },
                    {
                        hora: "08:00 - 08:50",
                        seg: "Física 2<span class='professor'>Flávio (Sala 01)</span>",
                        ter: "Matemática 2<span class='professor'>Glauco (Sala 01)</span>",
                        qua: "Desenv. Personagens, Narrativas e Sonorização<span class='professor'>Alexsandra Lins (Sala 01)</span>",
                        qui: "Língua Portuguesa 2<span class='professor'>Luana Alves (Sala 01)</span>",
                        sex: "Língua Inglesa 2<span class='professor'>Carvalho Jr (Sala 01)</span>"
                    },
                    {
                        hora: "08:50 - 09:40",
                        seg: "Biologia 2<span class='professor'>Weline (Sala 01)</span>",
                        ter: "Geografia 2<span class='professor'>A definir (Sala 01)</span>",
                        qua: "-",
                        qui: "Língua Portuguesa 2<span class='professor'>Luana Alves (Sala 01)</span>",
                        sex: "Geografia 2<span class='professor'>Sala 01</span>"
                    },
                    {
                        hora: "10:00 - 10:50",
                        seg: "Biologia 2<span class='professor'>Weline (Sala 01)</span>",
                        ter: "Geografia 2<span class='professor'>A definir (Sala 01)</span>",
                        qua: "Programação de Jogos II<span class='professor'>De Paula (Laboratório 1)</span>",
                        qui: "Projeto de Desenv. de Jogos I<span class='professor'>Artur (Laboratório 1)</span>",
                        sex: "Geografia 2<span class='professor'>Sala 01</span>"
                    },
                    {
                        hora: "10:50 - 11:40",
                        seg: "Química 2<span class='professor'>Aparecida (Sala 01)</span>",
                        ter: "Arte 2<span class='professor'>Mayara Anunciação (Sala 01)</span>",
                        qua: "Programação de Jogos II<span class='professor'>De Paula (Laboratório 1)</span>",
                        qui: "Projeto de Desenv. de Jogos I<span class='professor'>Artur (Laboratório 1)</span>",
                        sex: "Modelagem 3D<span class='professor'>Artur (Laboratório 1)</span>"
                    },
                    {
                        hora: "11:40 - 12:30",
                        seg: "Química 2<span class='professor'>Aparecida (Sala 01)</span>",
                        ter: "Arte 2<span class='professor'>Mayara Anunciação (Sala 01)</span>",
                        qua: "Programação de Jogos II<span class='professor'>De Paula (Laboratório 1)</span>",
                        qui: "Projeto de Desenv. de Jogos I<span class='professor'>Artur (Laboratório 1)</span>",
                        sex: "Modelagem 3D<span class='professor'>Artur (Laboratório 1)</span>"
                    }
                ],
                // Contraturno Vespertino (TJD 2º Ano)
                tarde: [
                    {
                        hora: "14:00 - 14:50",
                        seg: "História 2 [Contraturno]<span class='professor'>Fábia Holanda (Sala 09)</span>",
                        ter: "-", qua: "-", qui: "-", sex: "-"
                    },
                    {
                        hora: "14:50 - 15:40",
                        seg: "História 2 [Contraturno]<span class='professor'>Fábia Holanda (Sala 09)</span>",
                        ter: "-", qua: "-", qui: "-", sex: "-"
                    },
                    {
                        hora: "16:00 - 16:50",
                        seg: "Educação Física 2 [Contraturno]<span class='professor'>Natália (Sala 09)</span>",
                        ter: "-", qua: "-", qui: "-", sex: "-"
                    },
                    {
                        hora: "16:50 - 17:40",
                        seg: "Educação Física 2 [Contraturno]<span class='professor'>Natália (Sala 09)</span>",
                        ter: "-", qua: "-", qui: "-", sex: "-"
                    }
                ],
                noite: []
            },
            proximo: { manha: [], tarde: [], noite: [] },
            "2026.1": { manha: [], tarde: [], noite: [] }
        },
        "3": {
            atual: {
                manha: [
                    {
                        hora: "07:10 - 08:00",
                        seg: "Empreendedorismo<span class='professor'>Karina (Sala 02)</span>",
                        ter: "Análise e Projeto de Jogos<span class='professor'>De Paula (Laboratório 1)</span>",
                        qua: "-",
                        qui: "Projeto de Desenv. de Jogos II<span class='professor'>Artur (Laboratório 1)</span>",
                        sex: "Filosofia 1<span class='professor'>Gláucio (Sala 02)</span>"
                    },
                    {
                        hora: "08:00 - 08:50",
                        seg: "Empreendedorismo<span class='professor'>Karina (Sala 02)</span>",
                        ter: "Análise e Projeto de Jogos<span class='professor'>De Paula (Laboratório 1)</span>",
                        qua: "-",
                        qui: "Projeto de Desenv. de Jogos II<span class='professor'>Artur (Laboratório 1)</span>",
                        sex: "Filosofia 1<span class='professor'>Gláucio (Sala 02)</span>"
                    },
                    {
                        hora: "08:50 - 09:40",
                        seg: "Biologia 3<span class='professor'>Jane Lindoso (Sala 02)</span>",
                        ter: "Análise e Projeto de Jogos<span class='professor'>De Paula (Laboratório 1)</span>",
                        qua: "Espanhol<span class='professor'>Suzany (Sala 02)</span>",
                        qui: "Projeto de Desenv. de Jogos II<span class='professor'>Artur (Laboratório 1)</span>",
                        sex: "Tópicos Avançados em Jogos<span class='professor'>Artur (Laboratório 1)</span>"
                    },
                    {
                        hora: "10:00 - 10:50",
                        seg: "Biologia 3<span class='professor'>Jane Lindoso (Sala 02)</span>",
                        ter: "Língua Portuguesa 3<span class='professor'>Luana Alves (Sala 02)</span>",
                        qua: "Espanhol<span class='professor'>Suzany (Sala 02)</span>",
                        qui: "Matemática 3<span class='professor'>Ronald (Sala 02)</span>",
                        sex: "Tópicos Avançados em Jogos<span class='professor'>Artur (Laboratório 1)</span>"
                    },
                    {
                        hora: "10:50 - 11:40",
                        seg: "Física 3<span class='professor'>Chagas (Sala 02)</span>",
                        ter: "Língua Portuguesa 3<span class='professor'>Luana Alves (Sala 02)</span>",
                        qua: "História 3<span class='professor'>Carlos Eduardo (Sala 02)</span>",
                        qui: "Matemática 3<span class='professor'>Ronald (Sala 02)</span>",
                        sex: "Química 3<span class='professor'>Meirinalva (Sala 02)</span>"
                    },
                    {
                        hora: "11:40 - 12:30",
                        seg: "Física 3<span class='professor'>Chagas (Sala 02)</span>",
                        ter: "Língua Portuguesa 3<span class='professor'>Luana Alves (Sala 02)</span>",
                        qua: "História 3<span class='professor'>Carlos Eduardo (Sala 02)</span>",
                        qui: "Matemática 3<span class='professor'>Ronald (Sala 02)</span>",
                        sex: "Química 3<span class='professor'>Meirinalva (Sala 02)</span>"
                    }
                ],
                // Contraturno Vespertino (TJD 3º Ano)
                tarde: [
                    {
                        hora: "14:00 - 14:50",
                        seg: "-",
                        ter: "-",
                        qua: "Educação Física 2 [Contraturno]<span class='professor'>Natália (Sala 09)</span>",
                        qui: "-",
                        sex: "-"
                    },
                    {
                        hora: "14:50 - 15:40",
                        seg: "-",
                        ter: "-",
                        qua: "Educação Física 2 [Contraturno]<span class='professor'>Natália (Sala 09)</span>",
                        qui: "-",
                        sex: "-"
                    }
                ],
                noite: []
            },
            proximo: { manha: [], tarde: [], noite: [] },
            "2026.1": { manha: [], tarde: [], noite: [] }
        }
    },

    eletro: {
        "1": {
            atual: {
                manha: [
                    {
                        hora: "07:10 - 08:00",
                        seg: "Matemática 1<span class='professor'>Ronald (Sala 06)</span>",
                        ter: "Desenho Técnico Computadorizado<span class='professor'>A definir (Laboratório 2)</span>",
                        qua: "Geografia 1<span class='professor'>Reginaldo (Sala 06)</span>",
                        qui: "Física 1<span class='professor'>Flávio (Sala 06)</span>",
                        sex: "Química 1<span class='professor'>Debora Macedo (Sala 06)</span>"
                    },
                    {
                        hora: "08:00 - 08:50",
                        seg: "Matemática 1<span class='professor'>Ronald (Sala 06)</span>",
                        ter: "Desenho Técnico Computadorizado<span class='professor'>A definir (Laboratório 2)</span>",
                        qua: "Geografia 1<span class='professor'>Reginaldo (Sala 06)</span>",
                        qui: "Física 1<span class='professor'>Flávio (Sala 06)</span>",
                        sex: "Química 1<span class='professor'>Debora Macedo (Sala 06)</span>"
                    },
                    {
                        hora: "08:50 - 09:40",
                        seg: "Matemática 1<span class='professor'>Ronald (Sala 06)</span>",
                        ter: "Biologia 1<span class='professor'>Jane Lindoso (Sala 06)</span>",
                        qua: "Arte 1<span class='professor'>Mayara Anunciação (Sala 06)</span>",
                        qui: "Eletrônica Digital<span class='professor'>Letícia (Laboratório 2)</span>",
                        sex: "História 1<span class='professor'>Aretusa (Sala 06)</span>"
                    },
                    {
                        hora: "10:00 - 10:50",
                        seg: "Língua Portuguesa 1<span class='professor'>Dulce Borges (Sala 06)</span>",
                        ter: "Biologia 1<span class='professor'>Jane Lindoso (Sala 06)</span>",
                        qua: "Arte 1<span class='professor'>Mayara Anunciação (Sala 06)</span>",
                        qui: "Eletrônica Digital<span class='professor'>Letícia (Laboratório 2)</span>",
                        sex: "História 1<span class='professor'>Aretusa (Sala 06)</span>"
                    },
                    {
                        hora: "10:50 - 11:40",
                        seg: "Língua Portuguesa 1<span class='professor'>Dulce Borges (Sala 06)</span>",
                        ter: "Educação Física 1<span class='professor'>Wellyza (Sala 06)</span>",
                        qua: "Informática Básica<span class='professor'>Gerson (Laboratório 2)</span>",
                        qui: "Sociologia 1<span class='professor'>Dayana (Sala 06)</span>",
                        sex: "Espanhol<span class='professor'>Keylla Lima (Sala 06)</span>"
                    },
                    {
                        hora: "11:40 - 12:30",
                        seg: "Língua Portuguesa 1<span class='professor'>Dulce Borges (Sala 06)</span>",
                        ter: "Educação Física 1<span class='professor'>Wellyza (Sala 06)</span>",
                        qua: "Informática Básica<span class='professor'>Gerson (Laboratório 2)</span>",
                        qui: "Sociologia 1<span class='professor'>Dayana (Sala 06)</span>",
                        sex: "Espanhol<span class='professor'>Keylla Lima (Sala 06)</span>"
                    }
                ],
                // Contraturno Vespertino (TEA 1º Ano)
                tarde: [
                    {
                        hora: "14:00 - 14:50",
                        seg: "-",
                        ter: "-",
                        qua: "-",
                        qui: "-",
                        sex: "Prática de Laboratório [Contraturno]<span class='professor'>Marcos (Sala 09)</span>"
                    },
                    {
                        hora: "14:50 - 15:40",
                        seg: "-",
                        ter: "-",
                        qua: "-",
                        qui: "-",
                        sex: "Prática de Laboratório [Contraturno]<span class='professor'>Marcos (Sala 09)</span>"
                    }
                ],
                noite: []
            },
            proximo: { manha: [], tarde: [], noite: [] },
            "2026.1": { manha: [], tarde: [], noite: [] }
        },
        "2": {
            atual: {
                // Contraturno Matutino (TEA 2º Ano)
                manha: [
                    {
                        hora: "08:50 - 09:40",
                        seg: "-",
                        ter: "-",
                        qua: "-",
                        qui: "-",
                        sex: "Educação Física 2 [Contraturno]<span class='professor'>Wellyza (Sala 09)</span>"
                    },
                    {
                        hora: "10:00 - 10:50",
                        seg: "-",
                        ter: "-",
                        qua: "-",
                        qui: "-",
                        sex: "Educação Física 2 [Contraturno]<span class='professor'>Wellyza (Sala 09)</span>"
                    }
                ],
                tarde: [
                    {
                        hora: "13:10 - 14:00",
                        seg: "Eletrônica I<span class='professor'>Marcos (Sala 08)</span>",
                        ter: "Química II<span class='professor'>Debora Macedo (Sala 08)</span>",
                        qua: "Sociologia 2<span class='professor'>Alcione (Sala 08)</span>",
                        qui: "Matemática II<span class='professor'>Glauco (Sala 08)</span>",
                        sex: "Instalações Elétricas<span class='professor'>Torreão (Sala 08)</span>"
                    },
                    {
                        hora: "14:00 - 14:50",
                        seg: "Eletrônica I<span class='professor'>Marcos (Sala 08)</span>",
                        ter: "Química II<span class='professor'>Debora Macedo (Sala 08)</span>",
                        qua: "Sociologia 2<span class='professor'>Alcione (Sala 08)</span>",
                        qui: "Matemática II<span class='professor'>Glauco (Sala 08)</span>",
                        sex: "Instalações Elétricas<span class='professor'>Torreão (Sala 08)</span>"
                    },
                    {
                        hora: "14:50 - 15:40",
                        seg: "Língua Estrangeira / Inglês<span class='professor'>Neuma Cunha (Sala 08)</span>",
                        ter: "Biologia II<span class='professor'>Évila (Sala 08)</span>",
                        qua: "Desenho Técnico<span class='professor'>Professor Substituto (Laboratório 1)</span>",
                        qui: "Matemática II<span class='professor'>Glauco (Sala 08)</span>",
                        sex: "Instalações Elétricas<span class='professor'>Torreão (Sala 08)</span>"
                    },
                    {
                        hora: "16:00 - 16:50",
                        seg: "Língua Estrangeira / Inglês<span class='professor'>Neuma Cunha (Sala 08)</span>",
                        ter: "Biologia II<span class='professor'>Évila (Sala 08)</span>",
                        qua: "Desenho Técnico<span class='professor'>Professor Substituto (Laboratório 1)</span>",
                        qui: "Geografia II<span class='professor'>Flavya (Sala 08)</span>",
                        sex: "Análise de Circuitos<span class='professor'>Letícia (Sala 08)</span>"
                    },
                    {
                        hora: "16:50 - 17:40",
                        seg: "Física II<span class='professor'>Luzyanne (Sala 08)</span>",
                        ter: "Artes 2<span class='professor'>Meiriluce Portela (Sala 08)</span>",
                        qua: "Prática Profissional 1<span class='professor'>Torreão (Sala 08)</span>",
                        qui: "Geografia II<span class='professor'>Flavya (Sala 08)</span>",
                        sex: "Análise de Circuitos<span class='professor'>Letícia (Sala 08)</span>"
                    },
                    {
                        hora: "17:40 - 18:30",
                        seg: "Física II<span class='professor'>Luzyanne (Sala 08)</span>",
                        ter: "Artes 2<span class='professor'>Meiriluce Portela (Sala 08)</span>",
                        qua: "Prática Profissional 1<span class='professor'>Torreão (Sala 08)</span>",
                        qui: "-",
                        sex: "Análise de Circuitos<span class='professor'>Letícia (Sala 08)</span>"
                    }
                ],
                noite: []
            },
            proximo: { manha: [], tarde: [], noite: [] },
            "2026.1": { manha: [], tarde: [], noite: [] }
        },
        "3": {
            atual: {
                manha: [
                    {
                        hora: "07:10 - 08:00",
                        seg: "Microcontroladores<span class='professor'>Marcos (Laboratório 1)</span>",
                        ter: "Eletrônica de Potência<span class='professor'>Marcos (Sala 03)</span>",
                        qua: "Espanhol<span class='professor'>Suzany (Sala 03)</span>",
                        qui: "Empreendedorismo<span class='professor'>Samuel Barroso (Sala 03)</span>",
                        sex: "Língua Portuguesa 3<span class='professor'>Luana Alves (Sala 03)</span>"
                    },
                    {
                        hora: "08:00 - 08:50",
                        seg: "Microcontroladores<span class='professor'>Marcos (Laboratório 1)</span>",
                        ter: "Eletrônica de Potência<span class='professor'>Marcos (Sala 03)</span>",
                        qua: "Espanhol<span class='professor'>Suzany (Sala 03)</span>",
                        qui: "Empreendedorismo<span class='professor'>Samuel Barroso (Sala 03)</span>",
                        sex: "Língua Portuguesa 3<span class='professor'>Luana Alves (Sala 03)</span>"
                    },
                    {
                        hora: "08:50 - 09:40",
                        seg: "Segurança em Instalações Elétricas<span class='professor'>Arimatéia (Sala 03)</span>",
                        ter: "Física 3<span class='professor'>Jhose Costa (Sala 03)</span>",
                        qua: "História 3<span class='professor'>Carlos Eduardo (Sala 03)</span>",
                        qui: "Geografia 3<span class='professor'>Flávya (Sala 03)</span>",
                        sex: "Língua Portuguesa 3<span class='professor'>Luana Alves (Sala 03)</span>"
                    },
                    {
                        hora: "10:00 - 10:50",
                        seg: "Segurança em Instalações Elétricas<span class='professor'>Arimatéia (Sala 03)</span>",
                        ter: "Física 3<span class='professor'>Jhose Costa (Sala 03)</span>",
                        qua: "História 3<span class='professor'>Carlos Eduardo (Sala 03)</span>",
                        qui: "Geografia 3<span class='professor'>Flávya (Sala 03)</span>",
                        sex: "Matemática 3<span class='professor'>Ronald (Sala 03)</span>"
                    },
                    {
                        hora: "10:50 - 11:40",
                        seg: "Química 3<span class='professor'>Meirinalva (Sala 03)</span>",
                        ter: "Biologia 3<span class='professor'>Edalton (Sala 03)</span>",
                        qua: "Educação Física 2<span class='professor'>João Batista (Sala 03)</span>",
                        qui: "Controle e Automação<span class='professor'>Letícia (Laboratório 2)</span>",
                        sex: "Matemática 3<span class='professor'>Ronald (Sala 03)</span>"
                    },
                    {
                        hora: "11:40 - 12:30",
                        seg: "Química 3<span class='professor'>Meirinalva (Sala 03)</span>",
                        ter: "Biologia 3<span class='professor'>Edalton (Sala 03)</span>",
                        qua: "Educação Física 2<span class='professor'>João Batista (Sala 03)</span>",
                        qui: "Controle e Automação<span class='professor'>Letícia (Laboratório 2)</span>",
                        sex: "Matemática 3<span class='professor'>Ronald (Sala 03)</span>"
                    }
                ],
                // Contraturno Vespertino (TEA 3º Ano)
                tarde: [
                    {
                        hora: "14:00 - 14:50",
                        seg: "-",
                        ter: "-",
                        qua: "Prática Profissional II [Contraturno]<span class='professor'>Torreão (Sala 09)</span>",
                        qui: "-",
                        sex: "-"
                    },
                    {
                        hora: "14:50 - 15:40",
                        seg: "-",
                        ter: "-",
                        qua: "Prática Profissional II [Contraturno]<span class='professor'>Torreão (Sala 09)</span>",
                        qui: "-",
                        sex: "-"
                    }
                ],
                noite: []
            },
            proximo: { manha: [], tarde: [], noite: [] },
            "2026.1": { manha: [], tarde: [], noite: [] }
        }
    }
};

if (localStorage.getItem('versaoBancoHorarios') !== VERSAO_BANCO_OFICIAL) {
    localStorage.setItem('bancoHorarios', JSON.stringify(bancoHorariosPadrao));
    localStorage.setItem('professores', JSON.stringify(professoresIFMAPadrao));
    localStorage.setItem('versaoBancoHorarios', VERSAO_BANCO_OFICIAL);
}

// =========================================================================
// 3. CARREGAMENTO DOS DADOS DA GRADE
// =========================================================================
let bancoHorarios;
const dadosSalvos = localStorage.getItem('bancoHorarios');
if (dadosSalvos) {
    bancoHorarios = JSON.parse(dadosSalvos);
} else {
    bancoHorarios = bancoHorariosPadrao;
    localStorage.setItem('bancoHorarios', JSON.stringify(bancoHorarios));
}

// =========================================================================
// 4. RENDERIZAÇÃO DA TABELA DE HORÁRIOS (TURNO REGULAR + CONTRATURNO ABAIXO)
// =========================================================================
const turnoPadraoPorCursoAno = {
    informatica: { "1": "manha", "2": "tarde", "3": "tarde" },
    adm:         { "1": "tarde", "2": "manha", "3": "tarde" },
    jogos:       { "1": "manha", "2": "manha", "3": "manha" },
    eletro:      { "1": "manha", "2": "tarde", "3": "manha" }
};

function ajustarTurnosDisponiveis(curso) {
    const filtroTurno = document.getElementById('filtroTurno');
    if (!filtroTurno) return;

    const opcaoNoite = filtroTurno.querySelector('option[value="noite"]');
    if (opcaoNoite) {
        const temNoite = curso === 'adm';
        opcaoNoite.disabled = !temNoite;
        opcaoNoite.textContent = temNoite ? "Noite (Grad. Processos Gerenciais)" : "Noite (Indisponível para este curso)";

        if (!temNoite && filtroTurno.value === 'noite') {
            filtroTurno.value = 'manha';
        }
    }
}

function aplicarTurnoAutomatico() {
    const filtroCurso = document.getElementById('filtroCurso');
    const filtroAno = document.getElementById('filtroAno');
    const filtroTurno = document.getElementById('filtroTurno');

    if (!filtroCurso || !filtroAno || !filtroTurno) return;

    const curso = filtroCurso.value;
    const ano = filtroAno.value;

    ajustarTurnosDisponiveis(curso);

    const turnoSugerido = turnoPadraoPorCursoAno[curso]?.[ano];
    if (turnoSugerido) {
        filtroTurno.value = turnoSugerido;
    }
}

function obterLinhasPorAno(dadosBanco, curso, ano, semestre, turno) {
    const dadosAnoSemestre = dadosBanco[curso]?.[ano]?.[semestre];
    if (dadosAnoSemestre) {
        return Array.isArray(dadosAnoSemestre) ? dadosAnoSemestre : (dadosAnoSemestre[turno] || []);
    }

    if (ano === "1" && dadosBanco[curso]?.[semestre]) {
        const dadosLegado = dadosBanco[curso][semestre];
        return Array.isArray(dadosLegado) ? dadosLegado : (dadosLegado[turno] || []);
    }

    return [];
}

function carregarTabelaHorarios(curso, ano, semestre, turno) {
    ajustarTurnosDisponiveis(curso);
    const turnoEfetivo = document.getElementById('filtroTurno')?.value || turno;

    const corpoTabela = document.getElementById('corpoTabelaHorarios');
    const tituloGrade = document.getElementById('tituloGrade');

    const nomesCursos = {
        informatica: "Informática para Internet (TIA)",
        adm: "Administração (TAI) / Proc. Gerenciais (PRG)",
        jogos: "Prog. de Jogos Digitais (TJD)",
        eletro: "Eletroeletrônica (TEA)"
    };
    const nomesSemestres = {
        atual: "Semestre Atual (2026.2)",
        proximo: "Próximo Semestre",
        "2026.1": "Semestre Passado (2026.1)"
    };
    const nomesTurnos = { manha: "Matutino", tarde: "Vespertino", noite: "Noturno" };

    const turnoRegular = turnoPadraoPorCursoAno[curso]?.[ano];
    const ehTurnoRegular = turnoRegular && turnoEfetivo === turnoRegular;
    const ehContraturnoIsolado = turnoRegular && turnoEfetivo !== turnoRegular && turnoEfetivo !== "noite";

    if (tituloGrade) {
        const tag = ehContraturnoIsolado ? " [Contraturno]" : "";
        tituloGrade.textContent = `Horários e Disciplinas: ${nomesCursos[curso] || curso} — ${ano}º Ano — ${nomesSemestres[semestre] || semestre} (${nomesTurnos[turnoEfetivo] || turnoEfetivo}${tag})`;
    }

    if (!corpoTabela) return;

    corpoTabela.style.opacity = '0';
    corpoTabela.innerHTML = "";

    const dadosAtuais = JSON.parse(localStorage.getItem('bancoHorarios') || 'null') || bancoHorarios;
    const linhas = obterLinhasPorAno(dadosAtuais, curso, ano, semestre, turnoEfetivo);

    // 1. Renderiza os horários do turno selecionado
    if (Array.isArray(linhas) && linhas.length > 0) {
        linhas.forEach((linha, idx) => {
            const tr = document.createElement('tr');
            tr.style.animationDelay = `${idx * 0.04}s`;
            tr.innerHTML = `<td><strong>${linha.hora}</strong></td><td class="materia">${linha.seg}</td><td class="materia">${linha.ter}</td><td class="materia">${linha.qua}</td><td class="materia">${linha.qui}</td><td class="materia">${linha.sex}</td>`;
            corpoTabela.appendChild(tr);
        });
    } else {
        const avisoTipo = ehContraturnoIsolado ? "aulas de contraturno" : "turmas regulares";
        corpoTabela.innerHTML = `<tr><td colspan="6" style="color: #666; padding: 22px;">O ${ano}º Ano deste curso não possui ${avisoTipo} cadastradas neste turno/período em 2026.2.</td></tr>`;
    }

    // 2. Se estiver visualizando o turno regular, exibe o CONTRATURNO logo abaixo na mesma tabela
    if (ehTurnoRegular) {
        const turnoOposto = turnoEfetivo === "manha" ? "tarde" : "manha";
        const linhasContraturno = obterLinhasPorAno(dadosAtuais, curso, ano, semestre, turnoOposto);

        if (Array.isArray(linhasContraturno) && linhasContraturno.length > 0) {
            const trSeparador = document.createElement('tr');
            trSeparador.innerHTML = `
                <td colspan="6" style="background: #fff3e0; color: #e65100; font-weight: bold; text-align: center; padding: 10px; border-top: 2px solid #ffb74d; border-bottom: 1px solid #ffcc80; letter-spacing: 0.5px;">
                    ⏰ CONTRATURNO (${nomesTurnos[turnoOposto].toUpperCase()})
                </td>
            `;
            corpoTabela.appendChild(trSeparador);

            linhasContraturno.forEach((linha, idx) => {
                const tr = document.createElement('tr');
                tr.style.backgroundColor = "#fffaf2";
                tr.style.animationDelay = `${(linhas.length + idx) * 0.04}s`;
                tr.innerHTML = `<td><strong>${linha.hora}</strong></td><td class="materia">${linha.seg}</td><td class="materia">${linha.ter}</td><td class="materia">${linha.qua}</td><td class="materia">${linha.qui}</td><td class="materia">${linha.sex}</td>`;
                corpoTabela.appendChild(tr);
            });
        }
    }

    requestAnimationFrame(() => {
        corpoTabela.style.transition = 'opacity 0.25s ease';
        corpoTabela.style.opacity = '1';
    });
}

function atualizarVisualizacao() {
    const filtroCurso = document.getElementById('filtroCurso');
    const filtroAno = document.getElementById('filtroAno');
    const filtroSemestre = document.getElementById('filtroSemestre');
    const filtroTurno = document.getElementById('filtroTurno');

    if (filtroCurso && filtroSemestre && filtroTurno) {
        const anoSelecionado = filtroAno ? filtroAno.value : "1";
        carregarTabelaHorarios(filtroCurso.value, anoSelecionado, filtroSemestre.value, filtroTurno.value);
    }
}

// =========================================================================
// 5. AUTENTICAÇÃO EXCLUSIVA VIA NODE.JS + MYSQL (/api/login)
// =========================================================================
function concluirLogin(matricula, perfil, nome = '') {
    salvarSessao(matricula, perfil, nome);

    if (perfil === 'Professor') {
        window.location.href = 'professor.html';
    } else if (perfil === 'Servidor') {
        window.location.href = 'adm.html';
    } else {
        ativarDashboardTela(matricula, perfil);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const fCurso = document.getElementById('filtroCurso');
    const fAno = document.getElementById('filtroAno');
    const fSemestre = document.getElementById('filtroSemestre');
    const fTurno = document.getElementById('filtroTurno');

    if (fCurso) fCurso.addEventListener('change', () => {
        aplicarTurnoAutomatico();
        atualizarVisualizacao();
    });
    if (fAno) fAno.addEventListener('change', () => {
        aplicarTurnoAutomatico();
        atualizarVisualizacao();
    });
    if (fSemestre) fSemestre.addEventListener('change', atualizarVisualizacao);
    if (fTurno) fTurno.addEventListener('change', atualizarVisualizacao);

    const linkEsqueceu = document.getElementById('linkEsqueceuSenha');
    if (linkEsqueceu) {
        linkEsqueceu.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Autenticação via Banco de Dados MySQL (Node.js):\n\nConsulte a Coordenação de Ensino ou utilize uma matrícula cadastrada na tabela `usuarios` do MySQL.');
        });
    }

    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async function (event) {
            event.preventDefault();

            const matricula = document.getElementById('matricula').value.trim();
            const senha = document.getElementById('senha').value;
            const msgErro = document.getElementById('msgErro');

            if (!window.location.protocol.startsWith('http')) {
                msgErro.textContent = "Acesso bloqueado: inicie o servidor Node.js e acesse via http://localhost:3000.";
                msgErro.style.display = "block";
                return;
            }

            try {
                const resposta = await fetch('/api/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ nome: matricula, senha: senha })
                });

                const resultado = await resposta.json();

                if (resposta.ok && resultado.sucesso) {
                    msgErro.style.display = "none";
                    concluirLogin(resultado.matricula, resultado.perfil, resultado.nome);
                } else {
                    msgErro.textContent = resultado.erro || "Matrícula ou senha inválida no MySQL.";
                    msgErro.style.display = "block";
                }
            } catch (erro) {
                msgErro.textContent = "Servidor Node.js/MySQL offline. Rode `node server.js` na pasta server.";
                msgErro.style.display = "block";
            }
        });
    }
});

// =========================================================================
// 6. GERENCIAMENTO E PERSISTÊNCIA DA SESSÃO ATIVA
// =========================================================================
function verificarSessaoAtiva() {
    const sessao = obterSessao();

    if (sessao) {
        const veioDoMenu = document.referrer && (document.referrer.includes('professor.html') || document.referrer.includes('adm.html'));
        if (sessao.perfil === 'Professor' && !veioDoMenu) {
            window.location.href = 'professor.html';
            return;
        }
        ativarDashboardTela(sessao.matricula, sessao.perfil);
    }
}

function ativarDashboardTela(matricula, perfil) {
    document.body.classList.add('dashboard-ativo');

    if (document.getElementById('loginContainer')) document.getElementById('loginContainer').style.display = 'none';
    if (document.getElementById('dashboardContainer')) document.getElementById('dashboardContainer').style.display = 'block';
    if (document.getElementById('dashMatricula')) document.getElementById('dashMatricula').textContent = matricula;
    if (document.getElementById('dashPerfil')) document.getElementById('dashPerfil').textContent = perfil;

    if (perfil === "Servidor") {
        const gradeContainer = document.querySelector('.grade-container-branca');
        if (gradeContainer && !document.getElementById('avisoEdicao')) {
            const aviso = document.createElement('div');
            aviso.id = 'avisoEdicao';
            aviso.style.cssText = "background:#e8f5e9; color:#2e7d32; padding:10px; border-radius:6px; margin-bottom:15px; font-weight:bold; font-size:13px; border:1px solid #a5d6a7;";
            aviso.innerHTML = "📝 Modo de Visualização do Servidor Ativo: Autenticado via Node.js + MySQL.";
            gradeContainer.insertBefore(aviso, gradeContainer.firstChild);
        }
    }

    aplicarTurnoAutomatico();
    atualizarVisualizacao();
}

verificarSessaoAtiva();

if (typeof configurarBotaoSair === "function") {
    configurarBotaoSair();
}