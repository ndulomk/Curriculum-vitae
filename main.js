// Traduções para português e inglês
const translations = {
    pt: {
        'language-toggle': 'English',
        'profile-title': 'Perfil',
        'profile-text': 'Desenvolvedor Fullstack especializado em desenvolvimento de APIs RESTful e arquiteturas distribuídas. Experiência sólida com TypeScript, Golang, Node.js e containerização com Docker. Competente em DevOps, incluindo deploy e orquestração de aplicações. Histórico comprovado na construção de sistemas escaláveis e aplicações SaaS completas, com conhecimentos abrangentes em bancos de dados relacionais e não-relacionais.',
        'experience-title': 'Experiência Profissional',
        'job1-title': 'Fullstack Developer & DevOps',
        'job1-date': '06/2024 – presente',
        'job1-desc1': 'Desenvolveu APIs RESTful robustas em Golang e TypeScript, implementando arquiteturas de microserviços escaláveis.',
        'job1-desc2': 'Implementou containerização com Docker e orquestrou deploys de aplicações em ambientes de produção.',
        'job1-desc3': 'Criou aplicação SaaS offline-first usando IndexedDB, otimizando performance com estruturas de dados relacionais simuladas.',
        'job1-desc4': 'Gerenciou infraestrutura e pipelines CI/CD, garantindo deploy contínuo e monitoramento de aplicações.',
        'job2-title': 'Full Stack Developer & UI/UX Designer',
        'job2-date': '04/2022 – 02/2024',
        'job2-desc1': 'Arquitetou e desenvolveu sistema completo de gestão farmacêutica, desde modelagem PostgreSQL até interfaces React responsivas.',
        'job2-desc2': 'Implementou APIs REST com Node.js/Express, seguindo princípios SOLID e padrões de Clean Architecture.',
        'job2-desc3': 'Colaborou em design UI/UX e processos de recursos humanos, demonstrando versatilidade multidisciplinar.',
        'job3-title': 'Estagiário de TI',
        'job3-date': '02/2024 – 06/2024',
        'job3-desc1': 'Adquiriu experiência em infraestrutura de TI, incluindo montagem de hardware, configuração de redes e suporte técnico.',
        'education-title': 'Educação',
        'education-degree': 'Curso Técnico em Ciência da Computação ',
        'education-date': '09/2021 – 06/2025',
        'skills-title': 'Competências Técnicas',
        'backend-title': 'Backend & APIs',
        'backend-skills': 'Golang, TypeScript, Node.js, Express.js, REST APIs, Microserviços, Clean Architecture',
        'devops-title': 'DevOps & Infraestrutura',
        'devops-skills': 'Docker, Containerização, CI/CD, Deploy Automation, Monitoramento de Aplicações',
        'databases-title': 'Bancos de Dados',
        'databases-skills': 'PostgreSQL, MySQL, MongoDB, SQLite, IndexedDB, Modelagem Relacional',
        'frontend-title': 'Frontend (Secundário)',
        'frontend-skills': 'React.js, Vite, Tailwind CSS, Bootstrap, UI/UX Design',
        'tools-title': 'Ferramentas & Metodologias',
        'tools-skills': 'Git/GitHub, SOLID Principles, Agile, Unit Testing, Distributed Systems',
        'platforms-title': 'Plataformas',
        'platforms-skills': 'Linux, Render, SaaS Architecture, Cloud Services',
        'languages-title': 'Idiomas',
        'portuguese': 'Português',
        'english': 'Inglês',
        'fluent': 'Nativo',
        'intermediate': 'Intermediário (B2)'
    },
    en: {
        'language-toggle': 'Português',
        'profile-title': 'Profile',
        'profile-text': 'Fullstack Developer specialized in RESTful API development and distributed architectures. Strong experience with TypeScript, Golang, Node.js, and Docker containerization. Proficient in DevOps practices, including application deployment and orchestration. Proven track record in building scalable systems and complete SaaS applications, with comprehensive knowledge of relational and non-relational databases.',
        'experience-title': 'Professional Experience',
        'job1-title': 'Backend Developer & DevOps',
        'job1-date': '06/2024 – present',
        'job1-desc1': 'Developed robust RESTful APIs in Golang and TypeScript, implementing scalable microservices architectures.',
        'job1-desc2': 'Implemented Docker containerization and orchestrated application deployments in production environments.',
        'job1-desc3': 'Created offline-first SaaS application using IndexedDB, optimizing performance with simulated relational data structures.',
        'job1-desc4': 'Managed infrastructure and CI/CD pipelines, ensuring continuous deployment and application monitoring.',
        'job2-title': 'Full Stack Developer & UI/UX Designer',
        'job2-date': '04/2022 – 02/2024',
        'job2-desc1': 'Architected and developed complete pharmacy management system, from PostgreSQL modeling to responsive React interfaces.',
        'job2-desc2': 'Implemented REST APIs with Node.js/Express, following SOLID principles and Clean Architecture patterns.',
        'job2-desc3': 'Collaborated on UI/UX design and human resources processes, demonstrating multidisciplinary versatility.',
        'job3-title': 'IT Intern',
        'job3-date': '02/2024 – 06/2024',
        'job3-desc1': 'Gained experience in IT infrastructure, including hardware assembly, network configuration, and technical support.',
        'education-title': 'Education',
        'education-degree': 'Technical Degree in Computer Science ',
        'education-date': '09/2021 – 06/2025',
        'skills-title': 'Technical Skills',
        'backend-title': 'Backend & APIs',
        'backend-skills': 'Golang, TypeScript, Node.js, Express.js, REST APIs, Microservices, Clean Architecture',
        'devops-title': 'DevOps & Infrastructure',
        'devops-skills': 'Docker, Containerization, CI/CD, Deploy Automation, Application Monitoring',
        'databases-title': 'Databases',
        'databases-skills': 'PostgreSQL, MySQL, MongoDB, SQLite, IndexedDB, Relational Modeling',
        'frontend-title': 'Frontend (Secondary)',
        'frontend-skills': 'React.js, Vite, Tailwind CSS, Bootstrap, UI/UX Design',
        'tools-title': 'Tools & Methodologies',
        'tools-skills': 'Git/GitHub, SOLID Principles, Agile, Unit Testing, Distributed Systems',
        'platforms-title': 'Platforms',
        'platforms-skills': 'Linux, Render, SaaS Architecture, Cloud Services',
        'languages-title': 'Languages',
        'portuguese': 'Portuguese',
        'english': 'English',
        'fluent': 'Native',
        'intermediate': 'Intermediate (B2)'
    }
};

