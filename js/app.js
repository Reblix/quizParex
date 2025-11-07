// --- BANCO DE PERGUNTAS DE SST ---
// Baseado no PDF fornecido, com 30 perguntas.
const allQuestions = [
    {
        question: "O que significa a sigla CIPA?",
        options: [
            "Comissão Interna de Prevenção de Acidentes",
            "Conselho Interno de Prevenção de Acidentes",
            "Comitê de Inspeção e Prevenção de Ações",
            "Comissão de Instalações Prediais e Análises"
        ],
        correctAnswer: "Comissão Interna de Prevenção de Acidentes"
    },
    {
        question: "Qual o objetivo principal da CIPA?",
        options: [
            "Aplicar multas aos funcionários",
            "Organizar festas da empresa",
            "Prevenir acidentes e doenças do trabalho",
            "Contratar novos funcionários"
        ],
        correctAnswer: "Prevenir acidentes e doenças do trabalho"
    },
    {
        question: "O que significa a sigla EPI?",
        options: [
            "Equipamento de Proteção Individual",
            "Equipamento de Prevenção de Incêndios",
            "Equipe de Pronta Intervenção",
            "Equipamento Padrão de Indústria"
        ],
        correctAnswer: "Equipamento de Proteção Individual"
    },
    {
        question: "Quem deve fornecer o EPI ao trabalhador?",
        options: [
            "O próprio trabalhador (comprando)",
            "O sindicato da categoria",
            "O governo",
            "A empresa (empregador)"
        ],
        correctAnswer: "A empresa (empregador)"
    },
    {
        question: "O que é EPC?",
        options: [
            "Equipamento de Proteção Coletiva",
            "Equipe de Prevenção e Combate",
            "Equipamento Padrão de Consumo",
            "Extintor de Pós-Combustão"
        ],
        correctAnswer: "Equipamento de Proteção Coletiva"
    },
    {
        question: "Qual destes é um exemplo de EPC?",
        options: [
            "Capacete",
            "Luvas de proteção",
            "Guarda-corpo (em andaimes)",
            "Óculos de segurança"
        ],
        correctAnswer: "Guarda-corpo (em andaimes)"
    },
    {
        question: "O que é o PPRA (agora substituído pelo PGR)?",
        options: [
            "Programa de Prevenção de Riscos Ambientais",
            "Plano de Participação nos Resultados Anuais",
            "Programa de Proteção e Resposta a Acidentes",
            "Plano de Prevenção de Roubos e Assaltos"
        ],
        correctAnswer: "Programa de Prevenção de Riscos Ambientais"
    },
    {
        question: "O que é o PCMSO?",
        options: [
            "Programa de Controle Médico de Saúde Ocupacional",
            "Plano de Combate a Mosquitos e Outros",
            "Programa de Compra de Materiais e Suprimentos",
            "Plano de Controle de Metas e Satisfação"
        ],
        correctAnswer: "Programa de Controle Médico de Saúde Ocupacional"
    },
    {
        question: "Qual exame é obrigatório no PCMSO?",
        options: [
            "Exame de vista para motoristas",
            "Exame de gravidez",
            "Exame admissional, periódico e demissional",
            "Teste de QI"
        ],
        correctAnswer: "Exame admissional, periódico e demissional"
    },
    {
        question: "O que é um Ato Inseguro?",
        options: [
            "Uma condição perigosa no ambiente de trabalho",
            "Uma ação do trabalhador que o expõe a risco",
            "Um equipamento com defeito",
            "Falta de iluminação no local"
        ],
        correctAnswer: "Uma ação do trabalhador que o expõe a risco"
    },
    {
        question: "O que é uma Condição Insegura?",
        options: [
            "Uma falha no ambiente de trabalho que oferece risco",
            "Trabalhar com sono",
            "Não usar o EPI",
            "Fazer brincadeiras durante o serviço"
        ],
        correctAnswer: "Uma falha no ambiente de trabalho que oferece risco"
    },
    {
        question: "Qual a cor usada para sinalizar 'Perigo'?",
        options: [
            "Verde",
            "Azul",
            "Vermelho",
            "Amarelo"
        ],
        correctAnswer: "Vermelho"
    },
    {
        question: "Qual a cor usada para sinalizar 'Cuidado' ou 'Atenção'?",
        options: [
            "Verde",
            "Preto",
            "Amarelo",
            "Branco"
        ],
        correctAnswer: "Amarelo"
    },
    {
        question: "O que é Ergonomia?",
        options: [
            "O estudo da economia de materiais",
            "A adaptação do trabalho ao homem",
            "O uso de robôs na indústria",
            "A ciência que estuda a energia"
        ],
        correctAnswer: "A adaptação do trabalho ao homem"
    },
    {
        question: "O que é LER/DORT?",
        options: [
            "Lesão por Esforço Repetitivo / Distúrbio Osteomuscular Relacionado ao Trabalho",
            "Licença Especial Remunerada / Direito Ocupacional do Trabalhador",
            "Leitura e Entendimento de Riscos / Dever de Orientação no Trabalho",
            "Local de Exposição a Riscos / Doença Ocupacional de Risco Técnico"
        ],
        correctAnswer: "Lesão por Esforço Repetitivo / Distúrbio Osteomuscular Relacionado ao Trabalho"
    },
    {
        question: "Qual o objetivo do Mapa de Riscos?",
        options: [
            "Mostrar a rota de fuga em caso de incêndio",
            "Decorar o ambiente de trabalho",
            "Indicar os riscos presentes no local de trabalho",
            "Mostrar o organograma da empresa"
        ],
        correctAnswer: "Indicar os riscos presentes no local de trabalho"
    },
    {
        question: "No Mapa de Riscos, o que significa a cor Verde?",
        options: [
            "Riscos Químicos",
            "Riscos Físicos",
            "Riscos Biológicos",
            "Riscos Ergonômicos"
        ],
        correctAnswer: "Riscos Físicos"
    },
    {
        question: "No Mapa de Riscos, o que significa a cor Vermelha?",
        options: [
            "Riscos Químicos",
            "Riscos Físicos",
            "Riscos Biológicos",
            "Riscos de Acidente"
        ],
        correctAnswer: "Riscos Químicos"
    },
    {
        question: "No Mapa de Riscos, o que significa a cor Marrom?",
        options: [
            "Riscos Químicos",
            "Riscos Físicos",
            "Riscos Biológicos",
            "Riscos Ergonômicos"
        ],
        correctAnswer: "Riscos Biológicos"
    },
    {
        question: "O que é CAT?",
        options: [
            "Comunicação de Acidente de Trabalho",
            "Certificado de Aptidão Técnica",
            "Comissão de Análise de Tarefas",
            "Controle de Acesso de Terceiros"
        ],
        correctAnswer: "Comunicação de Acidente de Trabalho"
    },
    {
        question: "Quando a CAT deve ser emitida?",
        options: [
            "Apenas em caso de morte",
            "No final do mês, junto com a folha de pagamento",
            "Até o primeiro dia útil seguinte ao da ocorrência",
            "Somente se o funcionário pedir"
        ],
        correctAnswer: "Até o primeiro dia útil seguinte ao da ocorrência"
    },
    {
        question: "O que significa a sigla SESMT?",
        options: [
            "Serviços Especializados em Engenharia de Segurança e em Medicina do Trabalho",
            "Seção de Estudos e Medidas Técnicas",
            "Sistema de Engenharia e Segurança do Ministério do Trabalho",
            "Serviço de Saúde e Meio-ambiente de Trabalho"
        ],
        correctAnswer: "Serviços Especializados em Engenharia de Segurança e em Medicina do Trabalho"
    },
    {
        question: "Qual destes profissionais NÃO compõe o SESMT (tipicamente)?",
        options: [
            "Engenheiro de Segurança do Trabalho",
            "Técnico de Segurança do Trabalho",
            "Médico do Trabalho",
            "Advogado Trabalhista"
        ],
        correctAnswer: "Advogado Trabalhista"
    },
    {
        question: "O que é um extintor de incêndio Classe A?",
        options: [
            "Para líquidos inflamáveis (gasolina, óleo)",
            "Para equipamentos elétricos energizados",
            "Para materiais sólidos (madeira, papel, tecido)",
            "Para metais combustíveis (pó de alumínio)"
        ],
        correctAnswer: "Para materiais sólidos (madeira, papel, tecido)"
    },
    {
        question: "O que é um extintor de incêndio Classe B?",
        options: [
            "Para líquidos inflamáveis (gasolina, óleo)",
            "Para equipamentos elétricos energizados",
            "Para materiais sólidos (madeira, papel, tecido)",
            "Para metais combustíveis (pó de alumínio)"
        ],
        correctAnswer: "Para líquidos inflamáveis (gasolina, óleo)"
    },
    {
        question: "O que é um extintor de incêndio Classe C?",
        options: [
            "Para líquidos inflamáveis (gasolina, óleo)",
            "Para equipamentos elétricos energizados",
            "Para materiais sólidos (madeira, papel, tecido)",
            "Para metais combustíveis (pó de alumínio)"
        ],
        correctAnswer: "Para equipamentos elétricos energizados"
    },
    {
        question: "Qual a Norma Regulamentadora (NR) que trata de Ergonomia?",
        options: [
            "NR 5 ",
            "NR 6 ",
            "NR 17 ",
            "NR 10 "
        ],
        correctAnswer: "NR 17 (Ergonomia)"
    },
    {
        question: "Qual a NR que trata sobre EPI?",
        options: [
            "NR 1 ",
            "NR 6 ",
            "NR 9 ",
            "NR 15 "
        ],
        correctAnswer: "NR 6 (EPI)"
    },
    {
        question: "O que é um 'Acidente de Trajeto'?",
        options: [
            "Um acidente que ocorre dentro da empresa",
            "Um acidente que ocorre no percurso casa-trabalho ou trabalho-casa",
            "Uma doença adquirida no trabalho",
            "Um acidente durante uma viagem de férias"
        ],
        correctAnswer: "Um acidente que ocorre no percurso casa-trabalho ou trabalho-casa"
    },
    {
        question: "Qual o tempo de mandato dos membros eleitos da CIPA?",
        options: [
            "1 ano, permitida uma reeleição",
            "2 anos, sem reeleição",
            "1 ano, sem reeleição",
            "2 anos, permitida reeleição"
        ],
        correctAnswer: "1 ano, permitida uma reeleição"
    }
];

