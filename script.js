// Nome Fácil - Gerador de Nomes para Negócios
// Desenvolvido por Gabriel Andrade (ogeaa)

class NameGenerator {
    constructor() {
        // Categorias de negócios
        this.categories = {
            tecnologia: ['tech', 'digital', 'software', 'app', 'web', 'cloud', 'data', 'ai', 'mobile', 'code', 'dev', 'system', 'network', 'cyber', 'smart'],
            saude: ['health', 'medical', 'care', 'wellness', 'vital', 'life', 'heal', 'clinic', 'therapy', 'med', 'bio', 'vita', 'cure', 'well', 'fit'],
            alimentacao: ['food', 'taste', 'flavor', 'kitchen', 'chef', 'gourmet', 'fresh', 'natural', 'organic', 'delicious', 'sabor', 'comida', 'cozinha', 'chef', 'gourmet'],
            moda: ['fashion', 'style', 'trend', 'design', 'chic', 'elegant', 'beauty', 'glam', 'vogue', 'moda', 'estilo', 'beleza', 'elegante', 'chique', 'tendência'],
            educacao: ['learn', 'education', 'school', 'academy', 'knowledge', 'study', 'teach', 'edu', 'campus', 'aprender', 'educação', 'escola', 'conhecimento', 'estudo'],
            financeiro: ['finance', 'money', 'capital', 'invest', 'wealth', 'bank', 'credit', 'fund', 'capital', 'finanças', 'dinheiro', 'investimento', 'capital', 'banco'],
            imobiliario: ['real', 'estate', 'property', 'home', 'house', 'build', 'construct', 'imóvel', 'casa', 'construção', 'propriedade', 'residencial', 'comercial'],
            automotivo: ['auto', 'car', 'vehicle', 'drive', 'motor', 'speed', 'road', 'automóvel', 'carro', 'veículo', 'motor', 'velocidade', 'estrada'],
            esporte: ['sport', 'fitness', 'gym', 'athletic', 'energy', 'power', 'strength', 'esporte', 'fitness', 'academia', 'atlético', 'energia', 'força'],
            entretenimento: ['entertainment', 'fun', 'play', 'game', 'media', 'show', 'event', 'entretenimento', 'diversão', 'jogo', 'mídia', 'show', 'evento']
        };

        // Prefixos expandidos
        this.prefixes = {
            profissional: ['Pro', 'Max', 'Prime', 'Elite', 'Super', 'Ultra', 'Mega', 'Top', 'Best', 'First', 'Advanced', 'Premium', 'Expert', 'Master', 'Leader', 'Champion', 'Apex', 'Summit', 'Peak', 'Crown'],
            criativo: ['Creative', 'Innovate', 'Spark', 'Bright', 'Dynamic', 'Vivid', 'Bold', 'Sharp', 'Swift', 'Zen', 'Artistic', 'Imaginative', 'Inspiring', 'Brilliant', 'Radiant', 'Vibrant', 'Energetic', 'Passionate', 'Visionary', 'Unique'],
            moderno: ['Tech', 'Digital', 'Cloud', 'Smart', 'Next', 'Future', 'Modern', 'New', 'Fresh', 'Urban', 'Cyber', 'Virtual', 'AI', 'Quantum', 'Neo', 'Hyper', 'Ultra', 'Meta', 'Nano', 'Bio'],
            clássico: ['Classic', 'Heritage', 'Traditional', 'Eternal', 'Timeless', 'Noble', 'Royal', 'Grand', 'Master', 'Legend', 'Vintage', 'Antique', 'Historic', 'Prestigious', 'Distinguished', 'Refined', 'Elegant', 'Sophisticated', 'Exclusive', 'Premium'],
            internacional: ['Global', 'World', 'Universal', 'International', 'Cosmic', 'Planet', 'Star', 'Space', 'Ocean', 'Mountain', 'Continental', 'Transnational', 'Multinational', 'Worldwide', 'Planetary', 'Galactic', 'Universal', 'Infinite', 'Boundless', 'Limitless'],
            brasileiro: ['Brasil', 'Casa', 'Vida', 'Sabor', 'Coração', 'Alma', 'Sonho', 'Esperança', 'Futuro', 'Paixão', 'Felicidade', 'Harmonia', 'Paz', 'Amor', 'Família', 'Tradição', 'Cultura', 'Raízes', 'Origem', 'Identidade']
        };

        // Sufixos expandidos
        this.suffixes = {
            profissional: ['Corp', 'Group', 'Solutions', 'Systems', 'Services', 'Enterprises', 'Partners', 'Associates', 'Consulting', 'Management', 'Industries', 'Holdings', 'Ventures', 'Capital', 'Investments', 'Resources', 'Operations', 'Strategies', 'Technologies', 'Innovations'],
            criativo: ['Studio', 'Works', 'Lab', 'Hub', 'Space', 'Craft', 'Art', 'Design', 'Creative', 'Innovation', 'Atelier', 'Workshop', 'Gallery', 'Collection', 'Concepts', 'Ideas', 'Vision', 'Dreams', 'Imagination', 'Inspiration'],
            moderno: ['Tech', 'Digital', 'Cloud', 'App', 'Web', 'Online', 'Net', 'Link', 'Connect', 'Flow', 'Platform', 'Network', 'System', 'Interface', 'Portal', 'Gateway', 'Bridge', 'Channel', 'Stream', 'Wave'],
            clássico: ['Company', 'Firm', 'House', 'Group', 'Associates', 'Partners', 'Enterprises', 'Corporation', 'Limited', 'Inc', 'Established', 'Founded', 'Heritage', 'Legacy', 'Tradition', 'Institution', 'Organization', 'Society', 'Guild', 'Alliance'],
            internacional: ['Global', 'World', 'International', 'Universal', 'Cosmic', 'Planet', 'Star', 'Space', 'Ocean', 'Mountain', 'Continental', 'Transnational', 'Multinational', 'Worldwide', 'Planetary', 'Galactic', 'Universal', 'Infinite', 'Boundless', 'Limitless'],
            brasileiro: ['Brasil', 'Casa', 'Vida', 'Sabor', 'Coração', 'Alma', 'Sonho', 'Esperança', 'Futuro', 'Paixão', 'Felicidade', 'Harmonia', 'Paz', 'Amor', 'Família', 'Tradição', 'Cultura', 'Raízes', 'Origem', 'Identidade']
        };

        // Conectores expandidos
        this.connectors = {
            profissional: ['', 'Pro', 'Max', 'Prime', 'Elite', 'Super', 'Ultra', 'Advanced', 'Expert', 'Master'],
            criativo: ['', 'Creative', 'Innovate', 'Spark', 'Bright', 'Dynamic', 'Artistic', 'Inspiring', 'Visionary', 'Unique'],
            moderno: ['', 'Tech', 'Digital', 'Smart', 'Next', 'Future', 'Cyber', 'Virtual', 'AI', 'Neo'],
            clássico: ['', 'Classic', 'Heritage', 'Traditional', 'Eternal', 'Timeless', 'Noble', 'Royal', 'Grand', 'Master'],
            internacional: ['', 'Global', 'World', 'Universal', 'International', 'Cosmic', 'Planetary', 'Galactic', 'Infinite', 'Boundless'],
            brasileiro: ['', 'Brasil', 'Casa', 'Vida', 'Sabor', 'Coração', 'Alma', 'Sonho', 'Esperança', 'Futuro']
        };

        // Histórico e favoritos
        this.history = this.loadFromStorage('nomeFacil_history') || [];
        this.favorites = this.loadFromStorage('nomeFacil_favorites') || [];
        this.generatedNames = new Set(); // Para evitar repetições

        this.init();
    }

