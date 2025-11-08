<!-- @format -->

# 🧠 Another Language to Go (AI) — VS Code Extension

A Visual Studio Code extension that uses **OpenAI** to automatically convert your source code  
(JavaScript, Python, Java, PHP, etc.) into **idiomatic Go code** — directly inside your editor 🚀

> Built with ❤️ by [Lustiyana](https://github.com/lustiyana)

---

## ✨ Features

✅ Detects source code language automatically  
✅ Converts JavaScript, Python, Java, PHP, and C# to **Go**  
✅ Generates clean and idiomatic Go code  
✅ Works natively inside VS Code  
✅ Powered by **OpenAI GPT-4o-mini**

---

## 🎬 Preview

Here’s how it works 👇

![To Go AI Demo](https://raw.githubusercontent.com/Lustiyana/go-converter-using-AI-vscode-extension/refs/heads/main/assets/ScreenRecording2025-11-08at17.11.44-ezgif.com-video-to-gif-converter.gif)

![To Go AI Demo](https://raw.githubusercontent.com/Lustiyana/go-converter-using-AI-vscode-extension/refs/heads/main/assets/ScreenRecording2025-11-08at17.04.34-ezgif.com-video-to-gif-converter.gif)

> 🎥 You can replace the above link once you upload your own GIF to the `assets/` folder  
> Example tools to record: **Licecap**, **Kap**, or **OBS Studio**

---

## 🛠️ Installation

1. **Clone this repository**

   ```bash
   git clone https://github.com/<your-username>/js-to-go-ai.git
   cd js-to-go-ai
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Add your OpenAI API Key**
   Create a `.env` file in the project root:

   ```bash
   echo "OPENAI_API_KEY=your_openai_api_key_here" > .env
   ```

   🔑 Get your API key from [OpenAI Dashboard](https://platform.openai.com/api-keys)

4. **Compile the extension**

   ```bash
   npm run compile
   ```

5. **Run in VS Code**

   - Open this folder in VS Code
   - Press `F5` (or `fn + F5` on Mac)
   - A new **Extension Development Host** window will appear

---

## 🚀 How to Use

1. Open any `.js`, `.py`, `.java`, or `.php` file
2. Press **Ctrl + Shift + P** (or **Cmd + Shift + P** on Mac)
3. Search and select:

   ```
   Convert Code to Go (AI)
   ```

4. Wait a few seconds...
   The converted **Go code** will appear in a new tab 💡

---

## 📂 Project Structure

```
js-to-go-ai/
├── src/
│   ├── extension.ts       # VS Code command entry point
│   ├── converter.ts       # OpenAI API logic
│
├── dist/                  # Compiled JS output
├── .env                   # OpenAI API Key (ignored by git)
├── package.json           # Extension configuration
├── tsconfig.json          # TypeScript compiler setup
├── launch.json            # VS Code debugger config
├── assets/
│   └── demo.gif           # (Optional) demo preview
└── README.md
```

---

## ⚙️ Command Reference

| Command ID       | Description                        |
| ---------------- | ---------------------------------- |
| `toGoAi.convert` | Convert source code to Go using AI |

---

## 🧩 Example

**Input (JavaScript):**

```js
function getGrade(score) {
  if (score >= 90) return "A";
  else if (score >= 80) return "B";
  else if (score >= 70) return "C";
  else if (score >= 60) return "D";
  return "E";
}
```

**Output (Go):**

```go
package main

import "fmt"

func getGrade(score int) string {
	if score >= 90 {
		return "A"
	} else if score >= 80 {
		return "B"
	} else if score >= 70 {
		return "C"
	} else if score >= 60 {
		return "D"
	}
	return "E"
}

func main() {
	fmt.Println(getGrade(85))
}
```

---

## 🧠 Powered By

- [OpenAI GPT-4o-mini](https://platform.openai.com/docs)
- [Visual Studio Code API](https://code.visualstudio.com/api)
- [TypeScript](https://www.typescriptlang.org)

---

## 📝 License

MIT License © 2025 [Lustiyana](https://github.com/lustiyana)

---

### 🌟 Star this repo if you like it!

Your support helps improve this project ❤️
