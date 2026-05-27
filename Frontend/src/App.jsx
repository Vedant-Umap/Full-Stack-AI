import React, { useState } from "react";
import axios from "axios";
// Library to make HTTP requests to the backend API
import './App.css';

function App() {

  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    // Call the backend API to get the response from Gemini
    console.log(event.target.value);
    setPrompt(event.target.value);
  }

  console.log(response);

  async function generateResponse(event) {
    setLoading(true);
    const res = await axios.post("http://localhost:8000/generate", { prompt: prompt })
    setResponse(res.data.response);
    setLoading(false);
  }

  return (
    <div className="container">
      <center><h1>Full Stack AI App</h1>
        <textarea onChange={handleChange} placeholder="Enter your prompt here..."></textarea>
        <br></br>
        <button onClick={generateResponse} disabled={loading}>
          {loading ? "Generating..." : "Generate"}
        </button>

        <div className="response-box">
          <h1>AI Response from Gemini</h1>
          <p>{response}</p>
        </div>
      </center>
    </div>

  )
}

export default App 