// YouTube Transcript Downloader - Popup Script
// Author: ladycui (https://github.com/ladycui)

// Internationalization translations
const i18n = {
    en: {
        title: 'Transcript Downloader',
        detecting: 'Detecting...',
        loading: 'Loading transcript...',
        loaded: 'Loaded {count} segments',
        noTranscript: 'No transcript available for this video',
        timeout: 'Loading timeout, please refresh and try again',
        notYouTube: 'Please open a YouTube video page',
        accessError: 'Cannot access page',
        format: 'Download format:',
        formatTxt: 'Plain Text (.txt)',
        formatSrt: 'SRT Subtitle (.srt)',
        formatJson: 'JSON (.json)',
        includeTimestamps: 'Include timestamps',
        download: 'Download Transcript',
        downloading: 'Downloading...',
        downloadSuccess: '✅ Downloaded {count} segments',
        downloadError: 'Download failed',
        instructionsTitle: 'How to use:',
        step1: 'Open a YouTube video page',
        step2: 'Click this extension icon',
        step3: 'Wait for transcript to load',
        step4: 'Click download button'
    },
    zh: {
        title: '字幕下载器',
        detecting: '正在检测...',
        loading: '正在加载字幕...',
        loaded: '已加载 {count} 条字幕',
        noTranscript: '此视频无字幕可用',
        timeout: '加载超时，请刷新页面重试',
        notYouTube: '请在YouTube视频页面使用',
        accessError: '无法访问页面',
        format: '下载格式:',
        formatTxt: '纯文本 (.txt)',
        formatSrt: 'SRT字幕 (.srt)',
        formatJson: 'JSON (.json)',
        includeTimestamps: '包含时间戳',
        download: '下载字幕',
        downloading: '下载中...',
        downloadSuccess: '✅ 已下载 {count} 条字幕',
        downloadError: '下载失败',
        instructionsTitle: '使用说明:',
        step1: '打开YouTube视频页面',
        step2: '点击此扩展图标',
        step3: '等待字幕加载完成',
        step4: '点击下载按钮'
    },
    es: {
        title: 'Descargador de Transcripciones',
        detecting: 'Detectando...',
        loading: 'Cargando transcripción...',
        loaded: 'Cargados {count} segmentos',
        noTranscript: 'No hay transcripción disponible',
        timeout: 'Tiempo de espera agotado',
        notYouTube: 'Abre una página de video de YouTube',
        accessError: 'No se puede acceder a la página',
        format: 'Formato de descarga:',
        formatTxt: 'Texto plano (.txt)',
        formatSrt: 'Subtítulo SRT (.srt)',
        formatJson: 'JSON (.json)',
        includeTimestamps: 'Incluir marcas de tiempo',
        download: 'Descargar Transcripción',
        downloading: 'Descargando...',
        downloadSuccess: '✅ Descargados {count} segmentos',
        downloadError: 'Error de descarga',
        instructionsTitle: 'Cómo usar:',
        step1: 'Abre un video de YouTube',
        step2: 'Haz clic en este icono',
        step3: 'Espera a que cargue',
        step4: 'Haz clic en descargar'
    },
    fr: {
        title: 'Téléchargeur de Transcriptions',
        detecting: 'Détection...',
        loading: 'Chargement...',
        loaded: '{count} segments chargés',
        noTranscript: 'Pas de transcription disponible',
        timeout: 'Délai d\'attente dépassé',
        notYouTube: 'Ouvrez une page vidéo YouTube',
        accessError: 'Impossible d\'accéder à la page',
        format: 'Format de téléchargement:',
        formatTxt: 'Texte brut (.txt)',
        formatSrt: 'Sous-titre SRT (.srt)',
        formatJson: 'JSON (.json)',
        includeTimestamps: 'Inclure les horodatages',
        download: 'Télécharger',
        downloading: 'Téléchargement...',
        downloadSuccess: '✅ {count} segments téléchargés',
        downloadError: 'Échec du téléchargement',
        instructionsTitle: 'Comment utiliser:',
        step1: 'Ouvrez une vidéo YouTube',
        step2: 'Cliquez sur cette icône',
        step3: 'Attendez le chargement',
        step4: 'Cliquez sur télécharger'
    },
    de: {
        title: 'Transkript-Downloader',
        detecting: 'Erkennung...',
        loading: 'Laden...',
        loaded: '{count} Segmente geladen',
        noTranscript: 'Kein Transkript verfügbar',
        timeout: 'Zeitüberschreitung',
        notYouTube: 'Öffne eine YouTube-Videoseite',
        accessError: 'Zugriff nicht möglich',
        format: 'Download-Format:',
        formatTxt: 'Klartext (.txt)',
        formatSrt: 'SRT-Untertitel (.srt)',
        formatJson: 'JSON (.json)',
        includeTimestamps: 'Zeitstempel einschließen',
        download: 'Transkript herunterladen',
        downloading: 'Herunterladen...',
        downloadSuccess: '✅ {count} Segmente heruntergeladen',
        downloadError: 'Download fehlgeschlagen',
        instructionsTitle: 'Anleitung:',
        step1: 'Öffne ein YouTube-Video',
        step2: 'Klicke auf dieses Symbol',
        step3: 'Warte auf das Laden',
        step4: 'Klicke auf Herunterladen'
    },
    ja: {
        title: '字幕ダウンローダー',
        detecting: '検出中...',
        loading: '読み込み中...',
        loaded: '{count}件の字幕を読み込みました',
        noTranscript: '字幕が利用できません',
        timeout: 'タイムアウト',
        notYouTube: 'YouTubeの動画ページを開いてください',
        accessError: 'ページにアクセスできません',
        format: 'ダウンロード形式:',
        formatTxt: 'プレーンテキスト (.txt)',
        formatSrt: 'SRT字幕 (.srt)',
        formatJson: 'JSON (.json)',
        includeTimestamps: 'タイムスタンプを含める',
        download: '字幕をダウンロード',
        downloading: 'ダウンロード中...',
        downloadSuccess: '✅ {count}件ダウンロードしました',
        downloadError: 'ダウンロードに失敗しました',
        instructionsTitle: '使い方:',
        step1: 'YouTube動画を開く',
        step2: 'この拡張機能をクリック',
        step3: '読み込みを待つ',
        step4: 'ダウンロードをクリック'
    },
    ko: {
        title: '자막 다운로더',
        detecting: '감지 중...',
        loading: '로딩 중...',
        loaded: '{count}개 세그먼트 로드됨',
        noTranscript: '사용 가능한 자막이 없습니다',
        timeout: '시간 초과',
        notYouTube: 'YouTube 동영상 페이지를 열어주세요',
        accessError: '페이지에 접근할 수 없습니다',
        format: '다운로드 형식:',
        formatTxt: '일반 텍스트 (.txt)',
        formatSrt: 'SRT 자막 (.srt)',
        formatJson: 'JSON (.json)',
        includeTimestamps: '타임스탬프 포함',
        download: '자막 다운로드',
        downloading: '다운로드 중...',
        downloadSuccess: '✅ {count}개 다운로드됨',
        downloadError: '다운로드 실패',
        instructionsTitle: '사용 방법:',
        step1: 'YouTube 동영상 열기',
        step2: '이 확장 프로그램 클릭',
        step3: '로딩 대기',
        step4: '다운로드 클릭'
    },
    pt: {
        title: 'Baixador de Transcrições',
        detecting: 'Detectando...',
        loading: 'Carregando...',
        loaded: '{count} segmentos carregados',
        noTranscript: 'Transcrição não disponível',
        timeout: 'Tempo esgotado',
        notYouTube: 'Abra uma página de vídeo do YouTube',
        accessError: 'Não foi possível acessar a página',
        format: 'Formato de download:',
        formatTxt: 'Texto simples (.txt)',
        formatSrt: 'Legenda SRT (.srt)',
        formatJson: 'JSON (.json)',
        includeTimestamps: 'Incluir marcas de tempo',
        download: 'Baixar Transcrição',
        downloading: 'Baixando...',
        downloadSuccess: '✅ {count} segmentos baixados',
        downloadError: 'Erro no download',
        instructionsTitle: 'Como usar:',
        step1: 'Abra um vídeo do YouTube',
        step2: 'Clique neste ícone',
        step3: 'Aguarde o carregamento',
        step4: 'Clique em baixar'
    },
    ru: {
        title: 'Загрузчик транскриптов',
        detecting: 'Обнаружение...',
        loading: 'Загрузка...',
        loaded: 'Загружено {count} сегментов',
        noTranscript: 'Транскрипт недоступен',
        timeout: 'Время ожидания истекло',
        notYouTube: 'Откройте страницу видео YouTube',
        accessError: 'Нет доступа к странице',
        format: 'Формат загрузки:',
        formatTxt: 'Текст (.txt)',
        formatSrt: 'Субтитры SRT (.srt)',
        formatJson: 'JSON (.json)',
        includeTimestamps: 'Включить метки времени',
        download: 'Скачать транскрипт',
        downloading: 'Загрузка...',
        downloadSuccess: '✅ Загружено {count} сегментов',
        downloadError: 'Ошибка загрузки',
        instructionsTitle: 'Как использовать:',
        step1: 'Откройте видео YouTube',
        step2: 'Нажмите на этот значок',
        step3: 'Дождитесь загрузки',
        step4: 'Нажмите скачать'
    },
    ar: {
        title: 'تحميل النص',
        detecting: 'جارٍ الكشف...',
        loading: 'جارٍ التحميل...',
        loaded: 'تم تحميل {count} مقطع',
        noTranscript: 'لا يتوفر نص',
        timeout: 'انتهت المهلة',
        notYouTube: 'افتح صفحة فيديو يوتيوب',
        accessError: 'تعذر الوصول للصفحة',
        format: 'صيغة التحميل:',
        formatTxt: 'نص عادي (.txt)',
        formatSrt: 'ترجمة SRT (.srt)',
        formatJson: 'JSON (.json)',
        includeTimestamps: 'تضمين الطوابع الزمنية',
        download: 'تحميل النص',
        downloading: 'جارٍ التحميل...',
        downloadSuccess: '✅ تم تحميل {count} مقطع',
        downloadError: 'فشل التحميل',
        instructionsTitle: 'طريقة الاستخدام:',
        step1: 'افتح فيديو يوتيوب',
        step2: 'انقر على هذه الأيقونة',
        step3: 'انتظر التحميل',
        step4: 'انقر على تحميل'
    }
};

