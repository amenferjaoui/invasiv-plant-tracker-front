import { useRef } from "react";
import styles from "./upload_image.module.css";
import * as exifr from "exifr";

export const UploadImage = () => {
    const fileInputRef = useRef<HTMLInputElement | null>(null);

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

                    console.log("GPS Coordinates:", { latitude, longitude });
                } else {
                    console.log("No GPS data found in the image.");
                }
            } catch (error) {
                console.error("Error reading EXIF data:", error);
            }
        } else {
            console.log("No file selected.");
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
        </div>
    );
};