// --- VARIÁVEIS DE ESTADO DO JOGO ---
let playerInfo = {};
let gameSettings = {
    numQuestions: 10
};
let gameQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let results = []; // Para o gabarito
let timer;
let timeLeft = 20; // 20 segundos por pergunta
const QUESTION_TIME_LIMIT = 20;

// --- ELEMENTOS DO DOM ---
const screens = {
    mainMenu: document.getElementById('screen-main-menu'),
    playerInfo: document.getElementById('screen-player-info'),
    gameplay: document.getElementById('screen-gameplay'),
    feedback: document.getElementById('screen-feedback'),
    results: document.getElementById('screen-results')
};
const playerForm = document.getElementById('player-form');
const questionCounter = document.getElementById('question-counter');
const gameScore = document.getElementById('game-score');
const timerBar = document.getElementById('timer-bar');
const questionText = document.getElementById('question-text');
const answerOptionsContainer = document.getElementById('answer-options');
const feedbackContent = document.getElementById('feedback-content');
const feedbackText = document.getElementById('feedback-text');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalMessage = document.getElementById('modal-message');

// --- ELEMENTOS DE ÁUDIO ---
const audio = {
    click: document.getElementById('audio-click'),
    correct: document.getElementById('audio-correct'),
    wrong: document.getElementById('audio-wrong'),
    tick: document.getElementById('audio-tick'),
    music: document.getElementById('audio-music') // Habilitado para música de fundo
};

