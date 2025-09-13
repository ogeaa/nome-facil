# Nome Fácil - Gerador de Nomes para Negócios

![Nome Fácil](https://img.shields.io/badge/Nome%20Fácil-Gerador%20de%20Nomes-blue)
![Status](https://img.shields.io/badge/Status-MVP%20Funcional-green)
![Tecnologias](https://img.shields.io/badge/Tecnologias-HTML%20%7C%20CSS%20%7C%20JavaScript-orange)

## 📋 Sobre o Projeto

O **Nome Fácil** é uma ferramenta web gratuita que ajuda empreendedores, freelancers e criativos a gerarem nomes únicos e criativos para seus negócios, projetos ou marcas.

### 🎯 Objetivo
Resolver o problema de quem tem dificuldade em criar um nome criativo, único e marcante para seus projetos.

### 👥 Público-Alvo
- **MEIs e pequenas empresas** - pessoas que vão abrir loja, comércio, marca online
- **Freelancers e startups** - que precisam de nomes rápidos para projetos
- **Estudantes e criativos** - que precisam de nomes para TCCs, eventos, grupos de estudo

## ✨ Funcionalidades

### 🚀 Versão Atual (MVP)
- ✅ **Entrada de palavras-chave** - Digite palavras relacionadas ao seu negócio
- ✅ **Seleção de estilo** - Escolha entre 6 estilos diferentes:
  - Profissional
  - Criativo
  - Moderno
  - Clássico
  - Internacional
  - Brasileiro
- ✅ **Geração de nomes** - Receba até 12 nomes únicos
- ✅ **Copiar com 1 clique** - Copie nomes para área de transferência
- ✅ **Gerar novamente** - Gere novos nomes com os mesmos parâmetros
- ✅ **Design responsivo** - Funciona em desktop, tablet e mobile
- ✅ **Interface moderna** - Design limpo e intuitivo

### 🔮 Funcionalidades Futuras
- 💾 **Salvar nomes favoritos** (precisa de login e banco de dados)
- 🌐 **Verificar disponibilidade de domínio** (via API de domínios)
- 🎨 **Gerar logotipo simples automático** (usando IA ou templates)
- 🤖 **Sugestões com IA** (para nomes mais criativos)
- 💰 **Planos gratuitos e pagos** (monetização)

## 🛠️ Tecnologias Utilizadas

### Frontend
- **HTML5** - Estrutura semântica
- **CSS3** - Estilização moderna com CSS Grid e Flexbox
- **JavaScript (ES6+)** - Lógica de geração e interatividade
- **Font Awesome** - Ícones
- **Google Fonts** - Tipografia (Inter)

### Design
- **Design System** - Variáveis CSS customizadas
- **Responsive Design** - Mobile-first approach
- **Animações CSS** - Transições suaves e micro-interações
- **Gradientes** - Visual moderno e atrativo

## 🚀 Como Usar

1. **Acesse o site** - Abra `index.html` no navegador
2. **Digite palavras-chave** - Ex: "tech, verde, rápido, inovação"
3. **Escolha o estilo** - Selecione o tom desejado
4. **Clique em "Gerar Nomes"** - Receba uma lista de sugestões
5. **Copie o nome** - Clique no nome ou no botão de copiar

## 📁 Estrutura do Projeto

```
Nome facil/
├── index.html          # Página principal
├── style.css           # Estilos CSS
├── script.js           # Lógica JavaScript
├── favicon.svg         # Ícone do site
└── README.md           # Documentação
```

## 🎨 Características do Design

### Paleta de Cores
- **Primária**: #6366f1 (Indigo)
- **Secundária**: #f59e0b (Amber)
- **Accent**: #10b981 (Emerald)
- **Texto**: #1f2937 (Gray-800)
- **Background**: #ffffff (White)

### Tipografia
- **Fonte Principal**: Inter (Google Fonts)
- **Pesos**: 300, 400, 500, 600, 700, 800

### Componentes
- **Cards** - Bordas arredondadas e sombras suaves
- **Botões** - Gradientes e efeitos hover
- **Formulários** - Inputs com foco destacado
- **Animações** - Transições suaves e micro-interações

## 🔧 Desenvolvimento

### Instalação
1. Clone ou baixe o projeto
2. Abra `index.html` em um navegador moderno
3. Não precisa de servidor - funciona localmente

### Estrutura do Código

#### JavaScript (script.js)
- **Classe NameGenerator** - Lógica principal
- **Métodos de geração** - Diferentes algoritmos para criar nomes
- **Event listeners** - Interatividade da interface
- **Utilitários** - Funções auxiliares

#### CSS (style.css)
- **Variáveis CSS** - Sistema de design consistente
- **Layout responsivo** - Grid e Flexbox
- **Animações** - Keyframes e transições
- **Componentes** - Estilos reutilizáveis

## 📊 Algoritmo de Geração

O gerador usa 3 métodos principais:

1. **Keyword + Prefix/Suffix** - Combina palavras-chave com prefixos e sufixos
2. **Keyword Combinations** - Combina múltiplas palavras-chave
3. **Creative Combinations** - Cria combinações mais criativas

### Exemplo de Geração
```
Input: "tech, verde, rápido"
Style: "moderno"

Output:
- TechVerde
- VerdeRápido
- RápidoTech
- DigitalTech
- SmartVerde
- CloudRápido
```

## 🎯 Diferenciais Competitivos

- ✅ **Interface simples e rápida** - A maioria dos geradores são feios
- ✅ **Personalização por estilo** - 6 estilos diferentes
- ✅ **Design responsivo** - Funciona em qualquer dispositivo
- ✅ **Gratuito** - Sem limitações na versão atual
- ✅ **Código aberto** - Transparente e customizável

## 📈 Roadmap

### Fase 1 - MVP ✅
- [x] Interface básica
- [x] Geração de nomes
- [x] Copiar nomes
- [x] Design responsivo

### Fase 2 - Melhorias (Próximo)
- [ ] Mais estilos de nomes
- [ ] Histórico de nomes gerados
- [ ] Exportar lista de nomes
- [ ] Temas de cores

### Fase 3 - Funcionalidades Avançadas
- [ ] Sistema de login
- [ ] Salvar favoritos
- [ ] Verificação de domínio
- [ ] Geração de logotipos

### Fase 4 - Monetização
- [ ] Planos premium
- [ ] API para desenvolvedores
- [ ] Integração com redes sociais
- [ ] Analytics de uso

## 🤝 Contribuição

Este é um projeto open source! Contribuições são bem-vindas:

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👨‍💻 Desenvolvedor

**Gabriel Andrade** ([@ogeaa](https://github.com/ogeaa))
- GitHub: https://github.com/ogeaa
- Instagram: https://www.instagram.com/devcloud.tech/

## 🙏 Agradecimentos

- Font Awesome pelos ícones
- Google Fonts pela tipografia Inter
- Comunidade open source pelas inspirações

---

**Nome Fácil** - Gerando nomes criativos para o seu sucesso! 🚀
