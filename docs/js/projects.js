// =============================================
// 🎨 ICONES (SVG — compatíveis com qualquer sistema operacional)
// =============================================
// Use ICONS.<nome> no campo `iconSvg` de cada projeto.
// Para adicionar um novo ícone, acrescente uma entrada aqui.
const ICONS = {
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.5 12.5a2 2 0 0 0 2 1.5h8a2 2 0 0 0 2-1.5L21 8H6"/></svg>',
    clipboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1"/><path d="m9 12 2 2 4-4"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a2 2 0 0 0 3.4 0"/></svg>',
    folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>'
};

// =============================================
// 🗂️ PROJETOS
// =============================================
// ⭐ ADICIONE / EDITE PROJETOS APENAS NESTE ARRAY.
// A interface é construída automaticamente a partir daqui.
//
// Campos obrigatórios:
//   id       → único, sem espaços. Usado na URL (#id).
//   name     → título do projeto.
//   description → 1 linha. Aparece na sidebar e no topo.
//   folder   → URL da pasta do projeto no Pages (com barra final).
//
// Campos opcionais (aba aparece só quando preenchido):
//   iconSvg    → ICONS.<nome>.
//   tech       → array de strings curtas.
//   preview    → true para exibir a aba "Prévia" (iframe do folder).
//   video      → URL YouTube/Vimeo completa OU caminho .mp4 relativo ao folder.
//   details    → string OU array de strings (parágrafos).
//   highlights → array de bullets.
//   repo       → URL do GitHub.
//   images     → array de caminhos relativos ao folder.
const projects = [
    {
        id: 'marketplace',
        name: 'Identificação Marketplace',
        description: 'Automação híbrida (Python + JavaScript) para identificação de produtos.',
        folder: 'https://albertobernjr.github.io/GCP-GAS/IIDENTIFICACAO_MARKETPLACE/',
        iconSvg: ICONS.cart,
        tech: ['Python', 'Selenium', 'Sheets API', 'Pandas', 'Excel'],
        preview: true,
        video: 'https://www.youtube.com/embed/7RBh3g-gvWY',
        details: 'Sistema híbrido (Python + JavaScript) que automatiza a identificação e classificação de produtos em marketplaces. Combina web scraping, APIs do Google Sheets e interface web para dashboards em tempo real.',
        highlights: [
            'Utilização do Selenium para coleta automática de dados das vendas',
            'Integração com Google Sheets',
            'Classificação por similaridade textual',
            'Adição do relatório de vendas na planilha Google',
            'JavaScript realiza toda a lógica de comparação e identificação dos compradores'
        ],
        repo: 'https://github.com/AlbertoBernJr/GCP-GAS/tree/main/IIDENTIFICACAO_MARKETPLACE',
        images: []
    },
    {
        id: 'appscript-faltas',
        name: 'Lançamento de Faltas',
        description: 'Aplicativo web para registro de faltas com integração ao Google Sheets.',
        folder: 'https://albertobernjr.github.io/GCP-GAS/WEB APP SCRIPT - LANCAMENTO FALTA DOS ALUNOS/',
        iconSvg: ICONS.clipboard,
        tech: ['JavaScript', 'Apps Script', 'Google Sheets', 'HTML/CSS'],
        preview: true,
        video: '',
        details: 'Aplicativo web desenvolvido com Google Apps Script para automatizar o lançamento de faltas de alunos, oferecendo interface amigável, filtros e gravação direta em planilha Google. Elimina a necessidade de preenchimento manual e reduz erros.',
        highlights: [
            'Verificação de permissões de acesso',
            'Interface de seleção de alunos',
            'Aplicação de filtros dinâmicos',
            'Marcação de faltas com um clique',
            'Atualização automática da planilha',
            'Contador de faltas por aluno'
        ],
        repo: 'https://github.com/AlbertoBernJr/GCP-GAS/tree/main/WEB APP SCRIPT - LANCAMENTO FALTA DOS ALUNOS',
        images: [
            'fotos/01_Verificacao_permissao_google.png',
            'fotos/02_escolha_acesso.png',
            'fotos/03_interface_inicial_app.png',
            'fotos/04_utilizando_filtros.png',
            'fotos/05_selecao_alunos_faltosos.png',
            'fotos/06_planilha_antes_da_gravacao_das_faltas.png',
            'fotos/07_planilha_depois_da_gravacao_faltas.png',
            'fotos/08_contador_faltas_por_aluno.png'
        ]
    },
    {
        id: 'cartoes-avaliacao',
        name: 'Cartões de Avaliação Nominal',
        description: 'Sistema automatizado para geração de cartões de avaliação nominal.',
        folder: 'https://albertobernjr.github.io/GCP-GAS/CRIACAO CARTOES AVALICAO NOMINAL/',
        iconSvg: ICONS.grid,
        tech: ['Excel', 'Pillow', 'Pandas', 'PDF', 'Numpy', 'Tkinter', 'Textwrap'],
        preview: true,
        video: 'https://www.youtube.com/embed/8IlT4zMjFiw',
        details: 'Ferramenta que automatiza a criação de cartões de avaliação nominal, integrando dados do Microsoft Excel e gerando documentos prontos para impressão ou envio digital. Reduz drasticamente o tempo de produção manual e elimina erros de digitação.',
        highlights: [
            'Leitura automática de dados do Excel',
            'Geração em massa de cartões personalizados',
            'Formatação profissional com layout definido',
            'Exportação para PDF',
            'Interface simples para configuração'
        ],
        repo: 'https://github.com/AlbertoBernJr/GCP-GAS/tree/main/CRIACAO CARTOES AVALICAO NOMINAL',
        images: []
    },
    {
        id: 'acompanhar-atualizacao',
        name: 'Acompanhar Atualização no Sheets',
        description: 'Sistema de notificação e controle de pendências para documentos educacionais.',
        folder: 'https://albertobernjr.github.io/GCP-GAS/ACOMPANHAR_ATUALIZACAO_DE_ARQUIVOS/',
        iconSvg: ICONS.bell,
        tech: ['Google Sheets', 'Apps Script', 'Gmail API', 'LockService', 'PropertiesService'],
        preview: true,
        video: '',
        details: [
            'Automação desenvolvida em Google Apps Script para monitorar edições em uma planilha compartilhada, usada pela coordenação pedagógica para registrar documentos de desempenho de alunos. O script detecta alterações na coluna de arquivos, gera notificações por e-mail e mantém um controle visual de pendências por meio de checkboxes e cores nas abas.',
            'Desafio técnico: evitar execuções duplicadas causadas pela recursividade do gatilho (o próprio script escreve na planilha). A solução combinou LockService para serializar execuções e uma flag em PropertiesService para impedir reentrada.',
            'Resultado: economia de aproximadamente 40 minutos por dia em verificações manuais, processando em média 7 atualizações por semana com notificações automáticas e rastreabilidade completa.'
        ],
        highlights: [
            'Detecção automática de edições na coluna E',
            'Registro de data/hora da última modificação',
            'Criação de checkbox para controle de conferência',
            'Mudança de cor da aba para indicar pendências',
            'Envio de e-mail com detalhes da edição (usuário, link, valor)',
            'Proteção contra concorrência e recursividade (LockService + PropertiesService)',
            'Gatilho instalável com credenciais de administrador'
        ],
        repo: 'https://github.com/AlbertoBernJr/GCP-GAS/tree/main/ACOMPANHAR_ATUALIZACAO_DE_ARQUIVOS',
        images: [
            'Fotos/01.png',
            'Fotos/02.1.png',
            'Fotos/02.2.png',
            'Fotos/03.png'
        ],
        {
            id: 'projeto-teste',
            name: 'Projeto Teste',
            description: 'Projeto de validação da integração portfólio ↔ GitHub Pages.',
            folder: 'https://albertobernjr.github.io/GCP-GAS/projeto-teste/',
            iconSvg: ICONS.grid,
            tech: ['HTML', 'CSS', 'JavaScript', 'Teste'],
            preview: true,
            video: 'https://www.youtube.com/embed/jNQXAC9IVRw',
            details: 'Este é um projeto de teste criado para validar a integração do portfólio com o GitHub Pages. Ele não tem funcionalidade real — serve apenas para confirmar que a estrutura de pastas, o carregamento de imagens, o player de vídeo e o carregamento no iframe da aba Prévia funcionam corretamente.',
            highlights: [
                'Verificar se o projeto abre na URL pública do GitHub Pages',
                'Confirmar que o carrossel de imagens carrega',
                'Validar o player do YouTube',
                'Testar a aba Prévia (iframe) no portfólio',
                'Confirmar que aparece na sidebar do portfólio'
            ],
            repo: 'https://github.com/AlbertoBernJr/GCP-GAS/tree/main/projeto-teste',
            images: [
                'fotos/01.svg',
                'fotos/02.svg',
                'fotos/03.svg',
                'fotos/04.svg'
            ]
        }
    }
];