// --- ÍCONES (Formas Kahoot) ---
const icons = {
    red: `<svg class="btn-shape" viewBox="0 0 24 24"><path d="M12 2L2 22h20L12 2z"></path></svg>`,
    blue: `<svg class="btn-shape" viewBox="0 0 24 24"><path d="M12 2l10 10-10 10L2 12 12 2z"></path></svg>`,
    yellow: `<svg class="btn-shape" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle></svg>`,
    green: `<svg class="btn-shape" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="3"></rect></svg>`
};
const buttonConfigs = [
    { color: 'red', icon: icons.red },
    { color: 'blue', icon: icons.blue },
    { color: 'yellow', icon: icons.yellow },
    { color: 'green', icon: icons.green }
];

// --- LÓGICA DE ÁUDIO (HTML Audio) ---
function playSound(type) {
    const sound = audio[type];
    if (sound) {
        sound.currentTime = 0; // Reinicia o áudio
        sound.play().catch(e => console.warn("Erro ao tocar áudio: ", e)); // Toca o som
    }
}

// NOVA FUNÇÃO para parar sons específicos
function stopSound(type) {
    const sound = audio[type];
    if (sound) {
        sound.pause();
        sound.currentTime = 0; // Reinicia o áudio
    }
}

// --- CONTROLE DE TELAS ---
function showScreen(screenId) {
    Object.values(screens).forEach(screen => {
        screen.style.display = 'none';
    });
    if (screens[screenId]) {
        screens[screenId].style.display = 'block';
    }
}

