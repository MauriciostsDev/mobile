import React, { useState } from 'react';

const projects = [
  { 
    title: 'Clean Dart', 
    description: 'Implementação rigorosa de Clean Architecture garantindo código desacoplado e escalável.', 
    category: 'Architecture', 
    learned: 'Mapeamento denso de Injeção de Dependência, segregando em 4 pilares cruciais (Domain, Data, External, UI) visando isolar frameworks mantendo as purezas modulares.',
    github: `https://github.com/MauricioSts/CleanDart` 
  },
  { 
    title: 'Jokenpo', 
    description: 'O clássico jogo Pedra, Papel e Tesoura com inteligência e interface interativa.', 
    category: 'Game', 
    learned: 'Lógica de estados do jogo em Flutter e manipulação de interface baseada em escolhas do usuário contra decisões randômicas da máquina.',
    github: `https://github.com/MauricioSts/APP_jokenpo` 
  },
  { 
    title: 'YouTube Clone', 
    description: 'Consumo da API V3 do YouTube para buscar vídeos e reproduzir mídia em alta qualidade.', 
    category: 'Media', 
    learned: 'Integração agressiva com REST APIs (YouTube V3), requisições HTTP e gerenciamento de estados assíncronos para listagem complexa de vídeos.',
    github: `https://github.com/MauricioSts/APP_youtube` 
  },
  { 
    title: 'Álcool ou Gasolina', 
    description: 'Calculadora inteligente e rápida para descobrir qual combustível vale mais a pena na bomba.', 
    category: 'Utility', 
    learned: 'Criação de algoritmos matemáticos no Dart aliados a formulários reativos para inputs e validações numéricas em tempo real no app.',
    github: `https://github.com/MauricioSts/APP_alcool-ou-gasolina` 
  },
  { 
    title: 'Lista de Tarefas', 
    description: 'To-Do list elegante com animações de marcações, status e organização fluida.', 
    category: 'Productivity', 
    learned: 'Persistência síncrona local de arrays usando SharedPreferences nativo, implementando exclusão avançada nativa (swipe-to-delete).',
    github: `https://github.com/MauricioSts/APP-lista_de_tarefas` 
  },
  { 
    title: 'Preço Bitcoin', 
    description: 'Acompanhamento em tempo real da cotação do BTC consumindo a API da Blockchain.', 
    category: 'Finance', 
    learned: 'Consumo de API financeira para conversões complexas, manipulando json maps e usando o pacote intl para formatar moedas em R$.',
    github: `https://github.com/MauricioSts/APP-preco_bitcoin` 
  },
  { 
    title: 'ATM Consultoria', 
    description: 'Aplicativo institucional corporativo para serviços de consultoria com UX clean.', 
    category: 'Corporate', 
    learned: 'Padrões de roteamento, passagem de parâmetros limpos entre rotas push/pop e construção de layouts usando Scaffold e AppBars elaborados.',
    github: `https://github.com/MauricioSts/APP_ATM-consultoria` 
  },
  { 
    title: 'Clima', 
    description: 'Aplicativo de tempo com consumo de API externa meteorológica e design minimalista.', 
    category: 'Utility', 
    learned: 'Parsing dinâmico profundo de Modelos JSON com blocos try-catch em requisições web instáveis, atrelando reatividade da UI às respostas.',
    github: `https://github.com/MauricioSts/APP_clima` 
  },
  { 
    title: 'Aprendendo Inglês', 
    description: 'App focado em ensinar inglês através de áudio nativo, palavras e visualização infantil.', 
    category: 'Education', 
    learned: 'Mapeamento massivo do pacote audioplayers para dar play com cache prévio em múltiplas tabs (TabBar/TabView) geridas dinamicamente.',
    github: `https://github.com/MauricioSts/APP_aprendendo_ingles` 
  },
  { 
    title: 'Notas Diárias', 
    description: 'Bloco de notas produtivo integrado com SQLite para persistência total de dados local.', 
    category: 'Productivity', 
    learned: 'Configuração total e implantação do pacote sqflite no sistema. Geração de querys, migrações e modelagem rígida de CRUD em Dart.',
    github: `https://github.com/MauricioSts/APP_notas_diarias` 
  },
  { 
    title: 'Notícias', 
    description: 'Um agregador enxuto de notícias das principais fontes com categorização.', 
    category: 'Informational', 
    learned: 'Gerenciamento estrutural de exibição modular usando listviews assíncronas aguardando os FutureBuilders encrustados em arquiteturas HTTP.',
    github: `https://github.com/MauricioSts/APP_noticias` 
  },
  { 
    title: 'Frase do Dia', 
    description: 'Gerador motivacional de inspiração aleatória a cada novo acesso ao app.', 
    category: 'Lifestyle', 
    learned: 'Trabalho focado com utilitários como `Math.random`, reatividade instântanea na tela sobre strings customizáveis pré-alocadas no Dart.',
    github: `https://github.com/MauricioSts/APP_frase-do-dia` 
  },
  { 
    title: 'Cara ou Coroa', 
    description: 'Um jogo simples para tirar a sorte grande usando física e animação sutil.', 
    category: 'Game', 
    learned: 'Gestão visual da sobreposição temporal dos navigators ao passar dados vitais construídos num Math Random para a tela sucessora estática.',
    github: `https://github.com/MauricioSts/APP_cara-coroa` 
  },
  { 
    title: 'Cara ou C: Remastered', 
    description: 'A versão estendida do clássico Cara ou Coroa com gráficos polidos e novos sons.', 
    category: 'Game', 
    learned: 'Polimentos avançados dos frames originais trazendo o design ao Material 3, com novos botões animados interativos e áudios temáticos.',
    github: `https://github.com/MauricioSts/APP_cara-ou-coroa-remasterizado` 
  },
  { 
    title: 'Utilizando Sons', 
    description: 'Soundboard interativo e reprodutor de sons curtos/efeitos usando bibliotecas de áudio.', 
    category: 'Media', 
    learned: 'Interrupção segura de threads do áudio no Dart, volume nativo (channel) da plataforma e reusabilidade de instâncias na memória.',
    github: `https://github.com/MauricioSts/APP_utilizando_Sons` 
  },
  { 
    title: 'Banco de Dados', 
    description: 'Demonstração focada na robustez da persistência de informações via bancos de dados integrados.', 
    category: 'Technical', 
    learned: 'Criação estruturada de classes DAO garantindo abstração dos repositórios que comunicam a UI de forma purista com SQLite em Dart.',
    github: `https://github.com/MauricioSts/APP_banco-de-dados` 
  },
  { 
    title: 'Consumo de Serviços', 
    description: 'Prática de requisições web via Dio/HTTP, garantindo comunicação server-client.', 
    category: 'Technical', 
    learned: 'Modelagem de classes com o padrão genérico Factory (fromJson/toJson) garantindo imunidade a null safeties corrompidas externamente.',
    github: `https://github.com/MauricioSts/APP-consumo_de_servicos` 
  },
  { 
    title: 'Requisições', 
    description: 'Implementação de consumo profundo de REST APIs com métodos POST, GET, PUT, DELETE.', 
    category: 'Technical', 
    learned: 'Domínio da arquitetura HTTP integral em Flutter, empacotando os envios de Headers nativos customizados e conversões estritas (jsonEncode).',
    github: `https://github.com/MauricioSts/APP_requisicoes` 
  },
  { 
    title: 'Executando Vídeos', 
    description: 'Implementação customizada do Video Player nativo com controles flutuantes no Flutter.', 
    category: 'Media', 
    learned: 'Acompanhamento nativo no gerenciamento da ponte de hardware pesada com os recursos assíncronos dinâmicos gerados no video_player.',
    github: `https://github.com/MauricioSts/APP_executando_videos` 
  },
  { 
    title: 'Dissmissible', 
    description: 'Interface baseada em gestos de swipe fluidos, apagando cards e organizando dados.', 
    category: 'Technical', 
    learned: 'Desenhando feedbacks visuais secundários e manipulando Backgrounds atrelados a direções (startToExp, endToStart) interceptados nativamente.',
    github: `https://github.com/MauricioSts/APP_dissmissible` 
  },
  { 
    title: 'Tab Abas', 
    description: 'Padrão mestre de arquitetura para organização inteligente de informações na tela.', 
    category: 'Technical', 
    learned: 'Isolamento de Widgets Complexos em árvores distintas para prevenir rebuilds massivos de interface com passagens modulares ativas.',
    github: `https://github.com/MauricioSts/APP_tabs_abas` 
  },
  { 
    title: 'Entrada de Dados', 
    description: 'Formulários reativos garantindo forte validação para login, senha, cadastro e feedbacks.', 
    category: 'Utility', 
    learned: 'Criação meticulosa das GlobalKeys do Scaffold/FormState para injetar validações Regex seguras e acionar o submit de forma validada.',
    github: `https://github.com/MauricioSts/APP_entrada-de-dados` 
  },
  { 
    title: 'Navegação: Páginas', 
    description: 'Rotas nomeadas e dinâmicas provando conhecimento em ciclo de vida e Navigator 2.0.', 
    category: 'Technical', 
    learned: 'Evolução e desacoplamento visual dos redirecionamentos aplicando Navigator nativo em um setup global com passagens estritas limpas.',
    github: `https://github.com/MauricioSts/APP_navegacao_entre_paginas` 
  },
  { 
    title: 'Games List', 
    description: 'Catálogo expansivo focado na exibição de capas, sinopses e dados em lista.', 
    category: 'Catalog', 
    learned: 'Desacoplando listagens complexas massivas e aplicando caching visual transparente em imagens grandes com pacotes de network dinâmicos.',
    github: `https://github.com/MauricioSts/APP_Games` 
  },
  { 
    title: 'Manipulação de Dados', 
    description: 'Controle de sessões de usuário usando abordagens seguras como SharedPreferences.', 
    category: 'Technical', 
    learned: 'Codificação nativa transparente para recuperar as Key-Value strings em processos de instâncias async/await isoladas na inicialização do app.',
    github: `https://github.com/MauricioSts/APP_manipulacao_de_dados` 
  },
  { 
    title: 'ListView', 
    description: 'Estudo aprofundado na melhor forma de renderizar centenas de elementos sem perda de (FPS).', 
    category: 'Technical', 
    learned: 'Limpeza de renderizações lixo na memória utilizando list builder reciclador (lazy loading) e isolando callbacks indexados globalmente.',
    github: `https://github.com/MauricioSts/APP_listview` 
  },
  { 
    title: 'App Firebase', 
    description: 'Integração e gerenciamento completo com serviços estruturais e real-time do Google Firebase.', 
    category: 'Development', 
    learned: 'Domínio sólido na implementação nativa multiplataforma da Google, lidando massivamente com Firestore (NoSQL) em fluxos reativos em tempo real.',
    github: `https://github.com/MauricioSts/APP-firebase` 
  },
  { 
    title: 'App Zapzap', 
    description: 'Clone de aplicativo de mensagens com interface focada em chat e experiência de usuário fluida.', 
    category: 'Communication', 
    learned: 'Engenharia paralela complexa usando websockets com StreamBuilders e Firebase, garantindo a exibição das mensagens bidirecionais isoladas de forma correta.',
    github: `https://github.com/MauricioSts/App-zapzap` 
  },
  { 
    title: 'Flutter Animations', 
    description: 'Exploração visual de componentes com animações avançadas e micro-interações dinâmicas.', 
    category: 'UI/UX', 
    learned: 'Substituição das transições clássicas pelas mecânicas Physics (elastic, bounce), Tween e SingleTickerProviderStateMixin para construir perfis altamente animados.',
    github: `https://github.com/MauricioSts/flutter-animations` 
  },
  { 
    title: 'MyPacks App', 
    description: 'Aplicativo projetado para controle completo, acompanhamento e rastreio estruturado de pacotes.', 
    category: 'Utility', 
    learned: 'Arquitetura consolidada para interagir com o Provider gerenciando e filtrando listagens complexas oriundas de tracking em uma Timeline dinâmica.',
    github: `https://github.com/MauricioSts/mypacks_app` 
  }
];

