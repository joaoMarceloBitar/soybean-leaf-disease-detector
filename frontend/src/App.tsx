import { useState } from 'react'
import './App.css'

function App() {
  const [result, setResult] = useState("");
  const [image, setImage] = useState<File | null>(null);

  async function testeDoenca() {

    if (!image) return;

    const formData = new FormData();
    formData.append("image", image);

    try {
      const response = await fetch("http://localhost:3080/infer", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      setResult(data.predictedClass);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Detector de Doenças</h1>

      <input
        type="file"
        accept="image/*"
        onChange={(e) => {
          if (e.target.files && e.target.files[0]) {
            setImage(e.target.files[0]);
          }
        }}
      />

      <button onClick={testeDoenca} style={{ marginLeft: 10 }}>
        Enviar
      </button>

      <h2>Resultado:</h2>
      <p>{result}</p>
    </div>
  );
}

export default App