    init() {
        this.bindEvents();
        this.initializeForm();
        this.initializeTheme();
        this.loadFavorites();
    }

    // Funções de localStorage seguras
    saveToStorage(key, data) {
        try {
            // Validate key format
            if (!this.isValidStorageKey(key)) {
                console.warn('Chave de storage inválida:', key);
                return false;
            }
            
            // Validate data size (max 1MB)
            const dataString = JSON.stringify(data);
            if (dataString.length > 1024 * 1024) {
                console.warn('Dados muito grandes para localStorage');
                return false;
            }
            
            localStorage.setItem(key, dataString);
            return true;
        } catch (e) {
            console.warn('Erro ao salvar no localStorage:', e);
            return false;
        }
    }

    loadFromStorage(key) {
        try {
            // Validate key format
            if (!this.isValidStorageKey(key)) {
                console.warn('Chave de storage inválida:', key);
                return null;
            }
            
            const data = localStorage.getItem(key);
            if (!data) return null;
            
            // Validate JSON format
            const parsed = JSON.parse(data);
            return parsed;
        } catch (e) {
            console.warn('Erro ao carregar do localStorage:', e);
            // Clear corrupted data
            try {
                localStorage.removeItem(key);
            } catch (clearError) {
                console.warn('Erro ao limpar dados corrompidos:', clearError);
            }
            return null;
        }
    }