let currentLang = 'en';

function t(key, params = {}) {
    let text = i18n[currentLang]?.[key] || i18n.en[key] || key;
    Object.keys(params).forEach(param => {
        text = text.replace(`{${param}}`, params[param]);
    });
    return text;
}

function updateUI() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (el.tagName === 'OPTION') {
            el.textContent = t(key);
        } else {
            el.textContent = t(key);
        }
    });
}

document.addEventListener('DOMContentLoaded', async () => {
    const statusEl = document.getElementById('status');
    const statusIcon = statusEl.querySelector('.status-icon');
    const statusText = statusEl.querySelector('.status-text');
    const downloadBtn = document.getElementById('downloadBtn');
    const formatSelect = document.getElementById('format');
    const includeTimestamps = document.getElementById('includeTimestamps');
    const langSelect = document.getElementById('langSelect');
    const messageEl = document.getElementById('message');

    // Load saved language preference
    const prefs = await chrome.storage.sync.get(['language']);
    currentLang = prefs.language || 'en';
    langSelect.value = currentLang;
    updateUI();

    // Language change handler
    langSelect.addEventListener('change', async () => {
        currentLang = langSelect.value;
        await chrome.storage.sync.set({ language: currentLang });
        updateUI();
    });

    // Check if we're on a YouTube video page
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    if (!tab.url || !tab.url.includes('youtube.com/watch')) {
        setStatus('error', '❌', t('notYouTube'));
        return;
    }

    // Auto-detect and auto-open transcript
    setStatus('loading', '⏳', t('detecting'));

    try {
        // First check if transcript is already open
        let result = await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            func: checkTranscriptAvailable
        });

        if (result[0].result) {
            setStatus('success', '✅', t('loaded', { count: result[0].result }));
            downloadBtn.disabled = false;
        } else {
            // Try to auto-open transcript panel
            setStatus('loading', '⏳', t('loading'));

            const openResult = await chrome.scripting.executeScript({
                target: { tabId: tab.id },
                func: autoOpenTranscript
            });

            if (openResult[0].result.clicked) {
                // Wait for transcript to load with polling
                let attempts = 0;
                const maxAttempts = 10;

                const pollInterval = setInterval(async () => {
                    attempts++;

                    const checkResult = await chrome.scripting.executeScript({
                        target: { tabId: tab.id },
                        func: checkTranscriptAvailable
                    });

                    if (checkResult[0].result) {
                        clearInterval(pollInterval);
                        setStatus('success', '✅', t('loaded', { count: checkResult[0].result }));
                        downloadBtn.disabled = false;
                    } else if (attempts >= maxAttempts) {
                        clearInterval(pollInterval);
                        setStatus('error', '⚠️', t('timeout'));
                    }
                }, 500);
            } else {
                setStatus('error', '⚠️', t('noTranscript'));
            }
        }
    } catch (error) {
        setStatus('error', '❌', t('accessError'));
        console.error(error);
    }

    // Download button click handler
    downloadBtn.addEventListener('click', async () => {
        downloadBtn.disabled = true;
        downloadBtn.querySelector('.btn-text').textContent = t('downloading');

        try {
            const format = formatSelect.value;
            const withTimestamps = includeTimestamps.checked;

            const result = await chrome.scripting.executeScript({
                target: { tabId: tab.id },
                func: extractTranscript,
                args: [format, withTimestamps]
            });

            if (result[0].result.success) {
                showMessage('success', t('downloadSuccess', { count: result[0].result.count }));
            } else {
                showMessage('error', result[0].result.error || t('downloadError'));
            }
        } catch (error) {
            showMessage('error', t('downloadError') + ': ' + error.message);
            console.error(error);
        } finally {
            downloadBtn.disabled = false;
            downloadBtn.querySelector('.btn-text').textContent = t('download');
        }
    });

    function setStatus(type, icon, text) {
        statusEl.className = 'status ' + type;
        statusIcon.textContent = icon;
        statusText.textContent = text;
    }

    function showMessage(type, text) {
        messageEl.className = 'message show ' + type;
        messageEl.textContent = text;
        setTimeout(() => {
            messageEl.className = 'message';
        }, 5000);
    }
});

