# YouTube Transcript Downloader

A Chrome extension that downloads YouTube video transcripts with one click.

![Version](https://img.shields.io/badge/version-1.1.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## Features

- 🚀 **Auto-load transcripts** - Automatically opens and loads transcript when you click the extension
- 📥 **Multiple formats** - Download as TXT, SRT, or JSON
- 🌍 **Multi-language UI** - Supports 10 languages (English, Chinese, Spanish, French, German, Japanese, Korean, Portuguese, Russian, Arabic)
- ⏱️ **Timestamps** - Option to include or exclude timestamps
- ✨ **One-click download** - Minimal steps required

## Installation

### From Source (Developer Mode)

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable **Developer mode** (toggle in top right)
4. Click **Load unpacked**
5. Select the extension folder

## Usage

1. Open any YouTube video with available transcript
2. Click the extension icon in your browser toolbar
3. Wait for the transcript to auto-load
4. Select your preferred format (TXT/SRT/JSON)
5. Click **Download Transcript**

## Download Formats

| Format | Description |
|--------|-------------|
| **TXT** | Plain text with optional timestamps |
| **SRT** | Standard subtitle format for video players |
| **JSON** | Structured data with index, timestamp, and text |

## Supported Languages

The extension UI supports:
- 🇺🇸 English
- 🇨🇳 中文 (Chinese)
- 🇪🇸 Español (Spanish)
- 🇫🇷 Français (French)
- 🇩🇪 Deutsch (German)
- 🇯🇵 日本語 (Japanese)
- 🇰🇷 한국어 (Korean)
- 🇧🇷 Português (Portuguese)
- 🇷🇺 Русский (Russian)
- 🇸🇦 العربية (Arabic)

## Project Structure

```
youtube-transcript/
├── manifest.json      # Extension configuration
├── popup.html         # Popup UI
├── popup.css          # Popup styles
├── popup.js           # Popup logic & i18n
├── content.js         # Content script
├── content.css        # Content styles
└── icons/             # Extension icons
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

## Author

**ladycui** - [GitHub](https://github.com/ladycui)

## License

MIT License - feel free to use and modify.
