import React, { useRef, useState, useEffect } from "react";
import { PlantInfoCard } from "./PlantInfo";
import { ProcessedImage } from "../types/fetchedInfosType";
import styles from "./map.module.css";

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

interface ApiResponse {
  status: 'identified' | 'unidentified' | 'error';
  message?: string;
  name?: string;
  probability?: number;
  isInvasiv?: boolean;
  latitude?: number;
  longitude?: number;
  imgUrl?: string;
}

export const CameraCapture: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [plantInfo, setPlantInfo] = useState<ProcessedImage>();
  const [coords, setCoords] = useState<{ longitude: number | null; latitude: number | null }>({
    longitude: null,
    latitude: null
  });
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isGettingLocation, setIsGettingLocation] = useState(true);

  // Get location when component mounts and update periodically
  useEffect(() => {
    const getLocation = () => {
      if (navigator.geolocation) {
        setIsGettingLocation(true);
        navigator.geolocation.getCurrentPosition(
          (position) => {
            setCoords({
              longitude: position.coords.longitude,
              latitude: position.coords.latitude
            });
            setIsGettingLocation(false);
          },
          (error) => {
            console.error("Error getting location:", error);
            setError("Impossible d'obtenir votre position. Veuillez activer la géolocalisation.");
            setIsGettingLocation(false);
          }
        );
      } else {
        setError("La géolocalisation n'est pas supportée par votre navigateur.");
        setIsGettingLocation(false);
      }
    };

    getLocation();
    // Update location every 30 seconds
    const intervalId = setInterval(getLocation, 30000);

    return () => clearInterval(intervalId);
  }, []);

  const plantInfoFetch = async (imageBlob: Blob) => {
    if (!coords.latitude || !coords.longitude) {
      setError("Position GPS non disponible. Veuillez réessayer.");
      return;
    }

    try {
      setIsProcessing(true);
      setError(null);

      console.log("Preparing form data with coordinates:", coords);
      const formData = new FormData();
      formData.append('image', imageBlob, 'plant.jpg');
      formData.append('latitude', coords.latitude.toString());
      formData.append('longitude', coords.longitude.toString());

      console.log("Sending request to:", `${API_URL}/process-image`);
      const response = await fetch(`${API_URL}/process-image`, {
        method: "POST",
        body: formData,
      });

      const data: ApiResponse = await response.json();
      console.log("Received response:", data);

      if (data.status === 'error' || data.status === 'unidentified') {
        setError(data.message || "Une erreur s'est produite");
        setPlantInfo(undefined);
        return;
      }

      if (data.status === 'identified' && data.imgUrl) {
        // Update the imgUrl to include the API_URL if it's a relative path
        if (data.imgUrl.startsWith('/')) {
          data.imgUrl = `${API_URL}${data.imgUrl}`;
        }

        setPlantInfo({
          name: data.name || '',
          probability: data.probability || 0,
          isInvasiv: data.isInvasiv || false,
          imgUrl: data.imgUrl,
          latitude: coords.latitude,
          longitude: coords.longitude
        });
        setError(null);
      }
    } catch (error) {
      console.error("Error processing image:", error);
      setError("Une erreur s'est produite lors du traitement de l'image");
      setPlantInfo(undefined);
    } finally {
      setIsProcessing(false);
    }
  };

  useEffect(() => {
    const getCameraStream = async () => {
      const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
      const constraint = isMobile
        ? { video: { facingMode: { exact: "environment" } } }
        : { video: true };
      try {
        const stream = await navigator.mediaDevices.getUserMedia(constraint);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error("Error accessing camera:", error);
        setError("Impossible d'accéder à la caméra");
      }
    };

    getCameraStream();

    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        const tracks = stream.getTracks();
        tracks.forEach((track) => track.stop());
      }
    };
  }, []);

  const captureImage = () => {
    if (!coords.latitude || !coords.longitude) {
      setError("Position GPS non disponible. Veuillez réessayer.");
      return;
    }

    setError(null);
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const video = videoRef.current;

    if (canvas && context && video) {
      try {
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.8);
        setImageUrl(dataUrl);
        
        canvas.toBlob((blob) => {
          if (blob) {
            plantInfoFetch(blob);
          } else {
            throw new Error("Impossible de convertir l'image");
          }
        }, "image/jpeg", 0.8);
      } catch (error) {
        console.error("Error capturing image:", error);
        setError("Impossible de capturer l'image");
      }
    }
  };

  return (
    <div className={styles.cameraContainer}>
      <h1 className={styles.title}>Capture Plant Photo</h1>

      <div className={styles.videoContainer}>
        <video
          ref={videoRef}
          className={styles.video}
          autoPlay
          playsInline
        ></video>
      </div>

      <button
        className={styles.captureButton}
        onClick={captureImage}
        disabled={isProcessing || isGettingLocation || !coords.latitude || !coords.longitude}
        aria-label="Take photo"
      />

      {isGettingLocation && (
        <div className={styles.processing}>
          Obtention de la position GPS...
        </div>
      )}

      {isProcessing && (
        <div className={styles.processing}>
          Analyse de l'image en cours...
        </div>
      )}

      {error && (
        <div className={styles.error}>
          {error}
        </div>
      )}

      {imageUrl && !error && (
        <div className={styles.capturedImageContainer}>
          <h2 className={styles.capturedTitle}>Photo capturée</h2>
          <img
            ref={imgRef}
            src={imageUrl}
            alt="Plante capturée"
            className={styles.capturedImage}
          />
        </div>
      )}

      {plantInfo && (
        <PlantInfoCard
          isInvasiv={plantInfo.isInvasiv}
          name={plantInfo.name}
          probability={plantInfo.probability}
          img={plantInfo.imgUrl}
        />
      )}

      <canvas
        ref={canvasRef}
        width="640"
        height="480"
        style={{ display: "none" }}
      ></canvas>
    </div>
  );
};