// Function to check if transcript is available (runs in page context)
function checkTranscriptAvailable() {
    const selectors = [
        'ytd-transcript-search-panel-renderer ytd-transcript-segment-renderer',
        'ytd-transcript-segment-renderer',
        'ytd-transcript-segment-list-renderer ytd-transcript-segment-renderer'
    ];

    for (const selector of selectors) {
        const segments = document.querySelectorAll(selector);
        if (segments.length > 0) {
            return segments.length;
        }
    }

    return null;
}

// Function to auto-open transcript panel (runs in page context)
function autoOpenTranscript() {
    try {
        // First, check if we need to expand the description
        const moreButton = document.querySelector('tp-yt-paper-button#expand, #expand, #description-inline-expander tp-yt-paper-button');
        if (moreButton && moreButton.offsetParent !== null) {
            moreButton.click();
        }

        // Method 1: Look in the transcript section specifically
        const transcriptSection = document.querySelector('ytd-video-description-transcript-section-renderer');
        if (transcriptSection) {
            const sectionBtn = transcriptSection.querySelector('button');
            if (sectionBtn) {
                sectionBtn.click();
                return { clicked: true };
            }
        }

        // Method 2: Search all buttons by text content
        const allButtons = document.querySelectorAll('button, ytd-button-renderer, tp-yt-paper-button');
        const matchingButtons = [];
        for (const btn of allButtons) {
            const text = (btn.textContent || '').toLowerCase();
            const ariaLabel = (btn.getAttribute('aria-label') || '').toLowerCase();

            if (text.includes('transcript') || text.includes('转录') ||
                text.includes('show transcript') || text.includes('显示转录稿') ||
                ariaLabel.includes('transcript') || ariaLabel.includes('转录')) {
                matchingButtons.push(btn);
            }
        }

        if (matchingButtons.length > 0) {
            matchingButtons[0].click();
            return { clicked: true };
        }

        return { clicked: false };
    } catch (error) {
        return { clicked: false };
    }
}

