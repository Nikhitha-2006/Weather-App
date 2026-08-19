<<<<<<< HEAD
# WeatherNow - Modern Weather Application

A complete, responsive, modern Weather Application built with **React.js**, **Vite**, and **Material UI (MUI)**. The application provides real-time global weather tracking, atmospheric metrics, dynamic condition themes, persistent search history, and light/dark theme modes.

---

## 🌟 Features

- **Client-Side Authentication**:
  - Weather-themed login page with validation.
  - Show/hide password visibility toggle.
  - "Remember me" persistence using LocalStorage.
  - One-click demo credentials autofill.
  - Protected routing guarding dashboard and history views.
- **Real-Time City Weather Search**:
  - Live weather lookup using OpenWeatherMap Current Weather API.
  - Search by city name with Enter key and button triggers.
  - Quick popular city suggestion chips.
  - Dynamic sky theme backgrounds matching weather conditions (Clear, Clouds, Rain, Snow, Thunderstorm, Mist).
- **Comprehensive Atmospheric Details**:
  - Current Temperature (°C)
  - Feels-like Temperature (°C)
  - Minimum & Maximum Expected Temperatures (°C)
  - Relative Humidity (%)
  - Wind Speed (m/s) & Compass Direction (e.g. NNE 25°)
  - Atmospheric Pressure (hPa)
  - Visibility Distance (km)
  - Local Sunrise & Sunset Times
- **Persistent Search History**:
  - Stores up to 20 unique cities in LocalStorage (`weather_search_history`).
  - Most recently searched city appears at the top.
  - Displays search timestamps and weather condition snapshots.
  - Click any history item to instantly fetch and display live weather.
  - Delete individual search entries.
  - "Clear All History" with a confirmation dialog.
- **Light & Dark Theme Toggle**:
  - Sleek twilight dark theme and clean azure light theme.
  - Seamless theme toggle persisted in LocalStorage.
- **Robust Error & Loading States**:
  - Skeleton screens during data fetching.
  - Friendly alerts for invalid cities, network disconnection, and missing API key configurations.
- **Fully Responsive**:
  - Optimized for mobile, tablet, laptop, and desktop viewports with an adaptive drawer navigation.

---

## 💻 Technology Stack

| Technology | Purpose |
| :--- | :--- |
| **React.js 18+** | Frontend UI library with functional components & hooks |
| **Vite** | Next-generation frontend build tool and dev server |
| **Material UI (MUI v5)** | Component library, responsive grid, and theming |
| **MUI Icons** | Iconography across cards and controls |
| **React Router DOM (v6)** | Client-side routing, protected routes, and navigation |
| **Axios** | HTTP client for OpenWeatherMap API requests |
| **LocalStorage** | Browser-level persistence for auth session and search history |

---

## 📁 Folder Structure

```
weather-app/
├── .env.example              # Template for environment variables
├── .env                      # Local environment configuration
├── index.html                # HTML entry point with Google Fonts
├── package.json              # Project dependencies and npm scripts
├── vite.config.js            # Vite configuration
├── README.md                 # Complete project documentation
└── src/
    ├── components/
    │   ├── ErrorAlert.jsx        # Reusable error alert and API key guide
    │   ├── LoadingSkeleton.jsx   # Skeleton placeholders for loading states
    │   ├── Navbar.jsx            # Responsive AppBar with drawer & theme toggle
    │   ├── ProtectedRoute.jsx    # Auth guard redirecting to /login
    │   ├── SearchBar.jsx         # City search input, enter key & chips
    │   ├── SearchHistoryItem.jsx # Single history item card with delete action
    │   ├── WeatherCard.jsx       # Hero card with dynamic gradient and temp
    │   └── WeatherDetails.jsx    # 11 atmospheric metrics grid
    ├── context/
    │   ├── AuthContext.jsx       # Authentication state management
    │   └── ThemeModeContext.jsx  # Theme switching state management
    ├── pages/
    │   ├── Dashboard.jsx         # Main dashboard view
    │   ├── History.jsx           # Search history management view
    │   ├── Login.jsx             # User login page
    │   └── NotFound.jsx          # 404 page
    ├── services/
    │   └── weatherService.js     # OpenWeatherMap API service & error mapping
    ├── theme/
    │   └── theme.js              # Custom light/dark MUI theme definitions
    ├── utils/
    │   ├── auth.js               # LocalStorage auth helpers & demo credentials
    │   ├── formatters.js         # Weather metrics & date/time formatters
    │   └── localStorage.js       # Search history & theme persistence helpers
    ├── App.jsx                   # Route declarations and root layout
    ├── index.css                 # Global styles and custom scrollbars
    └── main.jsx                  # Application root bootstrap
```

---

## 🔑 OpenWeatherMap API Key Setup

1. Visit [OpenWeatherMap](https://home.openweathermap.org/users/sign_up) and sign up for a free account.
2. Navigate to your **API Keys** tab in the OpenWeatherMap dashboard.
3. Copy your 32-character API key (Note: new API keys take 10–15 minutes to activate on OpenWeatherMap's servers).
4. Create or update your `.env` file in the project root:
   ```env
   VITE_OPENWEATHER_API_KEY=your_32_character_api_key_here
   ```

---

## 🚀 Installation & Running Locally

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and paste your OpenWeatherMap API key:
```bash
cp .env.example .env
```

### 3. Start Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:5173`.

### 4. Build for Production
```bash
npm run build
npm run preview
```

---

## 🔐 Demo Credentials

Use the following credentials on the `/login` page:

- **Email**: `user@example.com`
- **Password**: `password123`

> [!NOTE]
> **Client-Side Authentication Limitation**: The authentication system in this application is implemented using browser LocalStorage for demonstration and evaluation purposes. It does not replace a secure backend authentication system (OAuth / JWT with HTTP-only cookies).

---

## 🗺️ Available Routes

| Route | Access | Description |
| :--- | :--- | :--- |
| `/` | Public | Redirects to `/dashboard` if logged in, or `/login` if not |
| `/login` | Public | User authentication page with demo credentials helper |
| `/dashboard` | Protected | Main weather forecast dashboard & city search |
| `/history` | Protected | Search history list with click-to-load & clear options |
| `*` | Public | 404 Not Found fallback page |

---

## 🧪 Testing Scenarios

1. **Login Flow**:
   - Navigate to `/` -> automatically redirects to `/login`.
   - Attempt invalid email/password -> see error alert.
   - Click "Auto-fill Demo Credentials" and Sign In -> redirects to `/dashboard`.
2. **City Search**:
   - Search for `Hyderabad` -> see live temperature, condition, and detailed metric grid.
   - Search for `Bengaluru` -> see updated weather details.
   - Search for an invalid city name -> see friendly "City not found" alert.
3. **Search History**:
   - Navigate to `/history` -> verify recent searches with timestamps.
   - Click any previous city -> returns to `/dashboard` with that city's live weather.
   - Delete an individual city -> removed from list.
   - Click "Clear All History" -> confirm in modal -> displays empty state.
4. **Theme Switch**:
   - Click the theme toggle icon in the Navbar -> switches between Dark and Light mode, persisting after refresh.
5. **Logout**:
   - Click "Logout" -> session cleared, redirects to `/login` with success snackbar notification.
   - Direct access to `/dashboard` while logged out redirects back to `/login`.
=======
# Weather-App
>>>>>>> b5c0f911bad4fde549a90507e1d6a8ed482211fe
