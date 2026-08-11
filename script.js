import os

# Create HTML content
html_content = """<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Escola Acessível | Portal de Transparência e Mapeamento de Acessibilidade</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="top-accessibility-bar" aria-label="Controles de Acessibilidade">
        <div class="container accessibility-flex">
            <span class="acc-title">Ferramentas de Acessibilidade:</span>
            <div class="acc-controls">
                <button id="btn-font-increase" aria-label="Aumentar Fonte">A+</button>
                <button id="btn-font-decrease" aria-label="Diminuir Fonte">A-</button>
                <button id="btn-contrast-toggle" aria-label="Alternar Alto Contraste">◐ Alto Contraste</button>
            </div>
        </div>
    </div>

    <header class="main-header">
        <div class="container navbar">
            <a href="#" class="logo">
                <span class="logo-icon">♿</span>
                <span>Escola<strong>Acessível</strong></span>
            </a>
            <nav class="nav-menu">
                <a href="#hero">Início</a>
                <a href="#plataforma">Consulta & Denúncia</a>
                <a href="#sobre">Nossa Missão</a>
                <a href="#faq">Dúvidas Frequentes</a>
            </nav>
            <a href="#plataforma" class="btn btn-primary nav-cta">Reportar Falta de Acessibilidade</a>
        </div>
    </header>

    <section id="hero" class="hero-section">
        <div class="container hero-grid">
            <div class="hero-content">
                <span class="badge">Transformando a Educação Inclusiva</span>
                <h1>Por escolas com infraestrutura digna e acessível para todos</h1>
                <p>Pesquise a situação de acessibilidade da sua escola, fiscalize condições de higiene, corrimões e rampas, e reporte inadequações para fiscalização pública rápida e eficaz.</p>
                <div class="hero-actions">
                    <a href="#plataforma" class="btn btn-primary">Pesquisar ou Denunciar Escola</a>
                    <a href="#sobre" class="btn btn-secondary">Conheça os Direitos</a>
                </div>
                <div class="hero-stats">
                    <div class="stat-item">
                        <strong>+1.200</strong>
                        <span>Escolas Mapeadas</span>
                    </div>
                    <div class="stat-item">
                        <strong>89%</strong>
                        <span>Demandas Atendidas</span>
                    </div>
                    <div class="stat-item">
                        <strong>100%</strong>
                        <span>Plataforma Gratuita</span>
                    </div>
                </div>
            </div>
            <div class="hero-card">
                <div class="card-header">
                    <h3>Status de Acessibilidade</h3>
                    <p>Monitore obras e adequações estruturais em tempo real nas redes públicas e privadas.</p>
                </div>
                <div class="card-body">
                    <div class="status-indicator-box">
                        <span class="status-dot green"></span>
                        <div>
                            <strong>Adequação Confirmada</strong>
                            <p>Corrimões duplos, banheiros adaptados e sinalização tátil verificados.</p>
                        </div>
                    </div>
                    <div class="status-indicator-box">
                        <span class="status-dot amber"></span>
                        <div>
                            <strong>Em Processo de Obras</strong>
                            <p>Instalação de rampas e reformulação de saneamento básico em andamento.</p>
                        </div>
                    </div>
                    <div class="status-indicator-box">
                        <span class="status-dot red"></span>
                        <div>
                            <strong>Denúncia Ativa (Pendente)</strong>
                            <p>Falta de higiene ou barreira arquitetônica grave reportada pela comunidade.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section id="plataforma" class="platform-section">
        <div class="container">
            <div class="section-header text-center">
                <h2>Central de Mapeamento e Relatos da Comunidade</h2>
                <p>Navegue pelas abas abaixo para consultar unidades escolares, registrar novas denúncias ou acompanhar auditorias.</p>
            </div>

            <div class="tab-buttons" role="tablist">
                <button class="tab-btn active" data-tab="tab-busca" role="tab" aria-selected="true">🔍 Buscar Escolas</button>
                <button class="tab-btn" data-tab="tab-reportar" role="tab" aria-selected="false">📢 Reportar Problema</button>
                <button class="tab-btn" data-tab="tab-depoimentos" role="tab" aria-selected="false">💬 Relatos Verificados</button>
            </div>

            <div id="tab-busca" class="tab-content active" role="tabpanel">
                <div class="filter-bar">
                    <input type="text" id="input-search" placeholder="Digite o nome da escola ou bairro..." aria-label="Pesquisar escola">
                    <select id="select-status" aria-label="Filtrar por Status">
                        <option value="todos">Todos os Status</option>
                        <option value="Concluído">Confirmada (Acessível)</option>
                        <option value="Em Processo">Em Processo de Obras</option>
                        <option value="Pendente">Irregularidades Reportadas</option>
                    </select>
                </div>
                <div class="schools-grid" id="schools-container">
                    </div>
            </div>

            <div id="tab-reportar" class="tab-content" role="tabpanel">
                <div class="report-form-container">
                    <div class="form-intro">
                        <h3>Registrar Relato ou Inadequação Estrutural</h3>
                        <p>Suas informações ajudam órgãos de fiscalização e a comunidade a cobrarem melhorias em acessibilidade e higiene escolar.</p>
                    </div>
                    <form id="report-form">
                        <div class="form-group-grid">
                            <div class="form-group">
                                <label for="nome-escola">Nome da Escola / Instituição *</label>
                                <input type="text" id="nome-escola" required placeholder="Ex: Escola Estadual Machado de Assis">
                            </div>
                            <div class="form-group">
                                <label for="cidade-bairro">Cidade / Bairro *</label>
                                <input type="text" id="cidade-bairro" required placeholder="Ex: Curitiba - Centro">
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="categoria-problema">Tipo de Inadequação *</label>
                            <select id="categoria-problema" required>
                                <option value="">Selecione uma categoria...</option>
                                <option value="Higiene e Saneamento">Falta de Higiene / Saneamento / Banheiros Inacessíveis</option>
                                <option value="Ausência de Corrimão/Rampa">Ausência de Corrimões, Rampas ou Elevador</option>
                                <option value="Piso Tátil e Sinalização">Ausência de Piso Tátil ou Sinalização em Braille</option>
                                <option value="Barreira Arquitetônica">Barreiras de Acesso (Portas estreitas, calçadas esburacadas)</option>
                                <option value="Outros">Outras Inadequações</option>
                            </select>
                        </div>

                        <div class="form-group">
                            <label for="descricao-relato">Descrição Detalhada do Problema *</label>
                            <textarea id="descricao-relato" rows="4" required placeholder="Descreva a situação constatada e o impacto na rotina dos alunos ou visitantes..."></textarea>
                        </div>

                        <div class="form-group-grid">
                            <div class="form-group">
                                <label for="status-obra">Situação Atual Observada</label>
                                <select id="status-obra">
                                    <option value="Pendente">Pendente / Sem Nenhuma Obra</option>
                                    <option value="Em Processo">Em Processo (Obra Parada ou Incompleta)</option>
                                    <option value="Concluído">Concluído (Necessita Verificação de Qualidade)</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="email-contato">Seu E-mail (Opcional - Mantido em sigilo)</label>
                                <input type="email" id="email-contato" placeholder="seuemail@exemplo.com">
                            </div>
                        </div>

                        <button type="submit" class="btn btn-primary full-width">Enviar Relato para Fiscalização</button>
                    </form>
                    <div id="form-message" class="form-message-box" style="display:none;"></div>
                </div>
            </div>

            <div id="tab-depoimentos" class="tab-content" role="tabpanel">
                <div class="carousel-wrapper">
                    <div class="carousel-container" id="carousel-container">
                        </div>
                    <div class="carousel-controls">
                        <button id="prev-btn" class="carousel-nav-btn" aria-label="Depoimento Anterior">❮</button>
                        <div class="carousel-dots" id="carousel-dots"></div>
                        <button id="next-btn" class="carousel-nav-btn" aria-label="Próximo Depoimento">❯</button>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section id="sobre" class="mission-section">
        <div class="container">
            <div class="section-header text-center">
                <h2>Pilares de Uma Escola Inclusiva e Segura</h2>
                <p>Nossa plataforma se apoia nas diretrizes da NBR 9050 para assegurar cidadania a todos os estudantes.</p>
            </div>
            <div class="pillars-grid">
                <div class="pillar-card">
                    <div class="pillar-icon">♿</div>
                    <h3>Mobilidade Sem Barreiras</h3>
                    <p>Rampas com inclinação correta, corrimões duplos em dois níveis e portas com largura mínima de 80cm para livre circulação.</p>
                </div>
                <div class="pillar-card">
                    <div class="pillar-icon">🧼</div>
                    <h3>Higiene e Sanidade</h3>
                    <p>Banheiros adaptados com barras de apoio higienizadas, torneiras de alavanca e limpeza diária garantida.</p>
                </div>
                <div class="pillar-card">
                    <div class="pillar-icon">👁️</div>
                    <h3>Sinalização Tátil e Sonora</h3>
                    <p>Piso tátil direcional e de alerta, somatório de mapas táteis e identificação visual de alto contraste.</p>
                </div>
            </div>
        </div>
    </section>

    <section id="faq" class="faq-section">
        <div class="container">
            <div class="section-header text-center">
                <h2>Perguntas Frequentes sobre Acessibilidade Escolar</h2>
                <p>Entenda a legislação e como a comunidade pode transformar a infraestrutura das escolas.</p>
            </div>
            <div class="accordion-container" id="accordion-container">
                </div>
        </div>
    </section>

    <footer class="main-footer">
        <div class="container footer-grid">
            <div class="footer-col">
                <a href="#" class="logo footer-logo">
                    <span>♿ Escola<strong>Acessível</strong></span>
                </a>
                <p>Plataforma comunitária e independente dedicada ao mapeamento e fiscalização da acessibilidade e higiene nas instituições de ensino.</p>
            </div>
            <div class="footer-col">
                <h4>Navegação</h4>
                <ul>
                    <li><a href="#hero">Início</a></li>
                    <li><a href="#plataforma">Buscar Escolas</a></li>
                    <li><a href="#plataforma">Fazer Denúncia</a></li>
                    <li><a href="#faq">Legislação e Direitos</a></li>
                </ul>
            </div>
            <div class="footer-col">
                <h4>Legislação Relevante</h4>
                <ul>
                    <li>Lei Brasileira de Inclusão (Lei nº 13.146)</li>
                    <li>Norma ABNT NBR 9050</li>
                    <li>CF/88 - Direito Universal à Educação</li>
                </ul>
            </div>
        </div>
        <div class="footer-bottom text-center">
            <p>&copy; 2026 Escola Acessível. Todos os direitos reservados. Foco em Acessibilidade e Transparência Publica.</p>
        </div>
    </footer>

    <script src="script.js"></script>
</body>
</html>
"""

