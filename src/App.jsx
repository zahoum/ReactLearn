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
      console.error(error);
    }
  };

  return (
    <div className={`container ${theme}`}>
      
      {/* Dark Light Switch */}
      <div className="theme-switch">
        <label className="switch">
          <input type="checkbox" onChange={toggleTheme} />
          <span className="slider"></span>
        </label>
      </div>

      <h1>API Fetcher</h1>

      <div className="search">
        <input
          type="number"
          placeholder="Enter Todo ID"
          onChange={(e) => setInputValue(e.target.value)}
        />

        <button onClick={fetchData}>Search</button>
      </div>

      {data && (
        <div className="result">
          <pre>{JSON.stringify(data, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

export default App;
