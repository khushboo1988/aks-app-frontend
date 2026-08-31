import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const checkBackend = async () => {
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/api/health`);
      const data = await response.json();
      setMessage(data.message);
    } catch (error) {
      setMessage("Backend connection failed");
    }

    setLoading(false);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>?? AKS Frontend</h1>
      <p>Check your backend connection</p>

      <button onClick={checkBackend}>
        {loading ? "Connecting..." : "Check Backend"}
      </button>

      <h3>{message}</h3>

      <p>Backend API: {API_URL}</p>
    </div>
  );
}

export default App;