// --- MODAL (ALERTAS) ---
function showModalMessage(title, message) {
    modalTitle.textContent = title;
    modalMessage.textContent = message;
    modal.classList.remove('hidden');
}

function closeModal() {
    modal.classList.add('hidden');
}

// --- LÓGICA DO JOGO ---

// Função para embaralhar o array (Fisher-Yates)
function shuffleArray(array) {
    let currentIndex = array.length, randomIndex;
    while (currentIndex !== 0) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
    return array;
}

// T1: Selecionar modo de jogo
function selectGameMode(num) {
    playSound('click');
    gameSettings.numQuestions = num;
    showScreen('playerInfo');
    
    // Tenta iniciar a música de fundo
    if (audio.music) {
        audio.music.play().catch(e => console.warn("Música de fundo bloqueada pelo navegador."));
    }
}

// T2: Enviar informações do jogador
playerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    playSound('click');
    
    const name = document.getElementById('player-name').value;
    const func = document.getElementById('player-function').value;
    const id = document.getElementById('player-id').value;
    const company = document.getElementById('player-company').value;

    if (!name || !func || !id || !company) {
        showModalMessage('Atenção', 'Por favor, preencha todos os campos para continuar.');
        return;
    }

    playerInfo = { name, func, id, company };
    setupGame();
});

// T3: Preparar o jogo
function setupGame() {
    gameQuestions = shuffleArray([...allQuestions]).slice(0, gameSettings.numQuestions);
    currentQuestionIndex = 0;
    score = 0;
    results = [];
    gameScore.textContent = `Pontos: 0`;
    showScreen('gameplay');
    displayQuestion();
}

// T3.1: Mostrar a pergunta
function displayQuestion() {
    if (currentQuestionIndex >= gameQuestions.length) {
        showResults();
        return;
    }

    // Limpa o timer anterior
    clearInterval(timer);
    stopSound('tick'); // Para o som de tick da pergunta anterior
    
    const q = gameQuestions[currentQuestionIndex];
    
    // Atualiza UI
    questionText.textContent = q.question;
    questionCounter.textContent = `${currentQuestionIndex + 1} / ${gameSettings.numQuestions}`;
    answerOptionsContainer.innerHTML = '';
    
    // Cria os botões de resposta
    const shuffledOptions = shuffleArray([...q.options]); // Embaralha as opções
    
    shuffledOptions.forEach((option, index) => {
        const config = buttonConfigs[index % 4]; // Garante 4 cores
        
        const button = document.createElement('button');
        button.className = `answer-btn w-full p-4 rounded-lg text-white text-xl md:text-2xl font-bold shadow-lg flex items-center justify-between btn-${config.color}`;
        button.innerHTML = `
            <span class="text-left flex-1">${option}</span>
            ${config.icon}
        `;
        button.onclick = () => selectAnswer(option);
        answerOptionsContainer.appendChild(button);
    });

    startTimer();
}

// T3.2: Iniciar o Timer
function startTimer() {
    timeLeft = QUESTION_TIME_LIMIT;
    timerBar.style.width = '100%';
    timerBar.classList.remove('bg-red-500');
    timerBar.classList.add('bg-purple-800');

    timer = setInterval(() => {
        timeLeft--;
        timerBar.style.width = (timeLeft / QUESTION_TIME_LIMIT) * 100 + '%';

        if (timeLeft <= 5) {
            playSound('tick');
            timerBar.classList.remove('bg-purple-800');
            timerBar.classList.add('bg-red-500');
        }

        if (timeLeft <= 0) {
            clearInterval(timer);
            selectAnswer(null); // Tempo esgotado
        }
    }, 1000);
}