const categories = ['All', ...new Set(projects.map(p => p.category))];

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProjects = projects.filter(p => selectedCategory === 'All' || p.category === selectedCategory);

  return (
    <>
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-[#080808]/60 backdrop-blur-xl">
        <div className="flex justify-between items-center px-8 py-6 max-w-7xl mx-auto">
          <span className="text-2xl font-black text-[#38bdf8] tracking-tighter font-headline">DevPortfolio</span>
          
          <div className="hidden md:flex gap-8 items-center">
            <a className="font-['Manrope'] tracking-[-0.04em] font-bold text-[#88D982] border-b-2 border-[#2E7D32] pb-1 hover:text-[#88D982] transition-colors duration-300" href="#">Projects</a>
            <a className="font-['Manrope'] tracking-[-0.04em] font-bold text-[#E2E2E2] opacity-70 hover:text-[#88D982] transition-colors duration-300" href="#">Contact</a>
            <div className="flex items-center gap-4 ml-4">
              <span className="material-symbols-outlined text-[#88D982] scale-95 active:scale-90 transition-transform cursor-pointer">code</span>
              <span className="material-symbols-outlined text-[#88D982] scale-95 active:scale-90 transition-transform cursor-pointer">mail</span>
              <button className="bg-gradient-to-br from-primary to-primary-container text-on-primary font-bold px-6 py-2 rounded-xl scale-95 active:scale-90 transition-transform">Resume</button>
            </div>
          </div>
          
          <div className="md:hidden text-[#88D982] cursor-pointer" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <span className="material-symbols-outlined text-3xl">{mobileMenuOpen ? 'close' : 'menu'}</span>
          </div>
        </div>
      </nav>

      <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        {/* Hero Section */}
        <header className="mb-20">
          <h1 className="font-headline text-5xl md:text-7xl font-extrabold tracking-[-0.04em] mb-6">
            Projetos <span className="text-primary italic">Selecionados</span>
          </h1>
          <p className="font-body text-lg text-outline max-w-2xl leading-relaxed">
            Uma exploração de interfaces táteis e arquiteturas robustas construídas com Flutter. Focado em performance nativa e design orientado à experiência do usuário.
          </p>
        </header>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-10">
          {categories.map((cat, idx) => (
            <button 
              key={idx} 
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-bold transition-all duration-300 border ${selectedCategory === cat ? 'bg-primary text-on-primary border-primary shadow-[0_0_15px_rgba(56,189,248,0.4)]' : 'bg-surface-container-highest text-on-surface/80 border-outline-variant/30 hover:border-outline/50 hover:text-primary'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-8">
          {filteredProjects.map((project, idx) => (
            <div key={idx} className="group bg-surface-container-high rounded-xl overflow-hidden transition-all duration-300 hover:scale-[1.01] hover:bg-surface-highest flex flex-col border border-outline-variant/30 hover:border-outline/50 shadow-md">
              <div className="p-8 pb-6 flex-1">
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-[0.1em] px-3 py-1 rounded-full font-label border border-primary/20">Flutter</span>
                  <span className="bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-[0.1em] px-3 py-1 rounded-full font-label border border-primary/20">Dart</span>
                  <span className="bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-[0.1em] px-3 py-1 rounded-full font-label border border-primary/20">{project.category}</span>
                </div>
                
                <h3 className="font-headline text-2xl font-bold mb-4">{project.title}</h3>
                <p className="font-body text-on-surface/80 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>
                
                <div className="space-y-3 pt-6 border-t border-outline-variant/30">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-primary font-label">O que aprendi</h4>
                  <p className="text-sm text-outline leading-relaxed italic">
                    "{project.learned}"
                  </p>
                </div>
              </div>
              
              <div className="p-8 pt-0 flex gap-4 mt-auto">
                <a href={project.github} target="_blank" rel="noreferrer" className="flex-1 bg-gradient-to-br from-primary to-primary-container text-on-primary font-bold py-3 rounded-xl transition-all duration-300 hover:shadow-[0_0_20px_rgba(136,217,130,0.3)] hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">terminal</span> Visualizar Repositório
                </a>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* BottomNavBar (Mobile only) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-6 pb-8 pt-4 bg-[#0a0a0a]/80 backdrop-blur-2xl z-40 rounded-t-[1.5rem] shadow-[0_-20px_40px_rgba(0,0,0,0.6)] border-t border-[#2a3328]">
        <a className="flex flex-col items-center justify-center bg-[#1d5c20] text-white rounded-[1.5rem] px-6 py-2 transition-all tap-highlight-none active:scale-95" href="#">
          <span className="material-symbols-outlined">grid_view</span>
          <span className="font-['Inter'] text-[10px] uppercase tracking-[0.1em] font-bold mt-1">Projects</span>
        </a>
        <a className="flex flex-col items-center justify-center text-[#8A9485] px-6 py-2 transition-all hover:bg-[#111111] rounded-[1.5rem] tap-highlight-none active:scale-95" href="#">
          <span className="material-symbols-outlined">alternate_email</span>
          <span className="font-['Inter'] text-[10px] uppercase tracking-[0.1em] font-bold mt-1">Contact</span>
        </a>
      </nav>

      {/* Footer */}
      <footer className="w-full py-20 bg-[#0a0a0a] tonal-shift-top mt-12 pb-32 md:pb-20 border-t border-outline/10">
        <div className="flex flex-col md:flex-row justify-between items-center px-8 max-w-7xl mx-auto gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="text-lg font-bold text-[#38bdf8]">DevPortfolio</span>
            <p className="font-['Inter'] text-sm leading-relaxed text-[#64748b]">© {new Date().getFullYear()} The Digital Obsidian. Built with Flutter & React.</p>
          </div>
          <div className="flex gap-8 items-center">
            <a className="text-[#64748b] hover:text-[#38bdf8] hover:underline transition-all duration-200" href="https://github.com/MauricioSts" target="_blank" rel="noreferrer">Github</a>
            <a className="text-[#64748b] hover:text-[#38bdf8] hover:underline transition-all duration-200" href="#">LinkedIn</a>
            <a className="text-[#64748b] hover:text-[#38bdf8] hover:underline transition-all duration-200" href="#">Twitter</a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;

