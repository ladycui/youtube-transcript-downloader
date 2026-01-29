// Popup script for YouTube Transcript Downloader

document.addEventListener('DOMContentLoaded', async () => {
    const statusEl = document.getElementById('status');
    const statusIcon = statusEl.querySelector('.status-icon');
    const statusText = statusEl.querySelector('.status-text');
    const downloadBtn = document.getElementById('downloadBtn');
    const formatSelect = document.getElementById('format');
    const includeTimestamps = document.getElementById('includeTimestamps');
    const messageEl = document.getElementById('message');

    // Check if we're on a YouTube video page and if transcript is available
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    if (!tab.url || !tab.url.includes('youtube.com/watch')) {
        setStatus('error', '❌', '请在YouTube视频页面使用');
        return;
    }

    // Check for transcript panel
    try {
        const result = await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            func: checkTranscriptAvailable
        });

        if (result[0].result) {
            setStatus('success', '✅', `已检测到字幕 (${result[0].result} 条)`);
            downloadBtn.disabled = false;
        } else {
            setStatus('error', '⚠️', '未检测到字幕面板，请先打开转录稿');
        }
    } catch (error) {
        setStatus('error', '❌', '无法访问页面');
        console.error(error);
    }

    // Download button click handler
    downloadBtn.addEventListener('click', async () => {
        downloadBtn.disabled = true;
        downloadBtn.querySelector('.btn-text').textContent = '下载中...';

        try {
            const format = formatSelect.value;
            const withTimestamps = includeTimestamps.checked;

            const result = await chrome.scripting.executeScript({
                target: { tabId: tab.id },
                func: extractTranscript,
                args: [format, withTimestamps]
            });

            if (result[0].result.success) {
                showMessage('success', `✅ 下载成功！共 ${result[0].result.count} 条字幕`);
            } else {
                showMessage('error', result[0].result.error || '下载失败');
            }
        } catch (error) {
            showMessage('error', '下载失败: ' + error.message);
            console.error(error);
        } finally {
            downloadBtn.disabled = false;
            downloadBtn.querySelector('.btn-text').textContent = '下载字幕';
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
    // Try multiple selectors to find transcript segments
    const selectors = [
        'ytd-transcript-segment-renderer',
        'ytd-transcript-segment-list-renderer ytd-transcript-segment-renderer',
        '#segments-container ytd-transcript-segment-renderer',
        'ytd-engagement-panel-section-list-renderer[target-id="engagement-panel-searchable-transcript"] ytd-transcript-segment-renderer'
    ];

    for (const selector of selectors) {
        const segments = document.querySelectorAll(selector);
        if (segments.length > 0) {
            return segments.length;
        }
    }

    return null;
}

// Function to extract transcript (runs in page context)
// All helper functions must be inside this function because it runs in isolated page context
function extractTranscript(format, withTimestamps) {
    // Helper: Format transcript as plain text
    function formatAsText(data, withTimestamps) {
        return data.map(item => {
            if (withTimestamps && item.timestamp) {
                return `[${item.timestamp}] ${item.text}`;
            }
            return item.text;
        }).join('\n');
    }

    // Helper: Parse YouTube timestamp to seconds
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

    // Helper: Format seconds to SRT time format (00:00:00,000)
    function formatSRTTime(seconds) {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = Math.floor(seconds % 60);
        const ms = Math.floor((seconds % 1) * 1000);
        return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')},${String(ms).padStart(3, '0')}`;
    }

    // Helper: Format transcript as SRT subtitle format
    function formatAsSRT(data) {
        return data.map((item, index) => {
            const startTime = parseTimestamp(item.timestamp);
            const nextItem = data[index + 1];
            const endTime = nextItem ? parseTimestamp(nextItem.timestamp) : startTime + 3;
            return `${item.index}\n${formatSRTTime(startTime)} --> ${formatSRTTime(endTime)}\n${item.text}\n`;
        }).join('\n');
    }

    try {
        // Try multiple selectors to find transcript segments
        const selectors = [
            'ytd-transcript-segment-renderer',
            'ytd-transcript-segment-list-renderer ytd-transcript-segment-renderer',
            '#segments-container ytd-transcript-segment-renderer',
            'ytd-engagement-panel-section-list-renderer[target-id="engagement-panel-searchable-transcript"] ytd-transcript-segment-renderer'
        ];

        let segments = [];
        for (const selector of selectors) {
            segments = document.querySelectorAll(selector);
            if (segments.length > 0) break;
        }

        if (segments.length === 0) {
            return { success: false, error: '未找到字幕内容' };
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
            return { success: false, error: '字幕内容为空' };
        }

        // Get video title for filename
        const videoTitle = document.querySelector('h1.ytd-video-primary-info-renderer, h1.style-scope.ytd-watch-metadata')?.textContent?.trim()
            || document.title.replace(' - YouTube', '');
        const safeTitle = videoTitle.replace(/[<>:"/\\|?*]/g, '_').substring(0, 100);

        // Format content based on selected format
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

        // Create and trigger download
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
