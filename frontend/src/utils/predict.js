// frontend/src/utils/predict.js

export async function getPrediction(inputData) {
  try {
    const response = await fetch("http://127.0.0.1:5000/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(inputData),
    });

    if (!response.ok) {
      throw new Error("Failed to fetch prediction");
    }

    return await response.json();
  } catch (error) {
    console.error("Prediction error:", error);
    return { error: error.message };
  }
}
