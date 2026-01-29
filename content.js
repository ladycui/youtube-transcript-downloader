// Content script for YouTube Transcript Downloader
// Author: ladycui (https://github.com/ladycui)
// Adds download button inside transcript panel

(function () {
    'use strict';

    let inlineButton = null;

    // Create inline download button for transcript panel
    function createInlineButton() {
        if (inlineButton && document.body.contains(inlineButton)) return;

        const transcriptPanel = document.querySelector('ytd-transcript-search-panel-renderer');
        if (!transcriptPanel) return;

        const header = transcriptPanel.querySelector('#header') || transcriptPanel.querySelector('.header');
        if (!header) return;

        if (header.querySelector('#yt-transcript-inline-download-btn')) return;

        inlineButton = document.createElement('button');
        inlineButton.id = 'yt-transcript-inline-download-btn';
        inlineButton.innerHTML = '📥';
        inlineButton.title = 'Download Transcript';
        inlineButton.className = 'yt-transcript-inline-btn';

        inlineButton.addEventListener('click', handleDownload);

        header.style.position = 'relative';
        header.appendChild(inlineButton);
    }

    // Check if transcript panel is open
    function checkTranscriptPanel() {
        const segments = document.querySelectorAll('ytd-transcript-segment-renderer');
        if (segments.length > 0) {
            createInlineButton();
        }
    }

    // Handle download button click
    function handleDownload() {
        const segments = document.querySelectorAll('ytd-transcript-segment-renderer');

        if (segments.length === 0) {
            showNotification('No transcript found', 'error');
            return;
        }

        const transcriptData = [];
        segments.forEach((segment, index) => {
            const timestampEl = segment.querySelector('.segment-start-offset') || segment.querySelector('.segment-timestamp');
            const timestamp = timestampEl ? timestampEl.textContent.trim() : '';
            const textEl = segment.querySelector('.segment-text');
            const text = textEl ? textEl.textContent.trim() : '';

            if (text) {
                transcriptData.push({ timestamp, text });
            }
        });

        if (transcriptData.length === 0) {
            showNotification('Transcript is empty', 'error');
            return;
        }

        const videoTitle = document.querySelector('h1.ytd-video-primary-info-renderer, h1.style-scope.ytd-watch-metadata')?.textContent?.trim()
            || document.title.replace(' - YouTube', '');
        const safeTitle = videoTitle.replace(/[<>:"/\\|?*]/g, '_').substring(0, 100);

        const content = transcriptData.map(item => {
            return item.timestamp ? `[${item.timestamp}] ${item.text}` : item.text;
        }).join('\n');

        const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${safeTitle}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        showNotification(`✅ Downloaded ${transcriptData.length} segments`, 'success');
    }

    // Show notification
    function showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `yt-transcript-notification ${type}`;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('fade-out');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Initialize
    function init() {
        const observer = new MutationObserver(() => {
            checkTranscriptPanel();
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });

        setTimeout(checkTranscriptPanel, 1000);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
