import React from "react";
import SpeechRecorder from "./SpeechRecorder";

function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f9fafb",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <SpeechRecorder />
    </div>
  );
}

export default App;