// T3.3: Selecionar Resposta
function selectAnswer(selectedOption) {
    clearInterval(timer); // Para o timer
    stopSound('tick'); // Para o som de tick imediatamente
    
    const q = gameQuestions[currentQuestionIndex];
    const isCorrect = selectedOption === q.correctAnswer;
    
    let pointsAwarded = 0;
    if (isCorrect) {
        // Pontuação baseada no tempo restante (estilo Kahoot)
        pointsAwarded = 500 + (timeLeft * 25);
        score += pointsAwarded;
        gameScore.textContent = `Pontos: ${score}`;
        playSound('correct');
        feedbackText.textContent = 'CORRETO!';
        feedbackContent.className = 'text-center p-12 rounded-lg shadow-2xl bg-green-500';
    } else {
        playSound('wrong');
        feedbackText.textContent = 'INCORRETO!';
        feedbackContent.className = 'text-center p-12 rounded-lg shadow-2xl bg-red-500';
    }
    
    // Armazena para o gabarito
    results.push({
        question: q.question,
        selectedAnswer: selectedOption || "Tempo Esgotado",
        correctAnswer: q.correctAnswer,
        isCorrect: isCorrect,
        points: pointsAwarded
    });
    
    showScreen('feedback');
    
    // Vai para a próxima pergunta após 2 segundos
    setTimeout(() => {
        currentQuestionIndex++;
        showScreen('gameplay');
        displayQuestion();
    }, 2000);
}

// T5: Mostrar Resultados
function showResults() {
    showScreen('results');
    
    // Calcula o total de acertos
    const correctCount = results.filter(r => r.isCorrect).length;
    const correctPercentage = ((correctCount / gameSettings.numQuestions) * 100).toFixed(1);

    // Preenche informações do jogador
    document.getElementById('result-name').textContent = playerInfo.name;
    document.getElementById('result-function').textContent = playerInfo.func;
    document.getElementById('result-id').textContent = playerInfo.id;
    document.getElementById('result-company').textContent = playerInfo.company;

    // Preenche pontuação (alterado para focar em acertos, não em pontos de tempo)
    document.getElementById('result-score').textContent = `${correctCount} / ${gameSettings.numQuestions}`;
    document.getElementById('result-percentage').textContent = `(${correctPercentage}%)`;
    
    // Preenche o gabarito
    const answerKeyContainer = document.getElementById('answer-key');
    answerKeyContainer.innerHTML = '';
    results.forEach((res, index) => {
        const item = document.createElement('div');
        item.className = `p-3 rounded-lg ${res.isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`;
        item.innerHTML = `
            <p class="font-bold">${index + 1}. ${res.question}</p>
            <p><strong>Sua resposta:</strong> ${res.selectedAnswer}</p>
            ${!res.isCorrect ? `<p><strong>Correta:</strong> ${res.correctAnswer}</p>` : ''}
        `;
        answerKeyContainer.appendChild(item);
    });
    
    // Para a música de fundo
    if (audio.music) {
        audio.music.pause();
        audio.music.currentTime = 0;
    }
}

// Reiniciar Jogo
function restartGame() {
    playSound('click');
    // Para a música ao reiniciar
    if (audio.music) {
        audio.music.pause();
        audio.music.currentTime = 0;
    }
    showScreen('mainMenu');
}

// --- FUNÇÕES DE EXPORTAÇÃO ---
function getReportData() {
    const correctCount = results.filter(r => r.isCorrect).length;
    const correctPercentage = ((correctCount / gameSettings.numQuestions) * 100).toFixed(1);
    const today = new Date().toLocaleDateString('pt-BR');

    // Dados para o Excel
    const excelData = [
        ["Relatório - Quiz SST"],
        ["Data:", today],
        [],
        ["Jogador:", playerInfo.name],
        ["Função:", playerInfo.func],
        ["Mat/CPF:", playerInfo.id],
        ["Empresa:", playerInfo.company],
        [],
        ["Resultado Final:"],
        ["Acertos:", `${correctCount} / ${gameSettings.numQuestions}`],
        ["Aproveitamento:", `${correctPercentage}%`],
        [],
        ["Gabarito Detalhado:"],
        ["Nº", "Pergunta", "Resposta do Jogador", "Resposta Correta", "Resultado"]
    ];
    
    results.forEach((res, index) => {
        excelData.push([
            index + 1,
            res.question,
            res.selectedAnswer,
            res.correctAnswer,
            res.isCorrect ? "Correto" : "Incorreto"
        ]);
    });

    return { excelData, correctCount, correctPercentage, today };
}

