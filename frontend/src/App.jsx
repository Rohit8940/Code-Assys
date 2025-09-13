
import { useState } from "react";
import "./App.css";

const Header = () => (
  <header className="header">
    <h1>Code Assys</h1>
    <p>A Website for Vibe Coders</p>
  </header>
);

const PromptForm = ({ prompt, setPrompt, loading, handleSubmit }) => (
  <form onSubmit={handleSubmit} className="prompt-form">
    <div className="form-group">
      <label htmlFor="prompt">Your Request</label>
      <textarea
        id="prompt"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Enter your question or request here..."
        rows={5}
        disabled={loading}
      />
    </div>
    <button type="submit" disabled={loading}>
      {loading ? (
        <span className="loading-button">
          <svg className="spinner" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <circle className="spinner-circle" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="spinner-path" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Processing...
        </span>
      ) : (
        "Run Agent"
      )}
    </button>
  </form>
);

const ResponseDisplay = ({ response, loading }) => (
  <div className="response-display">
    <h2>
      <svg className="response-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
      </svg>
      Agent Response
    </h2>
    {loading ? (
      <div className="response-loading">
        <div className="loading-spinner"></div>
        <span>Generating response...</span>
      </div>
    ) : (
      <div className="response-content">
        <pre>
          Your Website is Created,Please check the backend folder.
        </pre>
      </div>
    )}
  </div>
);

const App = () => {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    
    setLoading(true);
    setResponse(null);

    try {
      const res = await fetch("http://localhost:8000/run-agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_prompt: prompt }),
      });
      
      if (!res.ok) {
        throw new Error(`Server responded with status ${res.status}`);
      }
      
      const data = await res.json();
      setResponse(data.result);
    } catch (err) {
      console.error("Fetch error:", err);
      setResponse("Error: Unable to connect to the agent service. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <div className="app-content">
        <Header />
        <PromptForm 
          prompt={prompt} 
          setPrompt={setPrompt} 
          loading={loading} 
          handleSubmit={handleSubmit} 
        />
        {(response || loading) && <ResponseDisplay response={response} loading={loading} />}
      </div>
    </div>
  );
};

export default App;