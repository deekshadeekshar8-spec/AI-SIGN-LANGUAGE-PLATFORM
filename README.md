# 🤟 Sign Bridge: AI Sign Language Platform

An interactive web app for learning American Sign Language (ASL), with AI gesture recognition. Show a hand sign to your webcam and Google Gemini tells you which letter or word it is.

## Features

- **AI Vision Engine:** captures a frame from your webcam and sends it to Gemini's vision model, which returns the ASL letter or word (or "Unrecognized").
- **Keyboard to signs:** type any text, for example "HELLO WORLD", and see each letter as a sign.
- **ASL Dictionary:** browse and search a gesture library.
- **Learn:** a structured syllabus of lessons.
- **Call (concept):** interface design for real-time sign interpretation during video calls.
- **Polished UI:** 3D cards, motion effects, and login/signup screens.

## How the recognition works

1. The browser opens the camera (`getUserMedia`).
2. A video frame is drawn onto a canvas and encoded as base64.
3. `services/geminiService.ts` sends the image to Gemini with a short prompt: identify the ASL letter or common word, and answer in 1–2 words.
4. The result is shown on screen.

## Tech stack

React, TypeScript, Vite, React Router, Framer Motion, Google Gemini API (`@google/genai`).

## Run locally

Prerequisites: Node.js

```bash
npm install
# create .env.local containing: GEMINI_API_KEY=your_key_here
npm run dev
```

The API key is read from the environment and is never stored in the code.

## Ideas for next steps

- Run recognition continuously on live video instead of single frames.
- Train an on-device model (for example MediaPipe hand landmarks + a small classifier) so it works offline and faster.
- Add sentence building from a sequence of signs.