# Create CSS content
css_content = """/* ==========================================================================
   VARIAVEIS E ROOT - PALETA DE CORES (VERDES E MARROM CLARO / TERROSO)
   ========================================================================== */
:root {
    --primary-green: #2e5b39;
    --primary-green-hover: #22442a;
    --accent-green: #4a7c59;
    --light-green: #eaf2ec;
    
    --warm-brown: #8c6d53;
    --light-brown: #d9c5b2;
    --bg-warm: #f7f4f0;
    --dark-brown: #3d2b1f;
    
    --text-dark: #2b2927;
    --text-muted: #615c57;
    --white: #ffffff;
    
    --status-red: #c0392b;
    --status-red-bg: #fbeae8;
    --status-amber: #d35400;
    --status-amber-bg: #fdebd0;
    --status-green: #27ae60;
    --status-green-bg: #e8f8f5;
    
    --border-radius: 16px;
    --box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
    --transition: all 0.3s ease;
    --font-main: 'Poppins', system-ui, -apple-system, sans-serif;
}

/* ==========================================================================
   RESET E ESTILOS BASE
   ========================================================================== */
*, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

html {
    scroll-behavior: smooth;
    font-size: 16px;
}

body {
    font-family: var(--font-main);
    background-color: var(--bg-warm);
    color: var(--text-dark);
    line-height: 1.6;
    overflow-x: hidden;
}

.container {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 clamp(1rem, 3vw, 2.5rem);
}

/* ==========================================================================
   BARRA DE ACESSIBILIDADE
   ========================================================================== */
.top-accessibility-bar {
    background-color: var(--dark-brown);
    color: var(--white);
    padding: 0.5rem 0;
    font-size: clamp(0.8rem, 1.2vw, 0.9rem);
}

.accessibility-flex {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.acc-controls {
    display: flex;
    gap: 0.5rem;
}

.acc-controls button {
    background-color: rgba(255, 255, 255, 0.15);
    color: var(--white);
    border: 1px solid rgba(255, 255, 255, 0.3);
    padding: 0.25rem 0.75rem;
    border-radius: 8px;
    cursor: pointer;
    font-size: 0.85rem;
    font-weight: 600;
    transition: var(--transition);
}

.acc-controls button:hover {
    background-color: var(--warm-brown);
}

/* ==========================================================================
   HEADER E NAVBAR
   ========================================================================== */
.main-header {
    background-color: var(--white);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
    position: sticky;
    top: 0;
    z-index: 1000;
}

.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 1rem;
    padding-bottom: 1rem;
    gap: 1rem;
}

.logo {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    text-decoration: none;
    color: var(--primary-green);
    font-size: clamp(1.2rem, 2vw, 1.5rem);
    font-weight: 500;
}

.logo-icon {
    background-color: var(--light-green);
    padding: 0.3rem 0.6rem;
    border-radius: 10px;
}

.nav-menu {
    display: flex;
    gap: clamp(1rem, 2vw, 2rem);
}

.nav-menu a {
    text-decoration: none;
    color: var(--text-dark);
    font-weight: 500;
    transition: var(--transition);
}

.nav-menu a:hover {
    color: var(--primary-green);
}

/* ==========================================================================
   BOTOES
   ========================================================================== */
.btn {
    display: inline-block;
    padding: 0.8rem 1.6rem;
    border-radius: var(--border-radius);
    font-weight: 600;
    text-decoration: none;
    border: 2px solid transparent;
    cursor: pointer;
    transition: var(--transition);
    text-align: center;
}

.btn-primary {
    background-color: var(--primary-green);
    color: var(--white);
}

.btn-primary:hover {
    background-color: var(--primary-green-hover);
}

.btn-secondary {
    background-color: var(--light-brown);
    color: var(--dark-brown);
}

.btn-secondary:hover {
    background-color: var(--warm-brown);
    color: var(--white);
}

.full-width {
    width: 100%;
}

/* ==========================================================================
   HERO SECTION
   ========================================================================== */
.hero-section {
    padding: clamp(2.5rem, 6vw, 5rem) 0;
    background: linear-gradient(135deg, var(--bg-warm) 0%, var(--light-green) 100%);
}

.hero-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(clamp(300px, 45vw, 550px), 1fr));
    gap: clamp(2rem, 4vw, 3.5rem);
    align-items: center;
}

.badge {
    background-color: var(--light-brown);
    color: var(--dark-brown);
    padding: 0.4rem 1rem;
    border-radius: 20px;
    font-size: 0.85rem;
    font-weight: 600;
    display: inline-block;
    margin-bottom: 1rem;
}

.hero-content h1 {
    font-size: clamp(1.8rem, 3.5vw, 2.8rem);
    color: var(--primary-green);
    line-height: 1.25;
    margin-bottom: 1.2rem;
}

.hero-content p {
    font-size: clamp(1rem, 1.2vw, 1.15rem);
    color: var(--text-muted);
    margin-bottom: 2rem;
}

.hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    margin-bottom: 2.5rem;
}

.hero-stats {
    display: flex;
    gap: 2rem;
    border-top: 2px solid rgba(140, 109, 83, 0.2);
    padding-top: 1.5rem;
}

.stat-item strong {
    display: block;
    font-size: clamp(1.4rem, 2vw, 1.8rem);
    color: var(--primary-green);
}

.stat-item span {
    font-size: 0.85rem;
    color: var(--text-muted);
}

.hero-card {
    background-color: var(--white);
    padding: clamp(1.5rem, 3vw, 2.5rem);
    border-radius: var(--border-radius);
    box-shadow: var(--box-shadow);
    border: 1px solid rgba(0, 0, 0, 0.05);
}

.card-header h3 {
    color: var(--dark-brown);
    font-size: 1.3rem;
    margin-bottom: 0.5rem;
}

.card-header p {
    font-size: 0.9rem;
    color: var(--text-muted);
    margin-bottom: 1.5rem;
}

.status-indicator-box {
    display: flex;
    gap: 1rem;
    padding: 1rem;
    background-color: var(--bg-warm);
    border-radius: 12px;
    margin-bottom: 0.8rem;
    align-items: flex-start;
}

.status-dot {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    margin-top: 4px;
    flex-shrink: 0;
}

.status-dot.green { background-color: var(--status-green); }
.status-dot.amber { background-color: var(--status-amber); }
.status-dot.red { background-color: var(--status-red); }

.status-indicator-box strong {
    font-size: 0.95rem;
    color: var(--text-dark);
}

.status-indicator-box p {
    font-size: 0.85rem;
    color: var(--text-muted);
}

/* ==========================================================================
   SECAO PLATAFORMA / ABAS
   ========================================================================== */
.platform-section {
    padding: clamp(3rem, 6vw, 5rem) 0;
    background-color: var(--white);
}

.section-header {
    max-width: 700px;
    margin: 0 auto clamp(2rem, 4vw, 3rem) auto;
}

.section-header h2 {
    font-size: clamp(1.6rem, 3vw, 2.3rem);
    color: var(--primary-green);
    margin-bottom: 0.8rem;
}

.section-header p {
    color: var(--text-muted);
}

.text-center {
    text-align: center;
}

/* Design de Abas */
.tab-buttons {
    display: flex;
    justify-content: center;
    gap: 0.8rem;
    margin-bottom: 2.5rem;
    flex-wrap: wrap;
}

.tab-btn {
    padding: 0.9rem 1.8rem;
    background-color: var(--bg-warm);
    border: 2px solid transparent;
    border-radius: var(--border-radius);
    font-size: 1rem;
    font-weight: 600;
    color: var(--text-dark);
    cursor: pointer;
    transition: var(--transition);
}

.tab-btn:hover {
    background-color: var(--light-brown);
}

.tab-btn.active {
    background-color: var(--primary-green);
    color: var(--white);
    box-shadow: 0 4px 15px rgba(46, 91, 57, 0.25);
}

.tab-content {
    display: none;
}

.tab-content.active {
    display: block;
    animation: fadeIn 0.4s ease-in-out;
}

@keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
}

/* Filtro de Busca */
.filter-bar {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 1rem;
    margin-bottom: 2rem;
}

.filter-bar input, .filter-bar select {
    padding: 0.9rem 1.2rem;
    border: 2px solid var(--light-brown);
    border-radius: 12px;
    font-family: var(--font-main);
    font-size: 1rem;
    outline: none;
    transition: var(--transition);
}

.filter-bar input:focus, .filter-bar select:focus {
    border-color: var(--primary-green);
}

.schools-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(clamp(280px, 30vw, 360px), 1fr));
    gap: 1.5rem;
}

.school-card {
    background-color: var(--bg-warm);
    border-radius: var(--border-radius);
    padding: 1.5rem;
    box-shadow: var(--box-shadow);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    border-top: 5px solid var(--primary-green);
}

.school-card.status-pendente { border-top-color: var(--status-red); }
.school-card.status-processo { border-top-color: var(--status-amber); }
.school-card.status-concluido { border-top-color: var(--status-green); }

.school-header h3 {
    font-size: 1.15rem;
    color: var(--text-dark);
    margin-bottom: 0.3rem;
}

.school-header .location {
    font-size: 0.85rem;
    color: var(--text-muted);
    margin-bottom: 1rem;
    display: block;
}

.status-badge {
    display: inline-block;
    padding: 0.3rem 0.8rem;
    border-radius: 20px;
    font-size: 0.8rem;
    font-weight: 700;
    margin-bottom: 1rem;
}

.status-badge.pendente { background-color: var(--status-red-bg); color: var(--status-red); }
.status-badge.processo { background-color: var(--status-amber-bg); color: var(--status-amber); }
.status-badge.concluido { background-color: var(--status-green-bg); color: var(--status-green); }

.school-features {
    list-style: none;
    font-size: 0.9rem;
    margin-bottom: 1.5rem;
}

.school-features li {
    margin-bottom: 0.4rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

/* Formulario de Report */
.report-form-container {
    max-width: 800px;
    margin: 0 auto;
    background-color: var(--bg-warm);
    padding: clamp(1.5rem, 4vw, 3rem);
    border-radius: var(--border-radius);
    box-shadow: var(--box-shadow);
}

.form-intro {
    margin-bottom: 1.8rem;
}

.form-intro h3 {
    color: var(--primary-green);
    margin-bottom: 0.5rem;
}

.form-group-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1rem;
}

.form-group {
    margin-bottom: 1.2rem;
}

.form-group label {
    display: block;
    font-weight: 600;
    margin-bottom: 0.4rem;
    font-size: 0.95rem;
}

.form-group input, .form-group select, .form-group textarea {
    width: 100%;
    padding: 0.8rem 1rem;
    border: 2px solid var(--light-brown);
    border-radius: 10px;
    font-family: var(--font-main);
    font-size: 0.95rem;
    background-color: var(--white);
    outline: none;
    transition: var(--transition);
}

.form-group input:focus, .form-group select:focus, .form-group textarea:focus {
    border-color: var(--primary-green);
}

.form-message-box {
    margin-top: 1.2rem;
    padding: 1rem;
    border-radius: 10px;
    font-weight: 600;
    text-align: center;
}

.form-message-box.success {
    background-color: var(--status-green-bg);
    color: var(--status-green);
    border: 1px solid var(--status-green);
}

/* Carrossel de Depoimentos */
.carousel-wrapper {
    max-width: 800px;
    margin: 0 auto;
    position: relative;
    padding: 1rem 0;
}

.carousel-container {
    min-height: 220px;
}

.carousel-card {
    background-color: var(--bg-warm);
    border-left: 6px solid var(--warm-brown);
    padding: 2rem;
    border-radius: var(--border-radius);
    box-shadow: var(--box-shadow);
}

.carousel-card p {
    font-style: italic;
    font-size: 1.05rem;
    color: var(--text-dark);
    margin-bottom: 1.2rem;
}

.carousel-author {
    font-weight: 700;
    color: var(--primary-green);
}

.carousel-role {
    font-size: 0.85rem;
    color: var(--text-muted);
}

.carousel-controls {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 1.5rem;
    margin-top: 1.5rem;
}

.carousel-nav-btn {
    background-color: var(--primary-green);
    color: var(--white);
    border: none;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    cursor: pointer;
    font-size: 1.2rem;
    transition: var(--transition);
}

.carousel-nav-btn:hover {
    background-color: var(--primary-green-hover);
}

.carousel-dots {
    display: flex;
    gap: 0.5rem;
}

.dot {
    width: 12px;
    height: 12px;
    background-color: var(--light-brown);
    border-radius: 50%;
    cursor: pointer;
    transition: var(--transition);
}

.dot.active {
    background-color: var(--primary-green);
    width: 24px;
    border-radius: 10px;
}

/* ==========================================================================
   MISSAO / PILARES
   ========================================================================== */
.mission-section {
    padding: clamp(3rem, 6vw, 5rem) 0;
    background-color: var(--bg-warm);
}

.pillars-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(clamp(260px, 30vw, 350px), 1fr));
    gap: 2rem;
}

.pillar-card {
    background-color: var(--white);
    padding: 2rem;
    border-radius: var(--border-radius);
    box-shadow: var(--box-shadow);
    text-align: center;
}

.pillar-icon {
    font-size: 2.5rem;
    margin-bottom: 1rem;
}

.pillar-card h3 {
    color: var(--dark-brown);
    margin-bottom: 0.8rem;
}

/* ==========================================================================
   FAQ ACCORDION
   ========================================================================== */
.faq-section {
    padding: clamp(3rem, 6vw, 5rem) 0;
    background-color: var(--white);
}

.accordion-container {
    max-width: 800px;
    margin: 0 auto;
}

.accordion-item {
    border: 2px solid var(--light-green);
    border-radius: 12px;
    margin-bottom: 1rem;
    overflow: hidden;
}

.accordion-header {
    width: 100%;
    padding: 1.2rem 1.5rem;
    background-color: var(--bg-warm);
    border: none;
    text-align: left;
    font-size: 1.05rem;
    font-weight: 600;
    color: var(--primary-green);
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    align-items: center;
    transition: var(--transition);
}

.accordion-header:hover {
    background-color: var(--light-green);
}

.accordion-icon {
    font-size: 1.2rem;
    transition: transform 0.3s ease;
}

.accordion-item.active .accordion-icon {
    transform: rotate(180deg);
}

.accordion-body {
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.3s ease-out, padding 0.3s ease;
    background-color: var(--white);
}

.accordion-item.active .accordion-body {
    padding: 1.2rem 1.5rem;
}

/* ==========================================================================
   FOOTER
   ========================================================================== */
.main-footer {
    background-color: var(--dark-brown);
    color: var(--light-brown);
    padding: 4rem 0 2rem 0;
}

.footer-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 2.5rem;
    margin-bottom: 3rem;
}

.footer-logo {
    color: var(--white);
    margin-bottom: 1rem;
}

.footer-col h4 {
    color: var(--white);
    margin-bottom: 1.2rem;
    font-size: 1.1rem;
}

.footer-col ul {
    list-style: none;
}

.footer-col ul li {
    margin-bottom: 0.6rem;
}

.footer-col a {
    color: var(--light-brown);
    text-decoration: none;
    transition: var(--transition);
}

.footer-col a:hover {
    color: var(--white);
}

.footer-bottom {
    border-top: 1px solid rgba(217, 197, 178, 0.2);
    padding-top: 1.5rem;
    font-size: 0.85rem;
}

/* ==========================================================================
   BLINDAGEM DO MODO DE ALTO CONTRASTE (EXACT SYSTEM REQUIREMENT)
   ========================================================================== */
body.high-contrast, body.high-contrast *:not(i):not(.icon) {
    background-color: #000 !important;
    color: #fff !important;
    border: 1px solid #ff0 !important;
    background-image: none !important;
    box-shadow: none !important;
    text-shadow: none !important;
}
body.high-contrast a, body.high-contrast button {
    color: #ff0 !important;
    text-decoration: underline !important;
    font-weight: bold !important;
}

/* Media Queries para Telas Menores */
@media (max-width: 768px) {
    .filter-bar {
        grid-template-columns: 1fr;
    }
    .navbar {
        flex-direction: column;
        gap: 1rem;
    }
    .hero-actions {
        flex-direction: column;
    }
}
"""

