import axios from "axios";
import { useState } from "react";

const AudioTranscriber = () => {
    const [transcription, setTranscription] = useState('');
    const [audioFile, setAudioFile] = useState(null);
    const handleAudioFileChange = (event) => {
        setAudioFile(event.target.files[0]);
    }
    const handleTranscribe = async () => {
        const formData = new FormData();
        formData.append('file', audioFile);

        // fetch('http://localhost:8080/api/transcribe', {
        //     method: 'POST',
        //     body: formData
        // })
        // .then(response => response.json())
        // .then(data => {
        //     setTranscription(data.transcription);
        // })
        // .catch(error => {
        //     console.error(error);
        // })

        try {
            const response = await axios
          .post("http://localhost:8080/api/transcribe", formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          })
            setTranscription(response.data);
          }
          catch(error) {
            console.error("Error transcribing", error);
          }
    }
    return (
        <div className="container">
            <h1>Audio Transcriber</h1>
            <div className="file-input">
                <input type="file" accept="audio/*" onChange={handleAudioFileChange} />
            </div>
            <button className="upload-btn" onClick={handleTranscribe}>Upload and Transcribe</button>
            <div className="transcription-result">
                <h2>Transcription Result</h2>
                <p>{transcription}</p>
            </div>
        </div>
    )
}

export default AudioTranscriber;