// Idioma atual (padrão: português)
let currentLanguage = 'pt';

// Função para alternar idiomas
function toggleLanguage() {
    currentLanguage = currentLanguage === 'pt' ? 'en' : 'pt';
    updateTexts();
    
    // Atualizar atributo lang do HTML
    document.documentElement.lang = currentLanguage === 'pt' ? 'pt-BR' : 'en-US';
    
    // Adicionar efeito visual de transição
    document.body.style.opacity = '0.9';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
}

// Função para atualizar todos os textos
function updateTexts() {
    const elements = document.querySelectorAll('[data-key]');
    
    elements.forEach(element => {
        const key = element.getAttribute('data-key');
        if (translations[currentLanguage][key]) {
            element.textContent = translations[currentLanguage][key];
        }
    });
}

// Função para detectar idioma do navegador (ativada por padrão para mercado internacional)
function detectBrowserLanguage() {
    const browserLang = navigator.language || navigator.userLanguage;
    if (browserLang.startsWith('en')) {
        currentLanguage = 'en';
        updateTexts();
        document.documentElement.lang = 'en-US';
    }
}

// Função para auto-detectar região e definir idioma padrão
function setDefaultLanguageByRegion() {
    // Para aplicações internacionais, começar em inglês pode ser mais apropriado
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    
    // Se não for Angola, começar em inglês
    if (!timezone.includes('Luanda') && !timezone.includes('Africa')) {
        currentLanguage = 'en';
        updateTexts();
        document.documentElement.lang = 'en-US';
    }
}

// Função para imprimir (remove botão de idioma)
function printResume() {
    // Garantir que está em inglês para aplicações internacionais
    if (currentLanguage === 'pt') {
        const userConfirm = confirm('Deseja imprimir em inglês para aplicações internacionais?');
        if (userConfirm) {
            toggleLanguage();
            setTimeout(() => window.print(), 100);
            return;
        }
    }
    window.print();
}

// Função para salvar como PDF otimizado
function savePDF() {
    // Otimizar para impressão
    document.body.classList.add('print-optimized');
    setTimeout(() => {
        window.print();
        document.body.classList.remove('print-optimized');
    }, 100);
}

// Inicializar quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
    // Detectar idioma do navegador para audiência internacional
    detectBrowserLanguage();
    
    // Ou usar detecção por região (descomentear se preferir)
    // setDefaultLanguageByRegion();
    
    // Adicionar eventos de teclado
    document.addEventListener('keydown', function(e) {
        // Ctrl+L para alternar idioma
        if (e.ctrlKey && e.key === 'l') {
            e.preventDefault();
            toggleLanguage();
        }
        
        // Ctrl+P para imprimir
        if (e.ctrlKey && e.key === 'p') {
            e.preventDefault();
            printResume();
        }
        
        // Ctrl+S para salvar/imprimir
        if (e.ctrlKey && e.key === 's') {
            e.preventDefault();
            savePDF();
        }
    });
    
    // Adicionar transição suave aos elementos
    const style = document.createElement('style');
    style.textContent = `
        [data-key] {
            transition: opacity 0.15s ease;
        }
        
        .print-optimized {
            font-size: 11pt !important;
            line-height: 1.4 !important;
        }
        
        .print-optimized .section {
            margin-bottom: 18px !important;
        }
    `;
    document.head.appendChild(style);
    
    // Log para debug
    console.log('Currículo carregado. Atalhos: Ctrl+L (idioma), Ctrl+P (imprimir), Ctrl+S (salvar)');
});