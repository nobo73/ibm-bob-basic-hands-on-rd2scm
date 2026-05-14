// FAQデータ
const faqData = {
    categories: [
        {
            id: 'general',
            name: '一般',
            icon: '📋',
            questions: [
                {
                    id: 'q1',
                    question: 'Bobとは何ですか？',
                    answer: 'Bobは、コードの記述、既存コードのリファクタリング、さまざまなタスクの実行を支援するAI搭載のコーディングコンパニオンです。Bobの機能は、カスタムモードや指示によって拡張できます。',
                    tags: ['基本', '概要']
                },
                {
                    id: 'q2',
                    question: 'Bobはどのように動作しますか？',
                    answer: 'Bobは大規模言語モデル（LLM）を使用して、あなたのリクエストを理解し、それをアクションに変換します。Bobができること：<ul><li>プロジェクト内のファイルの読み書き</li><li>ターミナルでのコマンド実行</li><li>インターネットの閲覧（有効な場合）</li><li>Model Context Protocol（MCP）を介した外部ツールの使用</li></ul>チャットインターフェースを通じてBobとやり取りし、指示を提供し、提案されたアクションをレビュー/承認します。',
                    tags: ['基本', '仕組み']
                },
                {
                    id: 'q3',
                    question: 'Bobは何ができますか？',
                    answer: 'Bobは以下を含むさまざまなコーディングタスクを支援できます：<ul><li>自然言語の説明からコードを生成</li><li>既存コードのリファクタリング</li><li>バグの修正</li><li>ドキュメントの作成</li><li>コードの説明</li><li>コードベースに関する質問への回答</li><li>反復的なタスクの自動化</li><li>新しいファイルやプロジェクトの作成</li></ul>',
                    tags: ['機能', '概要']
                },
                {
                    id: 'q4',
                    question: 'Bobで処理してはいけないデータ型はありますか？',
                    answer: '以下のデータ型はBobで処理しないでください：<ul><li>SPI（機密個人情報）</li><li>個人健康情報（PHI）</li><li>輸出規制対象（ITAR、APPなど）</li><li>規制対象の金融データ（銀行番号、PAN、非公開の金融データ）</li></ul>',
                    tags: ['セキュリティ', '制限']
                },
                {
                    id: 'q5',
                    question: 'Bobを使用するリスクは何ですか？',
                    answer: 'Bobは強力なツールですが、責任を持って使用することが重要です。以下の点に注意してください：<ul><li><strong>Bobは間違いを犯す可能性があります。</strong> 承認する前に、Bobが提案した変更を必ず慎重にレビューしてください。</li><li><strong>Bobはコマンドを実行できます。</strong> 特に自動承認を使用している場合は、Bobにコマンドの実行を依頼する際は注意してください。</li></ul>',
                    tags: ['注意事項', 'セキュリティ']
                }
            ]
        },
        {
            id: 'usage',
            name: '使用方法',
            icon: '💡',
            questions: [
                {
                    id: 'q6',
                    question: '新しいタスクを開始するにはどうすればよいですか？',
                    answer: 'Bobパネルを開き、チャットボックスにタスクを入力します。Bobに何をしてほしいかを明確かつ具体的に伝えてください。',
                    tags: ['基本操作', '開始']
                },
                {
                    id: 'q7',
                    question: 'モードを切り替えるにはどうすればよいですか？',
                    answer: 'チャット入力エリアのドロップダウンメニューを使用して別のモードを選択するか、<code>/</code>コマンドを使用して特定のモードに切り替えます。',
                    tags: ['モード', '操作']
                },
                {
                    id: 'q8',
                    question: 'ツールとは何ですか？どのように使用しますか？',
                    answer: 'ツールは、Bobがシステムとやり取りする方法です。Bobは自動的に適切なツールを選択して使用し、タスクを完了します。ツールを直接呼び出す必要はありません。各ツールの使用について、承認または拒否を求められます。',
                    tags: ['ツール', '機能']
                },
                {
                    id: 'q9',
                    question: 'コンテキストメンションとは何ですか？',
                    answer: 'コンテキストメンションは、ファイル、フォルダ、問題など、プロジェクトに関する特定の情報をBobに提供する方法です。<code>@</code>記号の後に言及したい項目を続けます（例：<code>@/src/file.ts</code>、<code>@problems</code>）。',
                    tags: ['コンテキスト', '機能']
                },
                {
                    id: 'q10',
                    question: 'Bobはターミナルでコマンドを実行できますか？',
                    answer: 'はい、Bobはコマンドを実行できます。コマンドの自動承認を有効にしていない限り、各コマンドの承認を求められます。コマンドの自動承認には十分注意してください。',
                    tags: ['コマンド', '実行']
                },
                {
                    id: 'q11',
                    question: 'Bobにフィードバックを提供するにはどうすればよいですか？',
                    answer: 'Bobが提案したアクションを承認または拒否することでフィードバックを提供できます。フィードバックフィールドを使用して追加のフィードバックを提供することもできます。',
                    tags: ['フィードバック', '操作']
                },
                {
                    id: 'q12',
                    question: 'Bobの動作をカスタマイズできますか？',
                    answer: 'はい、Bobはいくつかの方法でカスタマイズできます：<ul><li><strong>カスタム指示</strong>: すべてのモードに適用される一般的な指示、またはモード固有の指示を提供</li><li><strong>カスタムモード</strong>: カスタマイズされたプロンプトといくつかのツール権限を持つ独自のモードを作成</li><li><strong>Bobルール</strong>: プロジェクトのルートにある<code>.bob/rules/</code>フォルダにマークダウンルールファイルを作成して追加のガイドラインを提供</li><li><strong>設定</strong>: 自動承認、差分編集など、さまざまな設定を調整</li></ul>',
                    tags: ['カスタマイズ', '設定']
                },
                {
                    id: 'q13',
                    question: 'Bobには自動承認設定がありますか？',
                    answer: 'はい、Bobには有効にするとアクションを自動的に承認するいくつかの設定があります。',
                    tags: ['設定', '自動承認']
                }
            ]
        },
        {
            id: 'advanced',
            name: '高度な機能',
            icon: '🚀',
            questions: [
                {
                    id: 'q14',
                    question: 'MCP（Model Context Protocol）とは何ですか？',
                    answer: 'MCPは、Bobが外部サーバーと通信できるようにするプロトコルで、カスタムツールやリソースで機能を拡張します。',
                    tags: ['MCP', '高度']
                },
                {
                    id: 'q15',
                    question: '独自のMCPサーバーを作成できますか？',
                    answer: 'はい、独自のMCPサーバーを作成して、Bobにカスタム機能を追加できます。',
                    tags: ['MCP', 'カスタマイズ']
                }
            ]
        },
        {
            id: 'troubleshooting',
            name: 'トラブルシューティング',
            icon: '🔧',
            questions: [
                {
                    id: 'q16',
                    question: 'Bobが応答しません。どうすればよいですか？',
                    answer: '以下を確認してください：<ul><li>APIキーが正しく、有効期限が切れていないことを確認</li><li>インターネット接続を確認</li><li>VS Codeを再起動してみる</li></ul>',
                    tags: ['トラブル', '解決']
                },
                {
                    id: 'q17',
                    question: 'Bobが望まない変更を加えました。元に戻すにはどうすればよいですか？',
                    answer: 'BobはVS Codeの組み込みファイル編集機能を使用します。標準の「元に戻す」コマンド（Ctrl/Cmd + Z）を使用して変更を元に戻すことができます。チェックポイントを使用してファイルに加えられた変更を元に戻すこともできます。',
                    tags: ['元に戻す', '操作']
                }
            ]
        }
    ]
};

