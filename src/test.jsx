
import { useState } from "react";
import axios from "axios";
import "../src/test.css";

const API_URL = import.meta.env.VITE_API_URL;

function App() {

    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);

    const addResult = (name, data, success) => {
        setResults(prev => [
            {
                name,
                data,
                success,
                time: new Date().toLocaleTimeString()
            },
            ...prev
        ]);
    };

    const testAPI = async () => {

        if (!API_URL) {
            addResult("API Configuration", "VITE_API_URL is missing", false);
            return;
        }

        setLoading(true);
        setResults([]);

        try {
            console.log("Frontend Origin:", window.location.origin);
            console.log("Backend URL:", API_URL);
            // Test 1: API connectivity
            try {
                const response = await axios.get(
                    `${API_URL}?action=health`,
                    { withCredentials: true }
                );

                addResult("API Connection", response.data, true);

            } catch (error) {
                addResult("API Connection", error.message, false);
            }

            // Test 2: PHP session
            try {
                const response = await axios.get(
                    `${API_URL}?action=session`,
                    { withCredentials: true }
                );

                addResult("PHP Session", response.data, true);

            } catch (error) {
                addResult("PHP Session", error.message, false);
            }

            // Test 3: PHP session persistence
            try {
                const response = await axios.get(
                    `${API_URL}?action=session`,
                    { withCredentials: true }
                );

                addResult("Session Persistence", response.data, true);

            } catch (error) {
                addResult("Session Persistence", error.message, false);
            }

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="test-container">

            <h1>PHP API Connectivity Test</h1>

            <p>
                Testing React frontend with PHP backend
            </p>

            <div className="api-url">
                API: {API_URL || "API URL not configured"}
            </div>

            <button
                onClick={testAPI}
                disabled={loading}
            >
                {loading ? "Testing..." : "Start API Test"}
            </button>

            <div className="results">

                {results.map((item, index) => (

                    <div
                        className={`result ${item.success ? "success" : "error"}`}
                        key={index}
                    >

                        <h3>{item.name}</h3>

                        <span>
                            {item.success ? "SUCCESS" : "FAILED"}
                        </span>

                        <pre>
                            {typeof item.data === "object"
                                ? JSON.stringify(item.data, null, 2)
                                : item.data}
                        </pre>

                        <small>{item.time}</small>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default App;
