# 🎬 MovieExplorer

### Discover. Explore. Save Your Favorites.

MovieExplorer is a movie discovery application built with **React Native CLI** and **JavaScript**. It allows users to explore movies, search for titles, view detailed movie information, and maintain a personal wishlist with offline poster support.

The project focuses on building a smooth mobile experience while applying modern React Native development practices, API integration, state management, data caching, and local storage.

---

## ✨ Features

- **Explore Movies** – Discover movies across multiple categories.
- **Trending Movies** – Browse currently trending titles.
- **Popular Movies** – Explore popular movies.
- **Now Playing** – Discover movies currently playing.
- **Upcoming Movies** – Stay updated with upcoming releases.
- **Top Rated Movies** – Find highly rated movies.
- **Movie Search** – Search for movies using IMDb suggestions.
- **Movie Details** – View detailed information, including:
  - Movie title and poster
  - Release date and year
  - Genres and overview
  - IMDb and other available ratings
  - Awards
  - Trailers
  - Watch providers
  - Origin countries
- **Personal Wishlist** – Save and remove favorite movies.
- **Offline Wishlist** – Store movie information and download posters locally for offline access.
- **Bottom Tab Navigation** – Easily switch between Explore, Search, and Wishlist.
- **Loading and Error States** – Handle API loading, empty results, and request failures.

---

## 🛠️ Tech Stack & Libraries

| Technology                     | Purpose                                            |
| ------------------------------ | -------------------------------------------------- |
| React Native CLI               | Cross-platform mobile application development      |
| JavaScript (ES6+)              | Application programming language                   |
| React                          | Component-based UI development                     |
| React Navigation               | Application navigation                             |
| React Navigation Bottom Tabs   | Bottom tab navigation                              |
| React Navigation Native Stack  | Stack-based screen navigation                      |
| TanStack React Query           | API fetching, caching, and server-state management |
| AsyncStorage                   | Persistent local wishlist storage                  |
| React Native FS                | Downloading and managing poster files              |
| React Native SVG               | SVG rendering support                              |
| Lucide React Native            | Modern icons                                       |
| React Native Size Matters      | Responsive sizing and scaling                      |
| React Native Safe Area Context | Safe area handling                                 |
| React Native Screens           | Native screen optimization                         |
| Fetch API                      | HTTP requests and API integration                  |

---

## 🌐 APIs & Data Sources

MovieExplorer uses the following data sources:

### 1. FlickLedger API

**Base URL:** `https://flickledger.com/api`

Used to retrieve movie feeds and detailed movie information.

Available movie feeds:

- Popular Movies
- Trending Movies
- Now Playing
- Upcoming Movies
- Top Rated Movies

The API also provides detailed movie information, including ratings, genres, trailers, awards, posters, and watch providers.

### 2. IMDb Suggestion API

**Endpoint:** `https://v3.sg.media-imdb.com/suggestion/x/`

Used to provide movie search suggestions.

Search results are resolved through FlickLedger using IMDb IDs to retrieve complete movie information.

_Note: IMDb's suggestion endpoint is unofficial and undocumented, so its availability and response format may change._

---

## 🏗️ Project Architecture

The application follows a modular structure to keep screens, components, API functions, and state management organized.

```text
src/
│
├── api/
│   └── moviesApi.js
│
├── components/
│   ├── MovieCard.js
│   └── MoviesSection.js
│
├── context/
│   └── WishlistContext.js
│
├── hooks/
│   ├── useTrendingMovies.js
│   ├── usePopularMovies.js
│   ├── useNowPlayingMovies.js
│   ├── useUpcomingMovies.js
│   ├── useTopRatedMovies.js
│   ├── useSearchMovies.js
│   └── useMovieDetails.js
│
├── navigation/
│   ├── BottomTab.js
│   ├── ExploreStack.js
│   ├── SearchStack.js
│   └── WishlistStack.js
│
├── screens/
│   ├── ExploreScreen.js
│   ├── SearchScreen.js
│   ├── WishlistScreen.js
│   └── MovieDetailsScreen.js
│
└── utils/
    └── posterStorage.js
```

_The structure above represents the main modules; additional files may exist in the project._

---

## 💾 Offline Storage

MovieVerse uses local storage to preserve wishlist data between application sessions.

- **AsyncStorage** stores saved movie information.
- **React Native FS** downloads movie posters into the application's local documents directory.
- Saved movie posters can be displayed using their local file paths.
- Movie trailers and other external content still require an internet connection.

---

## ⚡ Data Fetching & State Management

MovieVerse uses **TanStack React Query** to manage API requests and server state.

Key benefits include:

- Automatic caching of API responses.
- Query-based data management.
- Loading and error state handling.
- Reduced unnecessary network requests.
- Separate query hooks for different movie categories.
- Debounced search input to avoid sending requests on every keystroke.

The wishlist uses React Context for shared application state and AsyncStorage for persistence.

---

## 📱 Screenshots

### Explore

![Explore Screen](screenshots/explore.jpeg)

### Search

![Search Screen](screenshots/search.jpeg)

### Search Results

![Search Results Screen](screenshots/searchresults.jpeg)

### Movie Details

![Movie Details Screen](screenshots/details.jpeg)

### Wishlist

![Wishlist Screen](screenshots/wishlist.jpeg)

---

## 🚀 Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- React Native development environment
- Android Studio and Android SDK (for Android development)

### Installation

**1. Clone the repository**

```bash
[git clone https://github.com/HassanJaved78/MovieVerse.git](https://github.com/HassanJaved78/ReactNative-MovieBrowser-App.git)
```

**2. Navigate to the project directory**

```bash
cd MovieVerse
```

**3. Install dependencies**

```bash
npm install
```

**4. Start Metro**

```bash
npm start
```

**5. Run on Android**

Open another terminal and execute:

```bash
npm run android
```

---

## 🎯 What I Learned

Building MovieVerse helped me develop practical experience with:

- Building mobile applications using React Native CLI.
- Creating reusable and modular components.
- Implementing nested navigation using React Navigation.
- Fetching and displaying remote API data.
- Managing server state with TanStack React Query.
- Integrating multiple API endpoints.
- Implementing search with debouncing.
- Managing global state using React Context.
- Persisting application data with AsyncStorage.
- Downloading and displaying local images using React Native FS.
- Handling asynchronous operations, API errors, and loading states.
- Organizing a scalable React Native project structure.

---

## 🔮 Future Improvements

- Pagination and infinite scrolling.
- Advanced movie filters and sorting.
- Improved search experience.
- Movie recommendations.
- User authentication and cloud wishlist synchronization.
- More detailed movie and cast information.
- UI animations and performance improvements.

---

## 👨‍💻 Developer

**Developed by:** HassanJaved78

**Project:** MovieExplorer

**Built with:** React Native CLI & JavaScript

If you find this project interesting, consider giving the repository a ⭐!

---

_MovieExplorer — Your next favorite movie is just a search away._ 🍿
