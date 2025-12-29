---
description: Start the Sungat platform development server
---

# Start Development Server

This workflow starts the Vite development server for the Sungat platform.

## Steps

// turbo-all

1. **Navigate to project directory**

```bash
cd /Users/succ/Downloads/project
```

2. **Set up Node.js path**

```bash
export PATH="/Users/succ/.nvm/versions/node/v24.11.1/bin:$PATH"
```

3. **Start the dev server**

```bash
npm run dev
```

4. **Access the application**
   Open your browser and navigate to: **http://localhost:54112/**

## Notes

- The dev server runs on port **54112** (configured in `vite.config.ts`)
- The server will automatically reload when you make changes to the code
- Press `Ctrl+C` in the terminal to stop the server
- If you see a "command not found: npm" error, make sure to run step 2 first

## Troubleshooting

### Port already in use

If port 54112 is already in use, find and kill the process:

```bash
lsof -ti:54112 | xargs kill
```

### Node/npm not found

Make sure Node.js v24.11.1 is installed via nvm:

```bash
ls -la ~/.nvm/versions/node/
```