# Create JS content
js_content = """document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. ACESSIBILIDADE - AJUSTE DE FONTE E ALTO CONTRASTE
       ========================================================================== */
    let tamanhoFonteAtual = 16;

    const btnAumentar = document.getElementById('btn-font-increase');
    const btnDiminuir = document.getElementById('btn-font-decrease');
    const btnContraste = document.getElementById('btn-contrast-toggle');

    btnAumentar.addEventListener('click', () => {
        let novaFonte = tamanhoFonteAtual + 2;
        if (novaFonte >= 12 && novaFonte <= 24) {
            tamanhoFonteAtual = novaFonte;
            document.documentElement.style.fontSize = tamanhoFonteAtual + 'px';
        }
    });

    btnDiminuir.addEventListener('click', () => {
        let novaFonte = tamanhoFonteAtual - 2;
        if (novaFonte >= 12 && novaFonte <= 24) {
            tamanhoFonteAtual = novaFonte;
            document.documentElement.style.fontSize = tamanhoFonteAtual + 'px';
        }
    });

    btnContraste.addEventListener('click', () => {
        document.body.classList.toggle('high-contrast');
    });

    /* ==========================================================================
       2. NAVEGAÇÃO DE ABAS (TABS)
       ========================================================================== */
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');

            tabBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            tabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            document.getElementById(targetTab).classList.add('active');
        });
    });

    /* ==========================================================================
       3. ARRAY DE OBJETOS - DADOS DAS ESCOLAS E BUSCA DINÂMICA
       ========================================================================== */
    const escolasData = [
        {
            id: 1,
            nome: "Escola Estadual Prof. Aníbal Khury",
            local: "Curitiba - Bairro Alto",
            status: "Concluído",
            higienes: "Excelente (Banheiros Adaptados Otimizados)",
            corrimao: "Instalado (Duplo e Antiderrapante)",
            rampa: "Acessibilidade 100% Concluída"
        },
        {
            id: 2,
            nome: "Colegio Municipal Monteiro Lobato",
            local: "Curitiba - Portão",
            status: "Em Processo",
            higienes: "Regular (Em Reforma)",
            corrimao: "Pendente na ala Norte",
            rampa: "Obra de Rampa em Andamento (60%)"
        },
        {
            id: 3,
            nome: "Escola Dom Pedro II",
            local: "Curitiba - Pinheirinho",
            status: "Pendente",
            higienes: "Crítica (Denúncia de Falta de Higiene)",
            corrimao: "Inexistente nas escadas de acesso",
            rampa: "Apenas escadas sem elevação"
        },
        {
            id: 4,
            nome: "Instituto de Educação E B M Cecília Meireles",
            local: "Curitiba - Boqueirão",
            status: "Concluído",
            higienes: "Vistoriado e Aprovado",
            corrimao: "Norma NBR 9050 Completa",
            rampa: "Rampa e Elevador Operacionais"
        }
    ];

    const schoolsContainer = document.getElementById('schools-container');
    const inputSearch = document.getElementById('input-search');
    const selectStatus = document.getElementById('select-status');

    function renderEscolas(lista) {
        schoolsContainer.innerHTML = '';
        if (lista.length === 0) {
            schoolsContainer.innerHTML = '<p style="grid-column: 1/-1; text-align:center; padding: 2rem;">Nenhuma escola encontrada com os critérios selecionados.</p>';
            return;
        }

        lista.forEach(escola => {
            let statusClass = "pendente";
            let statusLabel = "Irregularidades Reportadas";
            
            if (escola.status === "Concluído") {
                statusClass = "concluido";
                statusLabel = "Confirmada Acessível";
            } else if (escola.status === "Em Processo") {
                statusClass = "processo";
                statusLabel = "Em Processo de Obra";
            }

            const card = document.createElement('div');
            card.className = `school-card status-${statusClass}`;
            card.innerHTML = `
                <div class="school-header">
                    <h3>${escola.nome}</h3>
                    <span class="location">📍 ${escola.local}</span>
                    <span class="status-badge ${statusClass}">${statusLabel}</span>
                </div>
                <ul class="school-features">
                    <li>🧼 <strong>Higiene:</strong> ${escola.higienes}</li>
                    <li>🪜 <strong>Corrimões:</strong> ${escola.corrimao}</li>
                    <li>♿ <strong>Rampas/Elevador:</strong> ${escola.rampa}</li>
                </ul>
                <button class="btn btn-secondary full-width btn-detalhes" onclick="alert('Relatório técnico completo enviado ao Ministério Público para fiscalização da escola: ${escola.nome}')">Ver Detalhes do Laudo</button>
            `;
            schoolsContainer.appendChild(card);
        });
    }

    function filtrarEscolas() {
        const termo = inputSearch.value.toLowerCase();
        const statusFiltro = selectStatus.value;

        const filtradas = escolasData.filter(escola => {
            const bateNomeOuLocal = escola.nome.toLowerCase().includes(termo) || escola.local.toLowerCase().includes(termo);
            const bateStatus = (statusFiltro === 'todos') || (escola.status === statusFiltro);
            return bateNomeOuLocal && bateStatus;
        });

        renderEscolas(filtradas);
    }

    inputSearch.addEventListener('input', filtrarEscolas);
    selectStatus.addEventListener('change', filtrarEscolas);

    // Inicializar renderização
    renderEscolas(escolasData);

    /* ==========================================================================
       4. ARRAY DE OBJETOS - CARROSSEL DE DEPOIMENTOS
       ========================================================================== */
    const depoimentosData = [
        {
            texto: "“Com o portal Escola Acessível, conseguimos mobilizar a comunidade para exigir a instalação de corrimões duplos e rampas no colégio do meu filho. A obra foi concluída em 3 meses!”",
            autor: "Mariana Silva",
            cargo: "Mãe de aluno e membra do Conselho Escolar"
        },
        {
            texto: "“Reportamos a falta de higiene nos sanitários adaptados da escola. O alerta gerou uma vistoria imediata e a adequação total da infraestrutura sanitária.”",
            autor: "Carlos Eduardo Santos",
            cargo: "Ativista de Direitos de Pessoas com Deficiência"
        },
        {
            texto: "“A transparência das informações nos dá segurança. Saber quais escolas realmente têm rampas e piso tátil faz toda a diferença no planejamento letivo.”",
            autor: "Profª. Luciana Mendes",
            cargo: "Educadora Inclusiva"
        }
    ];

    let currentSlide = 0;
    const carouselContainer = document.getElementById('carousel-container');
    const carouselDots = document.getElementById('carousel-dots');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    function renderSlide(index) {
        const d = depoimentosData[index];
        carouselContainer.innerHTML = `
            <div class="carousel-card">
                <p>${d.texto}</p>
                <div class="carousel-author">${d.autor}</div>
                <div class="carousel-role">${d.cargo}</div>
            </div>
        `;

        // RenderDots
        carouselDots.innerHTML = '';
        depoimentosData.forEach((_, i) => {
            const dot = document.createElement('span');
            dot.className = `dot ${i === index ? 'active' : ''}`;
            dot.addEventListener('click', () => {
                currentSlide = i;
                renderSlide(currentSlide);
            });
            carouselDots.appendChild(dot);
        });
    }

    prevBtn.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + depoimentosData.length) % depoimentosData.length;
        renderSlide(currentSlide);
    });

    nextBtn.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % depoimentosData.length;
        renderSlide(currentSlide);
    });

    renderSlide(currentSlide);

    /* ==========================================================================
       5. ARRAY DE OBJETOS - ACCORDION FAQ
       ========================================================================== */
    const faqData = [
        {
            pergunta: "O que diz a lei sobre a acessibilidade nas escolas?",
            resposta: "A Lei Brasileira de Inclusão (Lei nº 13.146/2015) e a Norma ABNT NBR 9050 estabelecem que todas as instituições de ensino públicas e privadas devem garantir acessibilidade total em suas instalações, incluindo rampas, corrimões, banheiros adaptados, sinalização tátil e sanitização adequada."
        },
        {
            pergunta: "O que acontece após enviar um relato ou denúncia?",
            resposta: "Os dados são consolidados e direcionados para os órgãos públicos competentes (como secretarias municipais/estaduais de educação e Ministério Público) para cobrança de providências estruturais ou de vigilância sanitária."
        },
        {
            pergunta: "Como saber se uma obra relatada como 'Em Processo' foi finalizada?",
            resposta: "Membros da própria comunidade e conselhos tutelares/escolares enviam atualizações com fotos e relatórios na aba de acompanhamento, alterando o status da escola para 'Concluído'."
        },
        {
            pergunta: "Quais são os itens obrigatórios de acessibilidade sanitária e física?",
            resposta: "Torneiras de alavanca/sensor, barras de apoio articuladas, largura de porta superior a 80cm, piso antiderrapante, higienização diária documentada, além de rampas de acesso suave com corrimões em duas alturas."
        }
    ];

    const accordionContainer = document.getElementById('accordion-container');

    faqData.forEach((item, index) => {
        const accItem = document.createElement('div');
        accItem.className = 'accordion-item';
        accItem.innerHTML = `
            <button class="accordion-header" aria-expanded="false">
                <span>${item.pergunta}</span>
                <span class="accordion-icon">▼</span>
            </button>
            <div class="accordion-body">
                <p>${item.resposta}</p>
            </div>
        `;

        const headerBtn = accItem.querySelector('.accordion-header');
        headerBtn.addEventListener('click', () => {
            const isActive = accItem.classList.contains('active');

            // Fechar todos
            document.querySelectorAll('.accordion-item').forEach(el => {
                el.classList.remove('active');
                el.querySelector('.accordion-body').style.maxHeight = null;
                el.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
            });

            if (!isActive) {
                accItem.classList.add('active');
                const body = accItem.querySelector('.accordion-body');
                body.style.maxHeight = body.scrollHeight + 30 + "px";
                headerBtn.setAttribute('aria-expanded', 'true');
            }
        });

        accordionContainer.appendChild(accItem);
    });

    /* ==========================================================================
       6. FORMULÁRIO DE DENÚNCIA / NOVO RELATO
       ========================================================================== */
    const reportForm = document.getElementById('report-form');
    const formMessage = document.getElementById('form-message');

    reportForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nome = document.getElementById('nome-escola').value;
        const local = document.getElementById('cidade-bairro').value;
        const status = document.getElementById('status-obra').value;
        const categoria = document.getElementById('categoria-problema').value;
        const descricao = document.getElementById('descricao-relato').value;

        // Adicionar novo item na lista de escolas dinamicamente
        const novaEscola = {
            id: escolasData.length + 1,
            nome: nome,
            local: local,
            status: status,
            higienes: categoria === "Higiene e Saneamento" ? `Alerta: ${descricao.substring(0, 45)}...` : "Sob Vistoria",
            corrimao: categoria === "Ausência de Corrimão/Rampa" ? "Reportado Inadequado" : "A Verificar",
            rampa: status === "Em Processo" ? "Obra Sinalizada" : "Em Análise"
        };

        escolasData.unshift(novaEscola);
        renderEscolas(escolasData);

        formMessage.className = "form-message-box success";
        formMessage.innerText = "✅ Relato registrado com sucesso! A escola foi incluída no mapa de acompanhamento comunitário.";
        formMessage.style.display = "block";

        reportForm.reset();

        setTimeout(() => {
            formMessage.style.display = "none";
        }, 6000);
    });

});
"""

# Combined Single HTML file that embeds both style and script for easy immediate preview / usage
combined_html = html_content.replace('<link rel="stylesheet" href="style.css">', f'<style>\n{css_content}\n</style>')
combined_html = combined_html.replace('<script src="script.js"></script>', f'<script>\n{js_content}\n</script>')

os.makedirs("escola_acessivel_project", exist_ok=True)

with open("escola_acessivel_project/index.html", "w", encoding="utf-8") as f:
    f.write(html_content)

with open("escola_acessivel_project/style.css", "w", encoding="utf-8") as f:
    f.write(css_content)

with open("escola_acessivel_project/script.js", "w", encoding="utf-8") as f:
    f.write(js_content)

with open("index.html", "w", encoding="utf-8") as f:
    f.write(combined_html)

print("Files generated successfully.")