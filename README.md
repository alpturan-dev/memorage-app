# Memorage

A full-stack language learning application that helps users create and practice word collections through exercises with AI-powered features.

## Features

- **Word Collections**: Create collections of word pairs (native/target language)
- **Preset Collections**: Ready-made word lists by language and level
- **Sharing**: Share a collection via link; others can view it and copy it to their account
- **AI-Powered Import**: Extract words from images using Google Gemini
- **Excel Export**: Download a collection's words as an `.xlsx` file
- **Practice Modes**: Flashcards, shuffle, reverse shuffle and word match exercises
- **Dashboard**: Word, collection and language stats with activity tracking
- **Translation**: Integrated Google Translate API with translation suggestions
- **Text-to-Speech**: Pronunciation support via Google TTS
- **Multi-language UI**: English and Turkish via i18next
- **Dark Theme**: Light/dark mode toggle
- **PWA**: Installable as a Progressive Web App
- **Google Sign-In**: Sign in or register with a Google account

## Tech Stack

### Frontend
- React 18 + Vite
- Tailwind CSS
- Shadcn UI (Radix)
- i18next
- vite-plugin-pwa

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication (email/password and Google Sign-In)

### AI & APIs
- Google Gemini (image-to-word extraction)
- Google Translate API
- Google TTS API

## Getting Started

### Prerequisites
- Node.js
- MongoDB

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd memorage-app
```

2. Install dependencies
```bash
# Server
cd server
npm install

# Client
cd ../client
npm install
```

3. Configure environment variables

**Server (.env)**
```
ATLAS_URI=<mongodb-connection-string>
PORT=<server-port>
TOKEN_KEY=<jwt-secret>
GEMINI_API_KEY=<google-gemini-api-key>
GOOGLE_TRANSLATE_API_KEY=<translation-api-key>
GOOGLE_TTS_API_KEY=<tts-api-key>
GOOGLE_CLIENT_ID=<google-oauth-client-id>
```

**Client (.env)**
```
VITE_API_URL=<backend-api-url>
VITE_GOOGLE_CLIENT_ID=<google-oauth-client-id>
```

`GOOGLE_CLIENT_ID` and `VITE_GOOGLE_CLIENT_ID` are the same value: the OAuth 2.0
**Web application** client id from the
[Google Cloud console](https://console.cloud.google.com/apis/credentials). Add every
origin the client runs on (e.g. `http://localhost:5173` and the production domain) to
that client's *Authorised JavaScript origins*. When the variables are left empty the
Google button is simply not rendered and email/password login keeps working.

### Running the Application

**Development**
```bash
# Start server (with auto-reload)
cd server
npm run dev

# Start client (with HMR)
cd client
npm run dev
```

**Production**
```bash
# Build client
cd client
npm run build

# Start server
cd server
npm start
```

## Project Structure

```
client/src/
├── pages/                 # Route-based page components
│   ├── dashboard/         # Visitor landing page and user dashboard
│   ├── collections/       # Collection list, preset collections
│   ├── collection/        # Collection view, import, share, export
│   ├── shared-collection/ # Public view of a shared collection
│   ├── exercises/         # Flashcards, Shuffle, Word Match
│   ├── login/, signup/    # Authentication pages
│   └── profile/           # User settings
├── components/            # Layout, navbar, theme toggle, Google auth button
│   └── ui/                # Shadcn UI components
├── context/               # AuthContext, ThemeContext
├── hooks/                 # Custom hooks
└── api/config.js          # Axios instance with JWT interceptors

server/
├── controller/            # Business logic
├── models/                # Mongoose schemas
├── routes/                # Express routes
├── middleware/            # Auth middleware
└── utils/                 # JWT, Google OAuth client, TTS helpers
```

## License

MIT
