# Ramadhan App

A beautiful, mobile-first Progressive Web App (PWA) for Muslims during Ramadhan — featuring real-time prayer times, Quran reader, fasting tracker, Dua library, Qibla compass, and Zakat calculator.

---

## Features

| Feature | Description |
|---|---|
| **Prayer Times** | Auto-detects location and timezone, calculates accurate prayer times using astronomical algorithms |
| **Quran Reader** | Browse surahs, read Arabic text with adjustable font size, toggle translation, bookmark ayahs |
| **Fasting Tracker** | Log daily fasting status, track streak, and view history |
| **Dua Library** | Curated collection of daily duas for Ramadhan |
| **Qibla Compass** | Find the direction of Mecca from your current location |
| **Zakat Calculator** | Calculate Zakat obligations |
| **Settings** | Calculation method, madhab, notifications, and language preferences |

---

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + custom glassmorphism design
- **State Management**: [Zustand](https://github.com/pmndrs/zustand) with `persist` middleware
- **Data Fetching**: [TanStack Query](https://tanstack.com/query)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Prayer Calculation**: Custom astronomical engine (based on `adhan` library)
- **Offline Storage**: IndexedDB via `idb`
- **Date/Time**: [Luxon](https://moment.github.io/luxon/)
- **UI Components**: [Radix UI](https://www.radix-ui.com/) primitives

---

## Getting Started

### Prerequisites

- Node.js >= 18
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/mohashari/Ramadhan-app.git
cd Ramadhan-app/frontend

# Install dependencies
npm install
```

### Running Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run start
```

---

## Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── (app)/
│   │   │   ├── dashboard/     # Home — prayer times & countdown
│   │   │   ├── quran/         # Quran reader with font size & translation toggle
│   │   │   ├── fasting/       # Fasting log & streak tracker
│   │   │   ├── dua/           # Dua library
│   │   │   ├── qibla/         # Qibla compass
│   │   │   ├── zakat/         # Zakat calculator
│   │   │   ├── settings/      # App settings
│   │   │   └── layout.tsx     # Shared layout (header + bottom nav)
│   │   ├── globals.css        # Global styles & design tokens
│   │   └── layout.tsx         # Root layout
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx           # Top header with Hijri date & settings link
│   │   │   └── BottomNav.tsx        # Mobile bottom navigation
│   │   └── prayer/
│   │       ├── AdhanCountdown.tsx   # Countdown to next prayer / iftar / suhoor
│   │       └── PrayerTimeCard.tsx   # Individual prayer time row
│   └── lib/
│       ├── hooks/
│       │   └── usePrayerTimes.ts    # Geolocation + prayer time calculation hook
│       ├── stores/
│       │   └── index.ts             # Zustand stores (user settings, fasting, quran)
│       └── utils/
│           └── index.ts             # Helpers: formatTime, toHijri, etc.
├── public/
├── next.config.ts
├── tailwind.config.ts
└── package.json
```

---

## Prayer Time Calculation

Prayer times are calculated **locally** using an astronomical algorithm — no external API required.

- **Fajr & Isha angles** vary by calculation method
- **Asr time** is determined by madhab (Shafi/Maliki/Hanbali uses shadow factor 1, Hanafi uses factor 2)
- **Timezone** is automatically detected from `Intl.DateTimeFormat` and applied to UTC solar calculations
- **Location** is obtained via the browser Geolocation API, with Mecca as fallback

### Supported Calculation Methods

| Method | Region |
|---|---|
| Muslim World League | Global |
| ISNA | North America |
| Egyptian General Authority | Egypt & Africa |
| Umm Al-Qura (Makkah) | Arabian Peninsula |
| University of Islamic Sciences, Karachi | South Asia |
| Institute of Geophysics, Tehran | Iran |

---

## Quran Reader

- Browse a curated selection of surahs
- Full Arabic text with Uthmani script (Noto Naskh Arabic font)
- **Font size controls**: A- / A / A+ for comfortable reading
- **Translation toggle**: Show/hide English translations
- **Bookmarks**: Save and resume from any ayah
- **Last read**: Continue reading from where you left off
- Bismillah displayed automatically (except Surah At-Tawbah)

---

## Design System

The app uses a dark glassmorphism aesthetic:

- **Background**: Deep navy-to-teal gradient (`#0d1b2a` to `#0e2a2a`)
- **Cards**: Frosted glass (`backdrop-filter: blur(10px)`)
- **Accent color**: Gold gradient (`#c9a84c` to `#f0d060`)
- **Typography**: Inter (UI text) + Noto Naskh Arabic (Quran/Arabic text)
- **Animations**: Framer Motion for smooth transitions

---

## Settings

| Setting | Options |
|---|---|
| Calculation Method | Muslim World League, ISNA, Egyptian, Makkah, Karachi, Tehran |
| Madhab (Asr Time) | Shafi'i, Hanafi, Maliki, Hanbali |
| Notifications | Toggle prayer reminders on/off |
| Language | English, Arabic, Bahasa Indonesia, Turkish, Urdu |

All settings are persisted locally via Zustand `persist` middleware (localStorage).

---

## Public Access via ngrok

To share the app publicly during development:

```bash
# One-time setup: add your ngrok authtoken
ngrok config add-authtoken <YOUR_TOKEN>

# Start tunnel on port 3000
ngrok http 3000
```

The public URL will be shown in the terminal. The ngrok dashboard is available at `http://localhost:4040`.

---

## Hijri Calendar

The app includes a built-in Hijri (Islamic) calendar converter displayed in the header and dashboard banner, so you always know the Islamic date.

---

## Contributing

Contributions are welcome! Please open an issue or submit a pull request.

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'add: your feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## License

MIT License — free to use, modify, and distribute.

---

Made with care for the Muslim community. Ramadhan Mubarak.
