# Smart Team Chat UI

A minimal React prototype for a Smart Team Chat UI, demonstrating how AI can enhance team communication with suggestions, summaries, and prompts. This project focuses on UI/UX and AI-first placeholders, without backend or real chat integration.

## Features

- **Chat List:**  
  View a list of dummy chat conversations (name, last message, time, unread count).

- **Chat Window:**  
  See a conversation thread with dummy messages.  
  Includes AI placeholder buttons for:
  - Summarize Thread (shows a dummy summary)
  - Smart Reply Suggestion (shows a placeholder reply)

- **New Chat:**  
  Start a new chat by entering a participant name.  
  Includes an AI button to generate a friendly icebreaker message.

## Tech Stack

- React (web)
- Vite
- Tailwind CSS (for styling)
- Lucide React (for icons)

## Getting Started

1. **Install dependencies:**
   ```
   npm install
   ```

2. **Run the development server:**
   ```
   npm run dev
   ```

3. **Open in browser:**  
   Visit [http://localhost:5173](http://localhost:5173)

## Folder Structure

```
src/
  components/
    ChatList.jsx
    ChatWindow.jsx
    NewChat.jsx
    TopBar.jsx
    dummyData.js
  App.jsx
  index.jsx
```

## Notes

- All chat data is dummy and stored in-memory.
- AI features are placeholders for demonstration only.
- No backend or authentication.