// Function to extract transcript (runs in page context)
function extractTranscript(format, withTimestamps) {
    function formatAsText(data, withTimestamps) {
        return data.map(item => {
            if (withTimestamps && item.timestamp) {
                return `[${item.timestamp}] ${item.text}`;
            }
            return item.text;
        }).join('\n');
    }

    function parseTimestamp(timestamp) {
        if (!timestamp) return 0;
        const parts = timestamp.split(':').map(Number);
        if (parts.length === 3) {
            return parts[0] * 3600 + parts[1] * 60 + parts[2];
        } else if (parts.length === 2) {
            return parts[0] * 60 + parts[1];
        }
        return 0;
    }

    function formatSRTTime(seconds) {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = Math.floor(seconds % 60);
        const ms = Math.floor((seconds % 1) * 1000);
        return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')},${String(ms).padStart(3, '0')}`;
    }

    function formatAsSRT(data) {
        return data.map((item, index) => {
            const startTime = parseTimestamp(item.timestamp);
            const nextItem = data[index + 1];
            const endTime = nextItem ? parseTimestamp(nextItem.timestamp) : startTime + 3;
            return `${item.index}\n${formatSRTTime(startTime)} --> ${formatSRTTime(endTime)}\n${item.text}\n`;
        }).join('\n');
    }

    try {
        const selectors = [
            'ytd-transcript-search-panel-renderer ytd-transcript-segment-renderer',
            'ytd-transcript-segment-renderer',
            'ytd-transcript-segment-list-renderer ytd-transcript-segment-renderer'
        ];

        let segments = [];
        for (const selector of selectors) {
            segments = document.querySelectorAll(selector);
            if (segments.length > 0) break;
        }

        if (segments.length === 0) {
            return { success: false, error: 'No transcript found' };
        }

        const transcriptData = [];
        segments.forEach((segment, index) => {
            const timestampEl = segment.querySelector('.segment-start-offset') || segment.querySelector('.segment-timestamp');
            const timestamp = timestampEl ? timestampEl.textContent.trim() : '';
            const textEl = segment.querySelector('.segment-text');
            const text = textEl ? textEl.textContent.trim() : '';

            if (text) {
                transcriptData.push({
                    index: index + 1,
                    timestamp: timestamp,
                    text: text
                });
            }
        });

        if (transcriptData.length === 0) {
            return { success: false, error: 'Transcript is empty' };
        }

        const videoTitle = document.querySelector('h1.ytd-video-primary-info-renderer, h1.style-scope.ytd-watch-metadata')?.textContent?.trim()
            || document.title.replace(' - YouTube', '');
        const safeTitle = videoTitle.replace(/[<>:"/\\|?*]/g, '_').substring(0, 100);

        let content, filename, mimeType;

        switch (format) {
            case 'srt':
                content = formatAsSRT(transcriptData);
                filename = `${safeTitle}.srt`;
                mimeType = 'text/srt';
                break;
            case 'json':
                content = JSON.stringify(transcriptData, null, 2);
                filename = `${safeTitle}.json`;
                mimeType = 'application/json';
                break;
            case 'txt':
            default:
                content = formatAsText(transcriptData, withTimestamps);
                filename = `${safeTitle}.txt`;
                mimeType = 'text/plain';
                break;
        }

        const blob = new Blob([content], { type: `${mimeType};charset=utf-8` });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        return { success: true, count: transcriptData.length };
    } catch (error) {
        return { success: false, error: error.message };
    }
}
