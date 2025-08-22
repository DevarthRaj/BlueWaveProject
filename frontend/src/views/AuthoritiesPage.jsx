import { useState } from "react";

export default function AuthoritiesPage() {
  const [result, setResult] = useState(null);

  const handleCheck = async () => {
    try {
      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          "feature1": 1.2,
          "feature2": 3.4,
          "feature3": 0.9,
        }),
      });

      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error("Error:", err);
    }
  };

  return (
    <div>
      <h2>Authorities Dashboard</h2>
      <button onClick={handleCheck}>Run Prediction</button>

      {result && (
        <div>
          <p><strong>Prediction:</strong> {result.prediction}</p>
          <p><strong>Confidence:</strong> {result.confidence}</p>
        </div>
      )}
    </div>
  );
}
