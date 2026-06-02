const aiTools = [
    // ==========================================
    // --- TEXT, WRITING & CODING ---
    // ==========================================
    {
        name: "ChatGPT",
        category: "text",
        requiresSignUp: false,
        description: "OpenAI's industry-standard AI assistant for writing, coding, and answering questions. Basic usage is available instantly without logging in.",
        url: "https://chatgpt.com/",
        tags: ["chat", "assistant", "writing", "coding", "openai"]
    },
    {
        name: "Claude",
        category: "text",
        requiresSignUp: true,
        description: "Anthropic's powerful AI model, widely recognized for advanced reasoning, deep document analysis, and sophisticated writing styles.",
        url: "https://claude.ai/",
        tags: ["chat", "documents", "analysis", "anthropic", "long text"]
    },
    {
        name: "Gemini",
        category: "text",
        requiresSignUp: true,
        description: "Google's flagship conversational AI built for deep research, seamless integration with Google Workspace, and multimodal tasks.",
        url: "https://gemini.google.com/",
        tags: ["google", "assistant", "research", "multimodal"]
    },
    {
        name: "Microsoft Copilot",
        category: "text",
        requiresSignUp: false,
        description: "Microsoft's AI assistant powered by advanced language models. Can answer questions, write content, and generate images.",
        url: "https://copilot.microsoft.com/",
        tags: ["chat", "assistant", "microsoft", "copilot"]
    },
    {
        name: "Perplexity AI",
        category: "text",
        requiresSignUp: false,
        description: "An AI-powered conversational search engine providing structured answers with accurate, real-time web citations.",
        url: "https://www.perplexity.ai/",
        tags: ["search", "research", "citations", "answers"]
    },
    {
        name: "You.com",
        category: "text",
        requiresSignUp: false,
        description: "AI search engine combining web search, chat, coding assistance, and research tools.",
        url: "https://you.com/",
        tags: ["search", "chat", "research"]
    },
    {
        name: "Poe",
        category: "text",
        requiresSignUp: true,
        description: "Platform providing access to multiple AI models including Claude, GPT, and others from one interface.",
        url: "https://poe.com/",
        tags: ["chat", "assistant", "claude", "gpt"]
    },
    {
        name: "QuillBot",
        category: "text",
        requiresSignUp: false,
        description: "An excellent tool for instant text paraphrasing, advanced grammar correction, and overall writing enhancement.",
        url: "https://quillbot.com/",
        tags: ["writing", "grammar", "paraphrase", "editor"]
    },
    {
        name: "Smodin",
        category: "text",
        requiresSignUp: false,
        description: "Multi-functional text rewriter, instant summarizer, and automated homework helper designed for students.",
        url: "https://smodin.io/",
        tags: ["essay", "writing", "summary", "homework"]
    },
    {
        name: "Semantic Scholar",
        category: "text",
        requiresSignUp: false,
        description: "An AI-backed academic search engine designed to scan and analyze millions of scientific research papers.",
        url: "https://www.semanticscholar.org/",
        tags: ["research", "papers", "academic", "science"]
    },
    {
        name: "TinyWow",
        category: "text",
        requiresSignUp: false,
        description: "An incredible suite of AI writing, essay generation, and PDF tools. Completely free with no account required.",
        url: "https://tinywow.com/",
        tags: ["writer", "pdf", "essay", "tools"]
    },
    {
        name: "Copy.ai",
        category: "text",
        requiresSignUp: true,
        description: "Automated copywriting platform built for marketing teams. Generates high-converting emails, social posts, and ad copy.",
        url: "https://www.copy.ai/",
        tags: ["marketing", "copywriting", "seo", "ads", "emails"]
    },
    {
        name: "v0 by Vercel",
        category: "text",
        requiresSignUp: true,
        description: "Generative UI system by Vercel. Type code prompts to build production-ready React, Tailwind CSS, and HTML components instantly.",
        url: "https://v0.dev/",
        tags: ["coding", "frontend", "react", "tailwind", "developer"]
    },
    {
        name: "Blackbox AI",
        category: "text",
        requiresSignUp: false,
        description: "AI coding assistant designed for developers. Generates code and explains programming concepts instantly.",
        url: "https://www.blackbox.ai/",
        tags: ["coding", "developer", "programming"]
    },
    {
        name: "DeepL Translator",
        category: "text",
        requiresSignUp: false,
        description: "The world's most accurate neural AI translator. Translates documents and texts with human-like nuance without needing an account.",
        url: "https://www.deepl.com/translator",
        tags: ["translation", "language", "dictionary", "documents"]
    },
    {
        name: "Phind",
        category: "text",
        requiresSignUp: false,
        description: "An AI search engine built explicitly for developers. Paste error messages or coding questions to get instant fixes with references.",
        url: "https://www.phind.com/",
        tags: ["coding", "developer", "search", "programming", "errors"]
    },

    // ==========================================
    // --- IMAGE & DESIGN ---
    // ==========================================
    {
        name: "Remove.bg",
        category: "image",
        requiresSignUp: false,
        description: "Instantly isolate subjects and isolate backgrounds automatically in 5 seconds with zero configuration required.",
        url: "https://www.remove.bg/",
        tags: ["background", "editor", "photo", "transparent"]
    },
    {
        name: "Stable Diffusion Online",
        category: "image",
        requiresSignUp: false,
        description: "Generate high-fidelity, creative imagery directly from text prompts without any account setup or login walls.",
        url: "https://stablediffusionweb.com/",
        tags: ["image", "generator", "art", "stable diffusion"]
    },
    {
        name: "Midjourney",
        category: "image",
        requiresSignUp: true,
        description: "The gold standard for AI image generation. Produces ultra-realistic textures, complex cinematic lighting, and award-winning digital art.",
        url: "https://www.midjourney.com/",
        tags: ["art", "realistic", "generation", "cinematic", "premium"]
    },
    {
        name: "Leonardo AI",
        category: "image",
        requiresSignUp: true,
        description: "Professional AI image generator focused on game assets, concept art, and illustrations.",
        url: "https://leonardo.ai/",
        tags: ["art", "image", "game assets"]
    },
    {
        name: "Ideogram",
        category: "image",
        requiresSignUp: true,
        description: "Popular AI image generator known for accurately rendering text inside images.",
        url: "https://ideogram.ai/",
        tags: ["text in image", "poster", "design"]
    },
    {
        name: "Craiyon",
        category: "image",
        requiresSignUp: false,
        description: "The classic text-to-image playground. Input any unique concept and retrieve nine distinct prompt variations instantly.",
        url: "https://www.craiyon.com/",
        tags: ["image", "art", "generator", "free"]
    },
    {
        name: "Playground AI",
        category: "image",
        requiresSignUp: true,
        description: "Create and edit images using multiple AI image models in a simple interface.",
        url: "https://playground.com/",
        tags: ["image", "generator", "art"]
    },
    {
        name: "Canva AI",
        category: "image",
        requiresSignUp: true,
        description: "An extensive suite of design enhancements, automatic graphics generators, and presentation formatting tools.",
        url: "https://www.canva.com/",
        tags: ["design", "graphics", "presentation", "templates"]
    },
    {
        name: "Pixlr",
        category: "image",
        requiresSignUp: false,
        description: "A robust browser-based photo studio offering smart cropping, object layer tools, and automatic optimization.",
        url: "https://pixlr.com/",
        tags: ["photo", "editor", "background", "photoshop"]
    },
    {
        name: "Clipdrop",
        category: "image",
        requiresSignUp: false,
        description: "Collection of AI image tools including object removal, relighting, cleanup and upscaling.",
        url: "https://clipdrop.co/",
        tags: ["photo", "cleanup", "upscale"]
    },
    {
        name: "DeepAI",
        category: "image",
        requiresSignUp: false,
        description: "A quick and simple engine to transform descriptive sentences into visual art and render digital styling options.",
        url: "https://deepai.org/",
        tags: ["image", "generator", "art", "digital"]
    },
    {
        name: "Lexica Aperture",
        category: "image",
        requiresSignUp: false,
        description: "An AI art search engine and image generator. Scroll through millions of pre-made AI prompts or generate your own freely.",
        url: "https://lexica.art/",
        tags: ["art", "gallery", "prompts", "generator"]
    },
    {
        name: "Adobe Firefly",
        category: "image",
        requiresSignUp: true,
        description: "Adobe's enterprise-safe creative AI. Offers generative fill, vector recoloring, and high-end text effects directly in the browser.",
        url: "https://www.adobe.com/products/firefly.html",
        tags: ["adobe", "photoshop", "generative fill", "vector", "design"]
    },
    {
        name: "Vectorizer.AI",
        category: "image",
        requiresSignUp: true,
        description: "Converts pixel-based JPEG/PNG images into crisp, infinitely scalable SVG vectors automatically using powerful AI trace shapes.",
        url: "https://vectorizer.ai/",
        tags: ["svg", "vector", "logo", "designer", "hd"]
    },
    {
        name: "Upscale.media",
        category: "image",
        requiresSignUp: false,
        description: "Enhance and upscale low-resolution images up to 4x using smart AI interpolation. Fixes blurry patches instantly with no account.",
        url: "https://www.upscale.media/",
        tags: ["upscale", "hd", "enhance", "resolution", "photo"]
    },

    // ==========================================
    // --- AUDIO & VIDEO ---
    // ==========================================
    {
        name: "ElevenLabs",
        category: "audio",
        requiresSignUp: true,
        description: "Industry leader in hyper-realistic AI voice generation, voice cloning, and precise text-to-speech technology.",
        url: "https://elevenlabs.io/",
        tags: ["voice", "tts", "audio", "cloning", "speech"]
    },
    {
        name: "Murf AI",
        category: "audio",
        requiresSignUp: true,
        description: "Professional AI voice generator with realistic voices for videos, podcasts and presentations.",
        url: "https://murf.ai/",
        tags: ["voice", "tts", "audio"]
    },
    {
        name: "Vocal Remover",
        category: "audio",
        requiresSignUp: false,
        description: "Splits songs smoothly into high-fidelity isolated vocals and clean backing instrumental audio tracks.",
        url: "https://vocalremover.org/",
        tags: ["music", "vocals", "karaoke", "stems"]
    },
    {
        name: "Auphonic",
        category: "audio",
        requiresSignUp: false,
        description: "Automatically improves podcast and voice recordings using AI audio processing.",
        url: "https://auphonic.com/",
        tags: ["podcast", "audio", "voice"]
    },
    {
        name: "TurboScribe",
        category: "audio",
        requiresSignUp: false,
        description: "Blazing fast transcription turning files into paragraphs of script. Guest users receive limited free daily drops.",
        url: "https://turboscribe.ai/",
        tags: ["transcription", "audio", "video", "dictation"]
    },
    {
        name: "ScribeRip",
        category: "audio",
        requiresSignUp: false,
        description: "Upload short audio clips and generate instant transcripts. Built on lightweight web models for quick usage.",
        url: "https://scriberip.com/", 
        tags: ["transcribe", "audio", "voice", "text"]
    },
    {
        name: "Pika",
        category: "audio", 
        requiresSignUp: true,
        description: "Generate short AI videos from text prompts and images.",
        url: "https://pika.art/",
        tags: ["video", "animation", "generation"]
    },
    {
        name: "HeyGen",
        category: "audio", 
        requiresSignUp: true,
        description: "Create AI avatar videos with realistic talking presenters.",
        url: "https://www.heygen.com/",
        tags: ["avatar", "video", "presentation"]
    },
    {
        name: "Synthesia",
        category: "audio", 
        requiresSignUp: true,
        description: "Enterprise platform for creating AI-generated training and business videos.",
        url: "https://www.synthesia.io/",
        tags: ["video", "avatar", "business"]
    },
    {
        name: "VEED AI",
        category: "audio",
        requiresSignUp: true,
        description: "A full-scale video timeline suite packed with automated subtitle generators, transcription tools, and scene-cutting assets.",
        url: "https://www.veed.io/",
        tags: ["video", "subtitles", "editing", "timeline"]
    },
    {
        name: "Kapwing",
        category: "audio",
        requiresSignUp: true,
        description: "Collaborative, web-based software specializing in intelligent video captioning, layout resizing, and short-form assets.",
        url: "https://www.kapwing.com/",
        tags: ["video", "editing", "captions", "reels"]
    },
    {
        name: "Suno AI",
        category: "audio",
        requiresSignUp: true,
        description: "State-of-the-art AI music generator. Input a prompt describing a style and lyrics, and it produces radio-ready full songs.",
        url: "https://suno.com/",
        tags: ["music", "song", "generator", "lyrics", "audio"]
    },
    {
        name: "Runway Gen-3",
        category: "audio",
        requiresSignUp: true,
        description: "A breakthrough AI video generation model. Creates cinematic, high-definition video clips from text prompts or static images.",
        url: "https://runwayml.com/",
        tags: ["video", "animation", "cinematic", "generation", "hollywood"]
    },
    {
        name: "Luma Dream Machine",
        category: "audio",
        requiresSignUp: true,
        description: "Next-generation video model that renders highly realistic, physically accurate video shots based on written text.",
        url: "https://lumalabs.ai/dream-machine",
        tags: ["video", "3d", "generation", "realistic", "effects"]
    },
    {
        name: "Adobe Podcast Enhance",
        category: "audio",
        requiresSignUp: false,
        description: "Adobe's free microphone audio filter. Makes poor, echoey voice recordings sound like they were tracked in a professional studio.",
        url: "https://podcast.adobe.com/enhance",
        tags: ["audio", "voice", "podcast", "microphone", "clean"]
    }
];