// グローバル変数
let currentCategory = 'all';
let currentSearchQuery = '';

// DOM要素
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearch');
const faqContainer = document.getElementById('faqContainer');
const noResults = document.getElementById('noResults');
const searchTerm = document.getElementById('searchTerm');
const categoryButtons = document.querySelectorAll('.category-item');
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
const themeToggle = document.getElementById('themeToggle');

// 初期化
document.addEventListener('DOMContentLoaded', () => {
    renderFAQ();
    setupEventListeners();
    updateCategoryBadges();
    initializeTheme();
});

// イベントリスナーの設定
function setupEventListeners() {
    // 検索機能
    searchInput.addEventListener('input', handleSearch);
    clearSearchBtn.addEventListener('click', clearSearch);
    
    // Escキーで検索クリア
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            clearSearch();
        }
    });

    // カテゴリフィルター
    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            const category = button.dataset.category;
            handleCategoryChange(category);
        });
    });

    // ハンバーガーメニュー（モバイル）
    menuToggle.addEventListener('click', toggleMenu);

    // テーマ切り替え
    themeToggle.addEventListener('click', toggleTheme);

    // サイドバー外クリックで閉じる（モバイル）
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 767) {
            if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
                sidebar.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        }
    });
}

// FAQ表示
function renderFAQ() {
    const filteredData = getFilteredData();
    
    if (filteredData.length === 0 || filteredData.every(cat => cat.questions.length === 0)) {
        showNoResults();
        return;
    }

    hideNoResults();
    faqContainer.innerHTML = '';

    filteredData.forEach(category => {
        if (category.questions.length === 0) return;

        const categorySection = document.createElement('div');
        categorySection.className = 'faq-category';
        categorySection.innerHTML = `
            <h2 class="category-title">${category.icon} ${category.name}</h2>
        `;

        category.questions.forEach(question => {
            const faqItem = createFAQItem(question);
            categorySection.appendChild(faqItem);
        });

        faqContainer.appendChild(categorySection);
    });

    // アコーディオンイベントリスナーを追加
    setupAccordionListeners();
}

