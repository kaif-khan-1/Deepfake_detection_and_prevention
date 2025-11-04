import React, { useState } from 'react';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import './DeepfakeDetection.css';

const API_URL = 'http://localhost:5000/api';

export const DeepfakeDetection = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    setResult(null);
    setError(null);
  };

  const handleUpload = async () => {
    if (!file) {
      setError('Please select a file');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    setLoading(true);
    setError(null);

    try {
      const endpoint = file.type.startsWith('image') ? 'analyze/image' : 'analyze/video';
      const response = await fetch(`${API_URL}/${endpoint}`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Analysis failed');
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getResultDisplay = () => {
    if (!result) return null;

    if ('confidence' in result) {
      // Image result
      const confidence = (result.confidence * 100).toFixed(2);
      const isReal = result.result === 'Real';
      return (
        <div className={`result-box ${isReal ? 'real' : 'fake'}`}>
          <h3>{result.result}</h3>
          <p>Confidence: {confidence}%</p>
        </div>
      );
    } else {
      // Video result
      return (
        <div className="result-box">
          <h3>Analysis Complete</h3>
          <p>{result.result}</p>
        </div>
      );
    }
  };

  return (
    <div className="detection-container">
      <Card className="detection-card">
        <h2>Deepfake Detection</h2>
        <div className="upload-section">
          <Input
            type="file"
            accept="image/*, video/*"
            onChange={handleFileChange}
            className="file-input"
          />
          <Button
            onClick={handleUpload}
            disabled={!file || loading}
            className="upload-button"
          >
            {loading ? 'Analyzing...' : 'Analyze File'}
          </Button>
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {getResultDisplay()}
      </Card>
    </div>
  );
};

export default DeepfakeDetection;