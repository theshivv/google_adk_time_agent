# ⏰ Google ADK Get Time Agent

A minimal yet elegant AI agent built with [Google ADK](https://google.github.io/adk-docs/?utm_source=chatgpt.com) and powered by [Gemini Flash](https://ai.google.dev/gemini-api/docs/models?utm_source=chatgpt.com).

This agent can answer questions like:

> “What’s the current time in Tokyo?”
> “Tell me the time in Mumbai.”
> “Current time in New York?”

It uses a custom tool (`get_current_time`) connected to an `LlmAgent`.

---

## ✨ Features

* ⚡ Built using Google ADK
* 🧠 Powered by Gemini Flash
* 🛠️ Custom FunctionTool integration
* 🏙️ City-based time lookup
* 📦 Simple TypeScript setup
* 🚀 Beginner-friendly example agent

---


# 🚀 Getting Started

## 1️⃣ Install Dependencies

```bash
npm install @google/adk zod
```

---

## 2️⃣ Run the Agent

```bash
npx adk web
```

Or with:

```bash
npx adk run agent.ts
```

---

# 💬 Example Interaction

## User

```txt
What is the current time in London?
```

## Agent

```txt
The current time in London is 10:30 AM
```

---

# 🛠️ Tech Stack

| Technology   | Purpose           |
| ------------ | ----------------- |
| TypeScript   | Development       |
| Google ADK   | Agent Framework   |
| Gemini Flash | LLM Model         |
| Zod          | Schema Validation |

---

# 📖 How It Works

The agent uses:

* `FunctionTool` → Defines callable tools/functions
* `zod` → Validates input parameters
* `LlmAgent` → Main AI orchestration layer

When a user asks for a city's current time:

1. The LLM understands intent
2. Calls `get_current_time`
3. Tool executes logic
4. Returns structured response

---

# 🌟 Future Improvements

You can extend this agent with:

* 🌍 Real timezone APIs
* 🕒 Accurate live time fetching
* 🌐 Multi-language support
* 📍 Timezone conversion
* 💬 Streaming responses
* 🧠 Memory support

---

# 📸 Example Architecture

```text
User Query
    ↓
Gemini Flash Model
    ↓
FunctionTool Invocation
    ↓
Time Fetch Logic
    ↓
Structured Response
```

---

# 🤝 Contributing

Feel free to fork, improve, and experiment with the agent.

Pull requests are always welcome 🚀

---

# 📜 License

MIT License

---

# ⭐ If you like this project

Give it a star ⭐ and explore more with:

* [Google ADK Documentation](https://google.github.io/adk-docs/?utm_source=chatgpt.com)
* [Gemini API Docs](https://ai.google.dev/?utm_source=chatgpt.com)
* [Zod Documentation](https://zod.dev/?utm_source=chatgpt.com)
