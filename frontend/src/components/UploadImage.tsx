import { useRef, useState } from "react";
import { PlantMatch } from "../types/fetchedInfosType";
import styles from "./upload_image.module.css";
import * as exifr from "exifr";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export const UploadImage = () => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [plantMatches, setPlantMatches] = useState<PlantMatch[]>([]);
  

  const [coords, setCoords] = useState<{ latitude: number | null; longitude: number | null }>({
    latitude: null,
    longitude: null,
  });
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const handleUpload = async () => {
    if (fileInputRef.current?.files && fileInputRef.current.files[0]) {
      const file = fileInputRef.current.files[0];
      console.log("Image uploaded:", file);

      try {
        // Extract EXIF metadata, including GPS
        const metadata = await exifr.parse(file, { gps: true });
        if (metadata?.GPSLatitude && metadata?.GPSLongitude) {
          const { GPSLatitude, GPSLongitude, GPSLatitudeRef, GPSLongitudeRef } = metadata;

          // Convert GPS data to decimal format
          const latitude = convertDMSToDD(GPSLatitude, GPSLatitudeRef);
          const longitude = convertDMSToDD(GPSLongitude, GPSLongitudeRef);

          setCoords({ latitude, longitude });
          console.log("GPS Coordinates:", { latitude, longitude });

          // Convert image to Data URL for preview
          const reader = new FileReader();
          reader.onload = async () => {
            setImageUrl(reader.result as string);
            await plantInfoFetch(file, latitude, longitude);
          };
          reader.readAsDataURL(file);
        } else {
          setError("Aucune donnée GPS trouvée dans l'image.");
          console.log("No GPS data found in the image.");
        }
      } catch (error) {
        console.error("Error reading EXIF data:", error);
        setError("Erreur lors de la lecture des métadonnées EXIF.");
      }
    } else {
      setError("Aucun fichier sélectionné.");
    }
  };

  // Helper function to convert DMS to decimal degrees
  const convertDMSToDD = (dms: number[], ref: string) => {
    const [degrees, minutes, seconds] = dms;
    let dd = degrees + minutes / 60 + seconds / 3600;
    if (ref === "S" || ref === "W") {
      dd *= -1;
    }
    return dd;
  };

  const plantInfoFetch = async (imageBlob: Blob, latitude: number, longitude: number) => {
    try {
      setIsProcessing(true);
      setError(null);

      console.log("Preparing form data with coordinates:", { latitude, longitude });
      const formData = new FormData();
      formData.append("image", imageBlob, "plant.jpg");
      formData.append("latitude", latitude.toString());
      formData.append("longitude", longitude.toString());

      console.log("Sending request to:", `${API_URL}/process-image`);
      const response = await fetch(`${API_URL}/process-image`, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      console.log("Received response:", data);

      if (data.status === "error" || data.status === "unidentified") {
        setError(data.message || "Une erreur s'est produite");
        setPlantMatches([]);
      } else if (data.status === "identified" && data.results?.length > 0) {
        console.log("Plant matches found:", data.results);
        // Tu peux ici gérer les correspondances si besoin
      }
    } catch (error) {
      console.error("Error processing image:", error);
      setError("Une erreur s'est produite lors du traitement de l'image");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className={styles.upload_container}>
      <button
        className={styles.uploadButton}
        onClick={() => fileInputRef.current?.click()}
      >
        <span>Upload an Image</span>
      </button>
      <input
        type="file"
        ref={fileInputRef}
        accept="image/*"
        style={{ display: "none" }}
        onChange={handleUpload}
      />

      {isProcessing && <div className={styles.processing}>Analyse de l'image en cours...</div>}
      {error && <div className={styles.error}>{error}</div>}
      {imageUrl && !error && (
        <div className={styles.capturedImageContainer}>
          <h2 className={styles.capturedTitle}>Image téléchargée</h2>
          <img src={imageUrl} alt="Image téléchargée" className={styles.capturedImage} />
        </div>
      )}
    </div>
  );
};
