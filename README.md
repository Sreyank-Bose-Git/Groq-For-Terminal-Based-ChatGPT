# 🤖 Terminal AI Chatbot

A fast and lightweight terminal-based AI chatbot powered by the **Groq API** and **Node.js**.

Chat with an AI assistant directly from your terminal with minimal setup and blazing-fast responses.

---

## ✨ Features

* 🚀 Fast responses using Groq's inference API
* 💬 Interactive terminal chat experience
* 🔄 Continuous conversation support
* 📦 Simple setup and installation
* 🖥️ Runs entirely in the terminal
* ⚡ Lightweight and beginner-friendly

---

## 📋 Requirements

Before running the project, ensure you have:

* Node.js (v18 or newer recommended)
* A Groq API key

---

## 🔑 Getting a Groq API Key

1. Create an account on Groq.
2. Generate an API key from the dashboard.
3. Copy the API key for later use.

---

## ⚙️ Environment Variable Setup

This project requires a global environment variable named:

```text
GROQ_API_KEY
```

Paste your Groq API key into this variable.

### Windows

1. Search for **"Environment Variables"** in the Start Menu.
2. Open **Edit the system environment variables**.
3. Click **Environment Variables**.
4. Under **User Variables** or **System Variables**, click **New**.
5. Create:

```text
Variable Name: GROQ_API_KEY
Variable Value: YOUR_API_KEY_HERE
```

6. Save the changes and restart your terminal.

### Linux / macOS

Add the following line to your shell configuration file:

```bash
export GROQ_API_KEY="YOUR_API_KEY_HERE"
```

Reload your shell:

```bash
source ~/.bashrc
```

or

```bash
source ~/.zshrc
```

---

## 📦 Installation

Clone the repository:

```bash
git clone <repository-url>
cd <repository-name>
```

Install dependencies:

```bash
npm install
```

---

## ▶️ Running the Chatbot

Start the chatbot with:

```bash
node main.js
```

Example:

```text
You: Hello!
AI: Hi! How can I help you today?
```

---

## 📁 Project Structure

```text
project/
│
├── main.js
├── package.json
└── README.md
```

---

## 🛠️ Technologies Used

* Node.js
* JavaScript (ES Modules)
* Groq SDK
* Groq API

---

## ⚠️ Troubleshooting

### "GROQ_API_KEY is undefined"

Make sure:

* The environment variable is named exactly `GROQ_API_KEY`
* Your API key is correctly pasted
* The terminal was restarted after creating the variable

Verify the variable exists:

#### Windows

```cmd
echo %GROQ_API_KEY%
```

#### Linux / macOS

```bash
echo $GROQ_API_KEY
```

---

## 📜 License

This project is provided as-is for educational and personal use.

---

⭐ If you found this project useful, consider starring the repository.
