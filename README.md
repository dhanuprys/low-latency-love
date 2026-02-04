# 💘 Low Latency Love

> _Because your relationships deserve 99.9% uptime._

Welcome to **Low Latency Love**, the AI-powered wingman that replies to your girlfriend(s) faster than you can say "Sorry, I was coding."

This bot monitors your WhatsApp, understands your girlfriend's unique personality (because let's face it, they're all "unique"), and generates context-aware, loving responses using Gemini AI. It even waits a bit before replying so you don't look _too_ desperate.

**Your girlfriend will not distract you anymore.** You're welcome.

---

## 🚀 Features

- **🧠 AI-Powered Charm**: Uses Google's Gemini AI to generate supportive, loving, and contextually appropriate replies.
- **🎭 Personality Injection**: Define specific personalities for each target. Does she hate emojis? Love formalities? The bot knows.
- **🕵️‍♂️ Incognito Mode**: It waits 10 seconds (configurable) after the last message to reply, mimicking human "typing" speed.
- **📷 Media Aware**: Understands when she sends an image or voice note and replies appropriately (e.g., "Wow, nice pic!").
- **📝 Clean & Modular**: Built with a clean architecture so you can hack it while your relationship is on auto-pilot.
- **🪵 Pro Logs**: Structured logging with timestamps, because debugging love shouldn't be hard.

---

## 🛠️ Installation

1.  **Clone this repo**:

    ```bash
    git clone https://github.com/dhanuprys/low-latency-love.git
    cd low-latency-love
    ```

2.  **Install dependencies**:

    ```bash
    npm install
    ```

3.  **Setup Configuration**:
    You need to tell the bot who to love.
    - Copy `gfs.json.example` to `gfs.json`.
    - Fill in the details:
      ```json
      [
        {
          "name": "Bae",
          "phone": "628123456789@c.us",
          "personality": "She loves compliments but hates it when I reply too fast.",
          "chatFetchCount": 50
        }
      ]
      ```

4.  **Get AI Keys**:
    - Get your API keys from [Google AI Studio](https://makersuite.google.com/).
    - Copy `api_keys.json.example` to `api_keys.json` and paste your keys array.

---

## 🏃‍♂️ Usage

Run the bot and scan the QR code with your WhatsApp (Linked Devices):

```bash
npm start
```

Wait for the **"Client is ready!"** log. Now, sit back, relax, and let the AI handle the emotional labor.

> **Note**: The bot tracks the specific phone numbers listed in `gfs.json`. It won't reply to your mom (unless you add her, which is weird, but okay).

---

## 🔄 Resetting Session

If you need to switch accounts or if the session gets wonky (like real relationships sometimes do):

1.  **Stop the bot** (`Ctrl + C`).
2.  **Delete the auth folder**:

    ```bash
    # Windows
    rmdir /s /q .wwebjs_auth

    # Mac/Linux
    rm -rf .wwebjs_auth
    ```

3.  **Restart** (`npm start`) and re-scan the QR.

---

## 📂 How It Works

1.  **Listener**: The bot listens for incoming WhatsApp messages (`handlers/message-handler.js`).
2.  **Filter**: It checks if the sender matches anyone in your `gfs.json`.
3.  **Debounce**: It waits for **10 seconds** of silence. If she sends 3 messages in a row, it waits for the last one.
4.  **Prompting**: It constructs a prompt (`services/ai.js`) including her personality and recent chat history.
5.  **Reply**: It generates a text response and sends it back.

---

## ⚠️ Disclaimer & Privacy Warning

> **Security Notice**: This project relies on `whatsapp-web.js`, a third-party library. By running this, you are effectively running a headless browser that logs into your WhatsApp. **This library has the ability to read all your messages.** Use with caution and only run code you trust.

> Use this bot responsibly. If this bot accidentally breakups with your girlfriend because the AI hallucinated, we accept no liability. We provide the _code_, not the _counseling_.

Happy coding (and dating)! ❤️
