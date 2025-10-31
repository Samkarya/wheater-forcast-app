# React Weather Forecast Application

This project is a responsive and visually appealing weather forecast application built with React. It was developed to showcase a strong command of modern front-end technologies, with a particular focus on advanced CSS, responsive design, and asynchronous API communication.

## ✨ Key Features

This application demonstrates a variety of my skills, including:

-   **Advanced CSS & Styling**:
    -   Complex layouts using CSS Grid and Flexbox.
    -   A sleek "glassmorphism" effect for card components.
    -   Custom animations, transitions, and hover effects for an interactive user experience.
    -   Use of `clamp()` for fluid typography and spacing.

-   **Responsive & Mobile-First Design**:
    -   The UI is fully responsive and adapts seamlessly to various screen sizes, from small mobile devices to large desktop screens.
    -   Media queries are used extensively to refactor layouts for optimal viewing on every device.

-   **Asynchronous API Fetching**:
    -   Integrates with a live weather API (`weatherapi.com`) to fetch real-time and forecast data.
    -   Uses the browser's Geolocation API to get the user's current location, with a fallback to a default location.
    -   Features a clean loading state while data is being fetched and handles potential API errors gracefully.

-   **React Skills & Modern JavaScript**:
    -   Built with functional components and React Hooks (`useState`, `useEffect`).
    -   A modular project structure with reusable components for different UI sections (e.g., `AirQualityIndexCard`, `DailyForecastCard`).
    -   Utilizes ES6+ features for clean and efficient code.
    -   Dynamic data visualization with the `recharts` library for forecast charts.

## 🛠️ Tech Stack

-   **Framework**: React
-   **Styling**: CSS3 (with Grid, Flexbox, and custom properties)
-   **Data Fetching**: Browser `fetch` API
-   **Charts**: `recharts`
-   **Build Tool**: Vite

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

-   Node.js (v16 or later)
-   npm or yarn

### Installation

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/Samkarya/wheater-forcast-app.git
    ```
2.  **Navigate to the project directory:**
    ```sh
    cd wheater-forcast-app
    ```
3.  **Install NPM packages:**
    ```sh
    npm install
    ```
4.  **Set up environment variables:**
    -   Create a `.env` file in the root of the project.
    -   Add your API key from a weather data provider (like weatherapi.com):
    ```
    VITE_API_KEY=your_api_key_here
    VITE_BASE_URL=http://api.weatherapi.com/v1/forecast.json
    ```
5.  **Run the development server:**
    ```sh
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

## 📂 Project Structure

The project is organized into a modular `Components` directory, ensuring that each piece of the UI is isolated, reusable, and easy to maintain.