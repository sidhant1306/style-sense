import { useRef, useState, useEffect } from 'react';

export const CameraCapture = ({ onPhotoTaken }) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [preview, setPreview] = useState(null);
  const [stream, setStream] = useState(null);

  const openCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' }
      });
      setStream(mediaStream);
      setCameraOpen(true);
    } catch {
      alert('Please allow camera access');
    }
  };

  useEffect(() => {
    if (cameraOpen && stream && videoRef.current) {
      videoRef.current.srcObject = stream;
    }
  }, [cameraOpen, stream]);

  const stopCamera = () => {
    videoRef.current?.srcObject?.getTracks().forEach(track => track.stop());
    setCameraOpen(false);
  };

  const capturePhoto = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);

    canvas.toBlob(blob => {
      const file = new File([blob], 'face.jpg', { type: 'image/jpeg' });
      setPreview(URL.createObjectURL(blob));
      onPhotoTaken(file);
      stopCamera();
    }, 'image/jpeg');
  };

  return (
    <div>
      {!cameraOpen && !preview && (
        <button type="button" onClick={openCamera} className="camera-trigger">
          📷 Click to open camera and capture your face
        </button>
      )}

      {cameraOpen && (
        <div className="camera-viewport">
          <video ref={videoRef} autoPlay playsInline className="camera-video" />
          <div className="camera-overlay">
            <div className="camera-oval" />
          </div>
          <p className="camera-guide">Align your face inside the oval</p>
          <button type="button" onClick={capturePhoto} className="camera-shutter" />
          <button type="button" onClick={stopCamera} className="camera-cancel">Cancel</button>
        </div>
      )}

      {preview && (
        <div className="camera-preview">
          <img src={preview} alt="Captured face" className="camera-preview-img" />
          <button
            type="button"
            onClick={() => { setPreview(null); openCamera(); }}
            className="camera-retake"
          >
            Retake
          </button>
        </div>
      )}

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};
