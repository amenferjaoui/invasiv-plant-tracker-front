import React, { useRef, useState, useEffect } from "react";
import { BasicModal } from "./Modal";
import { PlantInfoCard } from "./PlantInfo";
import { PlantIdResponse } from "../types/fetchedInfosType";

export const CameraCapture: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const [plantInfo, setPlantInfo] = useState<PlantIdResponse>();

  console.log(plantInfo);

  const plantInfoFetch = async () => {
    const imageBase64 = imageUrl?.split(",")[1];

    //   const response = await fetch("http://localhost:3000/process-image", {
    //     method: "POST",
    //     headers: {
    //       "Content-Type": "application/json",
    //     },

    //     body: JSON.stringify({
    //       image: imageBase64,
    //       latitude: 46.316584,
    //       longitude: 108.750945,
    //     }),
    //   });

    //   setPlantInfo(await response.json());
    // };

    const response = await fetch(
      "https://x3r3cf19-3000.euw.devtunnels.ms/process-image",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          image: imageBase64,
          latitude: 46.316584,
          longitude: 108.750945,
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
        console.error("Fehler beim Zugriff auf die Kamera:", error);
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

    if (canvas && context && video) {
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL("image/png");
      setImageUrl(dataUrl);
    }

    plantInfoFetch();
  };

  return (
    <div>
      <h1>Foto mit der Kamera aufnehmen</h1>

      <video
        ref={videoRef}
        width="640"
        height="480"
        autoPlay
        playsInline
      ></video>

      <button onClick={captureImage}>Foto aufnehmen</button>

      {imageUrl && (
        <div>
          <h2>Aufgenommenes Foto</h2>
          <img
            ref={imgRef}
            src={imageUrl}
            alt="Aufgenommenes Foto"
            width="300"
          />
        </div>
      )}

      <PlantInfoCard
        isInvasiv = {Boolean(plantInfo?.is_invasive)}
        name={String(plantInfo?.name)}
        probability={Number(plantInfo?.probability)}
        img={String(plantInfo?.img_url)}
      ></PlantInfoCard>

      <canvas
        ref={canvasRef}
        width="640"
        height="480"
        style={{ display: "none" }}
      ></canvas>
    </div>
  );
};