    isValidStorageKey(key) {
        // Only allow keys that start with 'nomeFacil_'
        return typeof key === 'string' && key.startsWith('nomeFacil_') && key.length < 100;
    }

    // Inicializar tema
    initializeTheme() {
        const savedTheme = this.loadFromStorage('nomeFacil_theme') || 'light';
        this.setTheme(savedTheme);
    }

    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        this.saveToStorage('nomeFacil_theme', theme);
        
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.innerHTML = theme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        }
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
    }

    bindEvents() {
        const form = document.getElementById('nameGeneratorForm');
        const regenerateBtn = document.getElementById('regenerateBtn');

        if (form) {
            form.addEventListener('submit', (e) => this.handleSubmit(e));
        }

        if (regenerateBtn) {
            regenerateBtn.addEventListener('click', () => this.regenerateNames());
        }

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    initializeForm() {
        // Add some example keywords
        const keywordsInput = document.getElementById('keywords');
        if (keywordsInput) {
            keywordsInput.placeholder = 'Ex: tech, verde, rápido, inovação, digital';
        }
    }

    handleSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const keywords = this.sanitizeInput(formData.get('keywords').trim());
        const style = this.sanitizeInput(formData.get('style'));
        const category = this.sanitizeInput(formData.get('category'));
        const quantity = this.validateQuantity(parseInt(formData.get('quantity')) || 9);

        // Rate limiting check
        if (!this.checkRateLimit()) {
            this.showToast('Muitas tentativas. Aguarde um momento antes de gerar novamente.', 'error');
            return;
        }

        if (!this.validateInputs(keywords, style)) {
            this.showToast('Por favor, preencha todos os campos obrigatórios!', 'error');
            return;
        }

        this.generateNames(keywords, style, category, quantity);
    }

    // Security functions
    sanitizeInput(input) {
        if (!input) return '';
        
        // Remove HTML tags and dangerous characters
        return input
            .replace(/<[^>]*>/g, '') // Remove HTML tags
            .replace(/[<>\"'&]/g, '') // Remove dangerous characters
            .replace(/javascript:/gi, '') // Remove javascript: protocol
            .replace(/on\w+=/gi, '') // Remove event handlers
            .trim();
    }

    validateInputs(keywords, style) {
        if (!keywords || !style) return false;
        
        // Validate keywords length and content
        if (keywords.length < 2 || keywords.length > 200) return false;
        if (!/^[a-zA-ZáàâãéèêíìîóòôõúùûçÁÀÂÃÉÈÊÍÌÎÓÒÔÕÚÙÛÇ\s,]+$/.test(keywords)) return false;
        
        // Validate style
        const validStyles = ['profissional', 'criativo', 'moderno', 'clássico', 'internacional', 'brasileiro'];
        if (!validStyles.includes(style)) return false;
        
        return true;
    }

    validateQuantity(quantity) {
        const validQuantities = [6, 9, 12, 15];
        return validQuantities.includes(quantity) ? quantity : 9;
    }

    // Rate limiting
    checkRateLimit() {
        const now = Date.now();
        const lastGeneration = this.loadFromStorage('nomeFacil_lastGeneration') || 0;
        const timeDiff = now - lastGeneration;
        
        // Allow 1 generation per 2 seconds
        if (timeDiff < 2000) {
            return false;
        }
        
        this.saveToStorage('nomeFacil_lastGeneration', now);
        return true;
    }

    generateNames(keywords, style, category, quantity) {
        let keywordList = keywords.split(',').map(k => k.trim().toLowerCase());
        
        // Add category keywords if selected
        if (category && this.categories[category]) {
            const categoryKeywords = this.categories[category];
            keywordList = [...keywordList, ...categoryKeywords.slice(0, 3)];
        }
        
        const names = [];
        const maxNames = Math.min(quantity, 20); // Limit to 20 names max

        // Show loading state
        this.showLoading();

        // Generate names with different combinations
        setTimeout(() => {
            // Method 1: Keyword + Prefix/Suffix
            for (let i = 0; i < maxNames / 3; i++) {
                const keyword = this.getRandomItem(keywordList);
                const prefix = this.getRandomItem(this.prefixes[style]);
                const suffix = this.getRandomItem(this.suffixes[style]);
                
                const name1 = `${prefix}${keyword.charAt(0).toUpperCase() + keyword.slice(1)}`;
                const name2 = `${keyword.charAt(0).toUpperCase() + keyword.slice(1)}${suffix}`;
                const name3 = `${prefix}${suffix}`;
                
                names.push(name1, name2, name3);
            }

            // Method 2: Keyword combinations
            for (let i = 0; i < maxNames / 4; i++) {
                const keyword1 = this.getRandomItem(keywordList);
                const keyword2 = this.getRandomItem(keywordList);
                const connector = this.getRandomItem(this.connectors[style]);
                
                if (keyword1 !== keyword2) {
                    const name = `${keyword1.charAt(0).toUpperCase() + keyword1.slice(1)}${connector}${keyword2.charAt(0).toUpperCase() + keyword2.slice(1)}`;
                    names.push(name);
                }
            }

            // Method 3: Creative combinations
            for (let i = 0; i < maxNames / 6; i++) {
                const keyword = this.getRandomItem(keywordList);
                const creativeSuffix = this.getCreativeSuffix(style);
                const name = `${keyword.charAt(0).toUpperCase() + keyword.slice(1)}${creativeSuffix}`;
                names.push(name);
            }

            // Remove duplicates and avoid previously generated names
            const uniqueNames = [...new Set(names)]
                .filter(name => !this.generatedNames.has(name))
                .slice(0, maxNames);
            
            // Add to generated names set
            uniqueNames.forEach(name => this.generatedNames.add(name));
            
            // Save to history
            this.saveToHistory(uniqueNames, style, category);
            
            this.displayNames(uniqueNames, style);
            this.hideLoading();
        }, 800);
    }

    getCreativeSuffix(style) {
        const creativeSuffixes = {
            profissional: ['Pro', 'Max', 'Prime', 'Elite'],
            criativo: ['Lab', 'Studio', 'Works', 'Craft'],
            moderno: ['Tech', 'Digital', 'Cloud', 'App'],
            clássico: ['Co', 'Ltd', 'Group', 'Associates'],
            internacional: ['Global', 'World', 'Universal', 'Cosmic'],
            brasileiro: ['Brasil', 'Casa', 'Vida', 'Sabor']
        };
        
        return this.getRandomItem(creativeSuffixes[style]);
    }

    regenerateNames() {
        const form = document.getElementById('nameGeneratorForm');
        const formData = new FormData(form);
        const keywords = formData.get('keywords');
        const style = formData.get('style');

        if (keywords && style) {
            this.generateNames(keywords, style);
        }
    }

    displayNames(names, style) {
        const resultsSection = document.getElementById('results');
        const namesList = document.getElementById('namesList');

        if (!resultsSection || !namesList) return;

        // Clear previous results
        namesList.innerHTML = '';

        // Create name items
        names.forEach((name, index) => {
            const nameItem = this.createNameItem(name, style, index);
            namesList.appendChild(nameItem);
        });

        // Show results with animation
        resultsSection.style.display = 'block';
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        // Add fade-in animation to each name item
        setTimeout(() => {
            const nameItems = namesList.querySelectorAll('.name-item');
            nameItems.forEach((item, index) => {
                setTimeout(() => {
                    item.classList.add('fade-in');
                }, index * 100);
            });
        }, 100);
    }

    createNameItem(name, style, index) {
        const isFavorite = this.favorites.some(fav => fav.name === name);
        const nameItem = document.createElement('div');
        nameItem.className = 'name-item';
        
        // Escape HTML to prevent XSS
        const escapedName = this.escapeHtml(name);
        const escapedStyle = this.escapeHtml(style);
        const escapedStyleDisplay = this.escapeHtml(this.getStyleDisplayName(style));
        
        nameItem.innerHTML = `
            <div class="name-text">${escapedName}</div>
            <div class="name-style">${escapedStyleDisplay}</div>
            <div class="name-actions">
                <button class="copy-btn" data-name="${escapedName}" title="Copiar nome">
                    <i class="fas fa-copy"></i>
                </button>
                <button class="favorite-btn ${isFavorite ? 'active' : ''}" data-name="${escapedName}" data-style="${escapedStyle}" title="${isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
        `;

        // Add event listeners safely
        const copyBtn = nameItem.querySelector('.copy-btn');
        const favoriteBtn = nameItem.querySelector('.favorite-btn');
        
        copyBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.copyName(name);
        });
        
        favoriteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleFavorite(name, style);
        });

        // Add click to copy functionality
        nameItem.addEventListener('click', (e) => {
            if (!e.target.closest('button')) {
                this.copyName(name);
            }
        });

        return nameItem;
    }

    // Escape HTML to prevent XSS
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    getStyleDisplayName(style) {
        const styleNames = {
            profissional: 'Profissional',
            criativo: 'Criativo',
            moderno: 'Moderno',
            clássico: 'Clássico',
            internacional: 'Internacional',
            brasileiro: 'Brasileiro'
        };
        return styleNames[style] || style;
    }

    copyName(name) {
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(name).then(() => {
                this.showToast('Nome copiado para a área de transferência!');
            }).catch(() => {
                this.fallbackCopyTextToClipboard(name);
            });
        } else {
            this.fallbackCopyTextToClipboard(name);
        }
    }

    fallbackCopyTextToClipboard(text) {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        try {
            document.execCommand('copy');
            this.showToast('Nome copiado para a área de transferência!');
        } catch (err) {
            this.showToast('Erro ao copiar nome. Tente selecionar e copiar manualmente.', 'error');
        }
        
        document.body.removeChild(textArea);
    }

    showLoading() {
        const btn = document.querySelector('.btn-generate');
        if (btn) {
            btn.innerHTML = '<div class="loading"></div> Gerando...';
            btn.disabled = true;
        }
    }

    hideLoading() {
        const btn = document.querySelector('.btn-generate');
        if (btn) {
            btn.innerHTML = '<i class="fas fa-wand-magic-sparkles"></i> Gerar Nomes';
            btn.disabled = false;
        }
    }

    showToast(message, type = 'success') {
        const toast = document.getElementById('toast');
        if (!toast) return;

        const icon = type === 'error' ? 'fas fa-exclamation-circle' : 'fas fa-check-circle';
        toast.innerHTML = `<i class="${icon}"></i><span>${message}</span>`;
        
        if (type === 'error') {
            toast.style.background = '#ef4444';
        } else {
            toast.style.background = '#10b981';
        }

        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    getRandomItem(array) {
        return array[Math.floor(Math.random() * array.length)];
    }

    // Funções de histórico
    saveToHistory(names, style, category) {
        const historyItem = {
            id: Date.now(),
            names: names,
            style: style,
            category: category,
            timestamp: new Date().toISOString()
        };
        
        this.history.unshift(historyItem);
        this.history = this.history.slice(0, 50); // Keep only last 50 generations
        this.saveToStorage('nomeFacil_history', this.history);
    }

    // Funções de favoritos
    toggleFavorite(name, style) {
        const favorite = { name, style, timestamp: new Date().toISOString() };
        const existingIndex = this.favorites.findIndex(fav => fav.name === name);
        
        if (existingIndex > -1) {
            this.favorites.splice(existingIndex, 1);
            this.showToast('Nome removido dos favoritos!');
        } else {
            this.favorites.unshift(favorite);
            this.showToast('Nome adicionado aos favoritos!');
        }
        
        this.saveToStorage('nomeFacil_favorites', this.favorites);
        this.loadFavorites();
    }

    loadFavorites() {
        const favoritesList = document.getElementById('favoritesList');
        const emptyState = document.getElementById('emptyFavorites');
        
        if (!favoritesList) return;
        
        if (this.favorites.length === 0) {
            emptyState.style.display = 'block';
            return;
        }
        
        emptyState.style.display = 'none';
        favoritesList.innerHTML = '';
        
        this.favorites.forEach(favorite => {
            const favoriteItem = this.createFavoriteItem(favorite);
            favoritesList.appendChild(favoriteItem);
        });
    }

    createFavoriteItem(favorite) {
        const item = document.createElement('div');
        item.className = 'name-item favorite-item';
        item.innerHTML = `
            <div class="name-text">${favorite.name}</div>
            <div class="name-style">${this.getStyleDisplayName(favorite.style)}</div>
            <div class="favorite-actions">
                <button class="copy-btn" onclick="nameGenerator.copyName('${favorite.name}')" title="Copiar nome">
                    <i class="fas fa-copy"></i>
                </button>
                <button class="favorite-btn active" onclick="nameGenerator.toggleFavorite('${favorite.name}', '${favorite.style}')" title="Remover dos favoritos">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
        `;
        return item;
    }

    // Função de exportação
    exportNames() {
        const namesList = document.getElementById('namesList');
        if (!namesList) return;
        
        const names = Array.from(namesList.querySelectorAll('.name-text')).map(el => el.textContent);
        if (names.length === 0) {
            this.showToast('Nenhum nome para exportar!', 'error');
            return;
        }
        
        const content = `Nomes Gerados - ${new Date().toLocaleDateString('pt-BR')}\n\n${names.join('\n')}`;
        
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `nomes-gerados-${new Date().toISOString().split('T')[0]}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        this.showToast('Lista de nomes exportada com sucesso!');
    }
}

// Utility functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Initialize the application
let nameGenerator;

document.addEventListener('DOMContentLoaded', () => {
    console.log('Nome Fácil - Gerador de Nomes iniciado!');
    nameGenerator = new NameGenerator();
    
    // Add some interactive effects
    addInteractiveEffects();
});

function addInteractiveEffects() {
    // Add hover effects to example cards
    const exampleCards = document.querySelectorAll('.example-card');
    exampleCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add click effects to name tags in examples
    const nameTags = document.querySelectorAll('.name-tag');
    nameTags.forEach(tag => {
        tag.addEventListener('click', () => {
            const name = tag.textContent;
            nameGenerator.copyName(name);
        });
        
        tag.style.cursor = 'pointer';
        tag.title = 'Clique para copiar';
    });

    // Add floating animation to hero elements
    const floatingElements = document.querySelectorAll('.floating-element');
    floatingElements.forEach((element, index) => {
        element.style.animationDelay = `${index * 0.5}s`;
    });
}

// Add some sample data for demonstration
const sampleKeywords = [
    'tech, inovação, digital',
    'verde, sustentável, eco',
    'rápido, eficiente, smart',
    'criativo, design, arte',
    'saúde, bem-estar, vida',
    'comida, sabor, gastronomia'
];

// Add sample button functionality (for future enhancement)
function loadSampleKeywords() {
    const keywordsInput = document.getElementById('keywords');
    const randomSample = sampleKeywords[Math.floor(Math.random() * sampleKeywords.length)];
    
    if (keywordsInput) {
        keywordsInput.value = randomSample;
    }
}

// Export for global access
window.nameGenerator = nameGenerator;
window.scrollToSection = scrollToSection;
window.loadSampleKeywords = loadSampleKeywords;
