import React from "react";
import { ThemeContext } from "../themeContext/themeContext";
import axios from "axios";
import { useState, useContext } from "react";
import "./App.css";

const App = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [data, setData] = useState(null);
  const [inputValue, setInputValue] = useState("");

  const fetchData = async () => {
    try {
      const response = await axios.get(
        `https://jsonplaceholder.typicode.com/todos/${inputValue}`
      );
      setData(response.data);
    } catch (error) {
      console.error("Error :", error);
    }
  };

  return (
    <div className={`app-container ${theme}`}>
      <div className="card">
        <header>
          <h1>🌐 API Fetcher</h1>
          <button className="theme-btn" onClick={toggleTheme}>
            {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
          </button>
        </header>

        <main>
          <div className="search-box">
            <input
              type="number"
              placeholder="Enter Todo ID (1-200)"
              onChange={(e) => setInputValue(e.target.value)}
            />
            <button className="fetch-btn" onClick={fetchData}>
              Fetch
            </button>
          </div>

          {data && (
            <div className="result">
              <h3>Result</h3>
              <pre>{JSON.stringify(data, null, 2)}</pre>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