// ==========================================
// --- LÓGICA DEL MOTOR DE FILTRADO ---
// ==========================================
const toolsGrid = document.getElementById('toolsGrid');
const searchInput = document.getElementById('searchInput');
const categoryButtons = document.querySelectorAll('.cat-btn');
const accessButtons = document.querySelectorAll('.acc-btn');
const noResults = document.getElementById('noResults');

let currentCategory = 'all';
let currentAccess = 'all';
let searchTerm = '';

function renderTools() {
    toolsGrid.innerHTML = '';
    
    // Convertir la búsqueda en palabras individuales (separadas por espacios)
    const searchWords = searchTerm.trim().split(/\s+/).filter(word => word.length > 0);

    const filteredTools = aiTools.filter(tool => {
        // 1. Filtrar por categoría
        const matchesCategory = currentCategory === 'all' || tool.category === currentCategory;
        
        // 2. Filtrar por tipo de registro
        let matchesAccess = true;
        if (currentAccess === 'no-signup') matchesAccess = tool.requiresSignUp === false;
        if (currentAccess === 'signup') matchesAccess = tool.requiresSignUp === true;

        // 3. NUEVO BUSCADOR INTELIGENTE: Cada palabra escrita debe estar en algún lado
        const matchesSearch = searchWords.every(word => {
            return tool.name.toLowerCase().includes(word) || 
                   tool.description.toLowerCase().includes(word) ||
                   tool.tags.some(tag => tag.toLowerCase().includes(word));
        });
        
        return matchesCategory && matchesAccess && matchesSearch;
    });

    // Mostrar u ocultar mensaje de "No Resultados"
    if (filteredTools.length === 0) {
        noResults.classList.remove('hidden');
    } else {
        noResults.classList.add('hidden');
        
        // Renderizar tarjetas
        filteredTools.forEach(tool => {
            const card = document.createElement('div');
            card.className = 'card';
            
            const accessBadgeClass = tool.requiresSignUp ? 'requires-signup' : 'no-signup';
            const accessBadgeText = tool.requiresSignUp ? '🔑 Login Required' : '⚡ No Sign-Up';

            card.innerHTML = `
                <div>
                    <div class="card-header">
                        <span class="badge category">${tool.category}</span>
                        <span class="badge ${accessBadgeClass}">${accessBadgeText}</span>
                    </div>
                    <h3>${tool.name}</h3>
                    <p>${tool.description}</p>
                </div>
                <a href="${tool.url}" target="_blank" class="visit-btn">Open Tool ➔</a>
            `;
            toolsGrid.appendChild(card);
        });
    }
}

// Escuchar buscador
searchInput.addEventListener('input', (e) => {
    searchTerm = e.target.value.toLowerCase();
    renderTools();
});

// Escuchar categorías
categoryButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        currentCategory = e.target.getAttribute('data-category');
        renderTools();
    });
});

// Escuchar tipos de acceso
accessButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        accessButtons.forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        currentAccess = e.target.getAttribute('data-access');
        renderTools();
    });
});

// Carga Inicial
renderTools();