// Exportar PDF
function exportPDF() {
    playSound('click');
    // Garante que as bibliotecas globais (jsPDF) estejam carregadas
    if (typeof jspdf === 'undefined') {
        console.error("jsPDF não está carregado.");
        showModalMessage("Erro", "Não foi possível gerar o PDF. A biblioteca jsPDF não foi carregada.");
        return;
    }
    const { jsPDF } = jspdf;
    
    const { excelData, correctCount, correctPercentage, today } = getReportData();
    const doc = new jsPDF();

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.text("Relatório - Quiz SST", 105, 20, { align: 'center' });
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(12);
    doc.text(`Data: ${today}`, 20, 30);
    
    doc.setFont('helvetica', 'bold');
    doc.text("Informações do Jogador:", 20, 40);
    doc.setFont('helvetica', 'normal');
    doc.text(`Nome: ${playerInfo.name}`, 20, 48);
    doc.text(`Função: ${playerInfo.func}`, 20, 56);
    doc.text(`Mat/CPF: ${playerInfo.id}`, 20, 64);
    doc.text(`Empresa: ${playerInfo.company}`, 20, 72);

    doc.setFont('helvetica', 'bold');
    doc.text("Resultado Final:", 20, 82);
    doc.setFont('helvetica', 'normal');
    doc.text(`Acertos: ${correctCount} / ${gameSettings.numQuestions}`, 20, 90);
    doc.text(`Aproveitamento: ${correctPercentage}%`, 20, 98);

    doc.setFont('helvetica', 'bold');
    doc.text("Gabarito:", 20, 110);
    
    let y = 118;
    results.forEach((res, index) => {
        if (y > 270) { // Nova página
            doc.addPage();
            y = 20;
        }
        
        // Divide a pergunta se for muito longa
        const questionLines = doc.splitTextToSize(`${index + 1}. ${res.question}`, 170);
        doc.setFont('helvetica', 'bold');
        doc.text(questionLines, 20, y);
        y += (questionLines.length * 7); // Ajusta o Y baseado no número de linhas

        doc.setFont('helvetica', 'normal');
        
        // Divide a resposta do usuário
        const selectedLines = doc.splitTextToSize(`Sua resposta: ${res.selectedAnswer}`, 165);
        doc.text(selectedLines, 25, y);
        y += (selectedLines.length * 7);

        if (!res.isCorrect) {
            doc.setTextColor(226, 27, 60); // Vermelho
            
            // Divide a resposta correta
            const correctLines = doc.splitTextToSize(`Resposta Correta: ${res.correctAnswer}`, 165);
            doc.text(correctLines, 25, y);
            y += (correctLines.length * 7);

            doc.setTextColor(0, 0, 0); // Preto
        }
        y += 5; // Espaçamento extra
    });

    doc.save(`relatorio_sst_${playerInfo.name.replace(/\s/g, '_')}.pdf`);
}

// Exportar Excel
function exportExcel() {
    playSound('click');
    // Garante que a biblioteca global (XLSX) esteja carregada
    if (typeof XLSX === 'undefined') {
        console.error("XLSX (SheetJS) não está carregado.");
        showModalMessage("Erro", "Não foi possível gerar o Excel. A biblioteca XLSX não foi carregada.");
        return;
    }

    const { excelData } = getReportData();
    
    const ws = XLSX.utils.aoa_to_sheet(excelData);
    
    // Define a largura das colunas
    ws['!cols'] = [
        { wch: 5 },  // Nº
        { wch: 60 }, // Pergunta
        { wch: 40 }, // Resposta do Jogador
        { wch: 40 }, // Resposta Correta
        { wch: 10 }  // Resultado
    ];

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Resultados Quiz SST");
    
    XLSX.writeFile(wb, `relatorio_sst_${playerInfo.name.replace(/\s/g, '_')}.xlsx`);
}


// --- INICIALIZAÇÃO ---
// Espera o DOM estar pronto para mostrar a primeira tela
document.addEventListener('DOMContentLoaded', () => {
    showScreen('mainMenu');
});