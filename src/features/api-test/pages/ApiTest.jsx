
import { useState } from "react";
import api from "../../../services/api/axiosInstance";
import API_ENDPOINTS from "../../../services/api/apiEndpoints";

const ApiTest = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const testSkillsAPI = async () => {
    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const response = await api.get(
        API_ENDPOINTS.SKILLS.BASE
      );

      setResult({
        status: response.status,
        statusText: response.statusText,
        data: response.data,
        success: true,
      });

    } catch (err) {
      setError({
        message: err.message,
        status: err.response?.status || null,
        data: err.response?.data || null,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>TCD API Connectivity Test</h1>

      <p>
        Backend URL: http://localhost:5000/api/v1
      </p>

      <button
        onClick={testSkillsAPI}
        disabled={loading}
        style={{
          padding: "12px 24px",
          background: "#2563eb",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        {loading ? "Testing API..." : "Test Skills API"}
      </button>

      {result && (
        <div style={{ marginTop: "25px" }}>
          <h3 style={{ color: "green" }}>
            API Working Successfully
          </h3>

          <p>
            HTTP Status: {result.status}
          </p>

          <p>
            Status Text: {result.statusText}
          </p>

          <h4>API Response:</h4>

          <pre
            style={{
              background: "#f1f5f9",
              padding: "20px",
              borderRadius: "8px",
              overflowX: "auto",
              color: "#111827",
            }}
          >
            {JSON.stringify(result.data, null, 2)}
          </pre>
        </div>
      )}

      {error && (
        <div style={{ marginTop: "25px" }}>
          <h3 style={{ color: "red" }}>
            API Request Failed
          </h3>

          <p>Error: {error.message}</p>

          <p>
            HTTP Status: {error.status || "No response"}
          </p>

          <pre
            style={{
              background: "#fee2e2",
              padding: "20px",
              borderRadius: "8px",
              overflowX: "auto",
              color: "#111827",
            }}
          >
            {JSON.stringify(error.data, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};

export default ApiTest;
