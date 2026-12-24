# 02 — Environment & Project Setup (TypeScript)

- **Summary:** Installing Node.js and the TypeScript compiler (`tsc`), useful VS Code extensions, generating `tsconfig.json`, and compiling `.ts` files in watch mode.

---

## 1. Required Tools & Extensions
1. **Node.js & npm:** Needed to install the TypeScript compiler and run compiled `.js` files from the terminal (`node app.js`).
2. **Install TypeScript Globally:**
   ```bash
   npm install -g typescript
   tsc --version
   ```
   *(On macOS/Linux, prefix with `sudo` if you get a permission error.)*
3. **Helpful VS Code Extensions:**
   - **ESLint** & **Prettier** (linting and formatting)
   - **Pretty TypeScript Errors** (makes compiler error messages much easier to read)
   - **Live Server** (for running HTML + compiled JS in the browser)

---

## 2. Initializing & Compiling a TypeScript Project
1. **Generate `tsconfig.json`:**
   ```bash
   tsc --init
   ```
   *(Or `npx tsc --init` if global `tsc` is not on your PATH.)*
   `tsconfig.json` controls compiler rules — such as strict null checks, target JS version, and unused variable checks.
2. **Compile a File Once:**
   ```bash
   tsc app.ts
   ```
3. **Watch Mode (Auto-Compile on Save):**
   ```bash
   tsc --watch
   ```
   Keep **File -> Auto Save** enabled in VS Code so every edit to `app.ts` automatically updates `app.js`.
4. **Important Compiler Behavior:** By default, `tsc` prints type errors in the terminal/editor **but still emits `app.js`** unless `"noEmitOnError": true` is enabled in `tsconfig.json`. Always fix reported TypeScript errors before shipping code.
