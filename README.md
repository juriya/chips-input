# Chips Input – React + Vite

A simple React app demonstrating a dynamic chips/tag input field, built with Vite for fast development.

## Features

- Add chips/tags by typing and pressing Enter
- Remove chips by clicking the "X" button
- Responsive and minimal UI

## Functionality

- Type a value in the input box and press Enter to add it as a chip
- Each chip is displayed below the input
- Click "X" on any chip to remove it

## Folder Structure

```
├── public/
│   └── vite.svg
├── src/
│   ├── App.jsx           # Main app component
│   ├── ChipsInput.jsx    # Chips input logic and UI
│   ├── index.css         # Styles
│   ├── main.jsx          # Entry point
│   └── assets/
│       └── react.svg
├── index.html            # HTML template
├── package.json          # Project metadata and scripts
├── vite.config.js        # Vite configuration
├── eslint.config.js      # ESLint configuration
└── .gitignore
```

## Setup & Run Locally

1. **Install dependencies**

   ```sh
   npm install
   ```

2. **Start development server**

   ```sh
   npm run dev
   ```

   Open [http://localhost:5173](http://localhost:5173) in your browser.

3. **Build for production**

   ```sh
   npm run build
   ```

4. **Preview production build**

   ```sh
   npm run preview
   ```

## Requirements

- Node.js (v18+ recommended)
- npm

---

Feel free to modify or expand the chips input logic in [`src/ChipsInput.jsx`](e:/React Projects/chips
