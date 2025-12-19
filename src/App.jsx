import React from "react";
import { ThemeContext } from "../themeContext/themeContext";
import axios from "axios";
import { useState, useContext } from "react";
import "./App.css";


const App = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [data, setData] = useState(null);

  const [inputValue, setInputValue] = useState("");

  const MyStyle = {
    backgroundColor: theme === "light" ? "#ffffff" : "#333333",
    color: theme === "light" ? "#000000" : "#ffffff",
    minHeight: "100vh",
    padding: "20px",
    transition: "all 0.3s ease",
  };

  const fetchData = async () => {
    try {
      const response = await axios.get(`https://jsonplaceholder.typicode.com/todos/${inputValue}`);
      // console.log(response.data);
      setData(response.data);
    } catch (error) {
      console.error("Error :", error);
    }
  };

  return (
    <div style={MyStyle} className={`app-container ${theme}`}>
      <header>
        <h1>Welcome to the Themed App</h1>
        <button onClick={toggleTheme}>
          Switch to {theme === "light" ? "Dark" : "Light"} Theme
        </button>
      </header>
      <main>
        <input type="text" onChange = {(e) => setInputValue(e.target.value)} />
        <button onClick={fetchData}>recherger</button>
        {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
        {/* {response.data.map((item) => (
          <div key={item.id}>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </div>
        ))} */}

      </main>
    </div>
  );
};

export default App; 
