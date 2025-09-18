import React, { useState, useEffect } from "react";

const SpeechRecorder = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");

  useEffect(() => {
    if (!("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
      alert("Speech recognition not supported in this browser");
    }
  }, []);

  let recognitionRef;

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      let interimTranscript = "";
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        const transcriptChunk = event.results[i][0].transcript;
        interimTranscript += transcriptChunk + " ";
      }
      setTranscript(interimTranscript);
    };

    recognition.start();
    recognitionRef = recognition;
    setIsRecording(true);

    recognition.onend = () => {
      setIsRecording(false);
    };
  };

  const stopListening = () => {
    recognitionRef && recognitionRef.stop();
    setIsRecording(false);
  };

  return (
    <div style={{ maxWidth: "600px" }}>
      <h2>Speech to Text</h2>
      <button
        onClick={isRecording ? stopListening : startListening}
        style={{
          background: "#3b82f6",
          color: "#fff",
          padding: "10px 20px",
          borderRadius: "5px",
          border: "none",
          marginBottom: "10px"
        }}
      >
        {isRecording ? "Stop" : "Start"} Recording
      </button>
      <textarea
        style={{ width: "100%", height: "200px", padding: "10px" }}
        value={transcript}
        onChange={(e) => setTranscript(e.target.value)}
      />
    </div>
  );
};

export default SpeechRecorder;
