# 02 — Setting Up the Environment

- **Summary:** Installing VS Code, understanding files vs. folders and file extensions, creating `index.html`, understanding what a markup language is, generating the HTML boilerplate, and enabling Live Server.

---

## 1. Setting Up VS Code & Project Folder
1. Download and install **VS Code** from the official site.
2. Create a new project folder on your machine (e.g., `web`).
3. Open the folder in VS Code:
   - **Windows:** Right-click the folder -> *Show more options* -> *Open with Code*, **or** drag and drop the folder onto the VS Code window.

---

## 2. Files, Folders, and Extensions
- **File:** Stores a **single type of data/information** (e.g., `song.mp3`, `video.mp4`, `image.jpg`).
- **Folder:** A **container / collection of files** used to keep related files organized in one place (e.g., keeping `index.html`, `style.css`, and `script.js` together).
- **File Naming Pattern:** `<file_name>.<extension>`
  - You can freely rename the **name** part (e.g., `index.html` -> `home.html`).
  - You **must not** change the **extension** (`.html`), because it tells the OS, editor, and browser what type of file it is.
- **Standard entry file:** Create `index.html` inside your project folder using VS Code's **New File** button.

---

## 3. What Is HTML?
- **HTML** stands for **HyperText Markup Language**.
- **Is HTML a programming language?** **No.** HTML is a **Markup Language** (like XML) — it structures content using **markers/tags** written in angular brackets (`< >`), not programming logic.
- **How a Tag Works:**
  - Opening tag: `<p>`
  - Content: `Hello`
  - Closing tag: `</p>`
  - Together: `<p>Hello</p>`

---

## 4. HTML Boilerplate
- **Boilerplate:** Default starter code required to set up the document structure before writing your main code.
- **VS Code Shortcut (Emmet):** Type `!` (Shift + `1`) inside `index.html` and press `Enter` (or `Tab`):

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Document</title>
</head>
<body>
  <!-- Your visible website content goes here -->
</body>
</html>
```

### Key Sections
- `<head> ... </head>`: Contains **metadata/information about the webpage** (character encoding, viewport settings, page title, CSS links). Not shown directly on the page canvas.
- `<body> ... </body>`: Contains **all the visible content** rendered on the webpage.

---

## 5. Live Server & Auto Save
- Opening `index.html` directly in the browser requires **manual reloads** after every edit.
- **Better workflow:**
  1. In VS Code **Extensions**, search and install **Live Server**.
  2. Enable **Auto Save** (`File -> Auto Save`).
  3. Right-click `index.html` -> **Open with Live Server**. Your browser now updates automatically.