// FAQ項目の作成
function createFAQItem(question) {
    const item = document.createElement('article');
    item.className = 'faq-item';
    item.setAttribute('data-question-id', question.id);

    const highlightedQuestion = highlightText(question.question, currentSearchQuery);
    const highlightedAnswer = highlightText(question.answer, currentSearchQuery);

    const tagsHTML = question.tags && question.tags.length > 0
        ? `<div class="faq-tags">${question.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}</div>`
        : '';

    item.innerHTML = `
        <button class="faq-question" aria-expanded="false">
            <span class="question-text">${highlightedQuestion}</span>
            <span class="question-icon">▼</span>
        </button>
        <div class="faq-answer">
            <div class="answer-content">
                ${highlightedAnswer}
                ${tagsHTML}
            </div>
        </div>
    `;

    return item;
}

// アコーディオンリスナーの設定
function setupAccordionListeners() {
    const questions = document.querySelectorAll('.faq-question');
    questions.forEach(question => {
        question.addEventListener('click', toggleAccordion);
        
        // キーボード操作
        question.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleAccordion.call(question);
            }
        });
    });
}

// アコーディオンの開閉
function toggleAccordion() {
    const faqItem = this.closest('.faq-item');
    const isActive = faqItem.classList.contains('active');
    
    faqItem.classList.toggle('active');
    this.setAttribute('aria-expanded', !isActive);
}

// 検索処理
function handleSearch(e) {
    currentSearchQuery = e.target.value.trim();
    
    if (currentSearchQuery) {
        clearSearchBtn.style.display = 'block';
    } else {
        clearSearchBtn.style.display = 'none';
    }

    renderFAQ();
}

// 検索クリア
function clearSearch() {
    searchInput.value = '';
    currentSearchQuery = '';
    clearSearchBtn.style.display = 'none';
    searchInput.focus();
    renderFAQ();
}

// カテゴリ変更
function handleCategoryChange(category) {
    currentCategory = category;
    
    // アクティブ状態の更新
    categoryButtons.forEach(button => {
        if (button.dataset.category === category) {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    });

    // モバイルでメニューを閉じる
    if (window.innerWidth <= 767) {
        sidebar.classList.remove('active');
        menuToggle.classList.remove('active');
    }

    renderFAQ();
}

// フィルタリングされたデータの取得
function getFilteredData() {
    let data = faqData.categories;

    // カテゴリフィルター
    if (currentCategory !== 'all') {
        data = data.filter(cat => cat.id === currentCategory);
    }

    // 検索フィルター
    if (currentSearchQuery) {
        data = data.map(category => ({
            ...category,
            questions: category.questions.filter(q =>
                q.question.toLowerCase().includes(currentSearchQuery.toLowerCase()) ||
                q.answer.toLowerCase().includes(currentSearchQuery.toLowerCase()) ||
                (q.tags && q.tags.some(tag => tag.toLowerCase().includes(currentSearchQuery.toLowerCase())))
            )
        }));
    }

    return data;
}

// テキストのハイライト
function highlightText(text, query) {
    if (!query) return text;

    const regex = new RegExp(`(${escapeRegex(query)})`, 'gi');
    return text.replace(regex, '<span class="highlight">$1</span>');
}

// 正規表現のエスケープ
function escapeRegex(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// 検索結果なしの表示
function showNoResults() {
    faqContainer.innerHTML = '';
    noResults.style.display = 'block';
    searchTerm.textContent = currentSearchQuery;
}

// 検索結果なしを非表示
function hideNoResults() {
    noResults.style.display = 'none';
}

// カテゴリバッジの更新
function updateCategoryBadges() {
    const allCount = faqData.categories.reduce((sum, cat) => sum + cat.questions.length, 0);
    document.getElementById('badge-all').textContent = allCount;

    faqData.categories.forEach(category => {
        const badge = document.getElementById(`badge-${category.id}`);
        if (badge) {
            badge.textContent = category.questions.length;
        }
    });
}

// ハンバーガーメニューの開閉
function toggleMenu() {
    sidebar.classList.toggle('active');
    menuToggle.classList.toggle('active');
}

// ウィンドウリサイズ時の処理
window.addEventListener('resize', () => {
    if (window.innerWidth > 767) {
        sidebar.classList.remove('active');
        menuToggle.classList.remove('active');
    }
});

// テーマ初期化
function initializeTheme() {
    // ローカルストレージからテーマ設定を読み込む
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // 保存されたテーマがあればそれを使用、なければシステム設定に従う
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.body.classList.add('dark-theme');
        updateThemeIcon(true);
    } else {
        updateThemeIcon(false);
    }
}

// テーマ切り替え
function toggleTheme() {
    const isDark = document.body.classList.toggle('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateThemeIcon(isDark);
}

// テーマアイコン更新
function updateThemeIcon(isDark) {
    const themeIcon = themeToggle.querySelector('.theme-icon');
    themeIcon.textContent = isDark ? '🌙' : '☀️';
}

// システムのカラースキーム変更を監視
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    // ユーザーが手動でテーマを設定していない場合のみ自動変更
    if (!localStorage.getItem('theme')) {
        if (e.matches) {
            document.body.classList.add('dark-theme');
            updateThemeIcon(true);
        } else {
            document.body.classList.remove('dark-theme');
            updateThemeIcon(false);
        }
    }
});

// Made with Bob
