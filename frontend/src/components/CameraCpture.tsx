import React, { useRef, useState, useEffect } from "react";
import { PlantInfoCard } from "./PlantInfo";
import { ProcessedImage } from "../types/fetchedInfosType";
import styles from "./map.module.css";

export const CameraCapture: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const [imageUrl, setImageUrl] = useState<string | null>(null);
  let imageUrl1 = "";
  const [plantInfo, setPlantInfo] = useState<ProcessedImage>();
  const [coords, setCoords] = useState({ longitude: 0, latitude: 0 });

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(setPosition);
    }
  }, []);

  function setPosition(position: GeolocationPosition) {
    setCoords({
      longitude: position.coords.longitude,
      latitude: position.coords.latitude,
    });
  }

  const plantInfoFetch = async (longitude: number, latitude: number) => {
    const imageBase64 = imageUrl1?.split(",")[1];

    console.log(imageBase64);

    const response = await fetch(
      "https://x3r3cf19-3000.euw.devtunnels.ms/process-image",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          image: imageBase64,
          latitude: latitude,
          longitude: longitude,
        }),
      }
    );

    setPlantInfo(await response.json());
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
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const video = videoRef.current;

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(setPosition);
    }

    if (canvas && context && video) {
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL("image/png");
      imageUrl1 = dataUrl;
      setImageUrl(dataUrl);
      plantInfoFetch(coords.longitude, coords.latitude);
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
        aria-label="Take photo"
      />

      {imageUrl && (
        <div className={styles.capturedImageContainer}>
          <h2 className={styles.capturedTitle}>Captured Photo</h2>
          <img
            ref={imgRef}
            src={imageUrl}
            alt="Captured plant"
            className={styles.capturedImage}
          />
        </div>
      )}

      {plantInfo && (
        <PlantInfoCard
          isInvasiv={Boolean(plantInfo?.isInvasiv)}
          name={String(plantInfo?.name)}
          probability={Number(plantInfo?.probability)}
          img={String(plantInfo?.imgUrl)}
        ></PlantInfoCard>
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
