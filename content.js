// Content script for YouTube Transcript Downloader
// This script runs on YouTube pages and can add a floating download button

(function () {
    'use strict';

    let downloadButton = null;

    // Create floating download button
    function createFloatingButton() {
        if (downloadButton) return;

        downloadButton = document.createElement('button');
        downloadButton.id = 'yt-transcript-download-btn';
        downloadButton.innerHTML = '📥 下载字幕';
        downloadButton.title = '下载当前视频字幕';

        downloadButton.addEventListener('click', handleDownload);

        // Initially hidden
        downloadButton.style.display = 'none';
        document.body.appendChild(downloadButton);
    }

    // Check if transcript panel is open and update button visibility
    function checkTranscriptPanel() {
        const transcriptPanel = document.querySelector(
            'ytd-engagement-panel-section-list-renderer[target-id="engagement-panel-searchable-transcript"]'
        );

        const segments = document.querySelectorAll('ytd-transcript-segment-renderer');

        if (transcriptPanel && segments.length > 0) {
            if (downloadButton) {
                downloadButton.style.display = 'flex';
            }
        } else {
            if (downloadButton) {
                downloadButton.style.display = 'none';
            }
        }
    }

    // Handle download button click
    function handleDownload() {
        const segments = document.querySelectorAll('ytd-transcript-segment-renderer');

        if (segments.length === 0) {
            showNotification('未找到字幕内容', 'error');
            return;
        }

        // Extract transcript data
        const transcriptData = [];
        segments.forEach((segment, index) => {
            const timestampEl = segment.querySelector('.segment-timestamp');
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
            showNotification('字幕内容为空', 'error');
            return;
        }

        // Get video title
        const videoTitle = document.querySelector('h1.ytd-video-primary-info-renderer, h1.style-scope.ytd-watch-metadata')?.textContent?.trim()
            || document.title.replace(' - YouTube', '');
        const safeTitle = videoTitle.replace(/[<>:"/\\|?*]/g, '_').substring(0, 100);

        // Format as text with timestamps
        const content = transcriptData.map(item => {
            return item.timestamp ? `[${item.timestamp}] ${item.text}` : item.text;
        }).join('\n');

        // Download
        const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${safeTitle}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        showNotification(`✅ 已下载 ${transcriptData.length} 条字幕`, 'success');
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
        createFloatingButton();

        // Use MutationObserver to detect when transcript panel opens
        const observer = new MutationObserver((mutations) => {
            checkTranscriptPanel();
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });

        // Initial check
        setTimeout(checkTranscriptPanel, 1000);
    }

    // Wait for page to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
