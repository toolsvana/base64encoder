# Base64 Encoder/Decoder

A browser-based tool that encodes text to Base64 or decodes Base64 strings back to text. Built with Next.js and runs entirely in your browser.

🔗 **Live Demo:** [Base64 Encoder](https://toolsvana.com/tool/base64-encoder)

## What it does

This tool converts text to Base64 encoding or decodes Base64 strings back to readable text. Useful for data URIs, API authentication, and text-safe data transmission.

## Key features

- Encode text to Base64
- Decode Base64 to text
- Copy results with one click
- Works offline
- No data sent to servers
- Instant conversion

## How to use

1. Choose Encode or Decode mode
2. Enter your text or Base64 string
3. Click convert button
4. Copy the result

## Technical details

Built with Next.js 16, TypeScript, and Tailwind CSS. Uses browser's native btoa() and atob() functions for encoding/decoding.

## Running locally

```bash
npm install
npm run dev
```

## Building

```bash
npm run build
```

Output directory: `out`
