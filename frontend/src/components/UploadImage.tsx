import { useRef } from "react";
import styles from "./upload_image.module.css";

export const UploadImage = () => {
    const fileInputRef = useRef<HTMLInputElement | null>(null); // Type explicite pour TypeScript

    const handleUpload = () => {
        if (fileInputRef.current?.files && fileInputRef.current.files[0]) {
            const file = fileInputRef.current.files[0];
            console.log("Image uploaded:", file);
        } else {
            console.log("No file selected.");
        }
    };

    return (
        <div className={styles.upload_container}>
            <button
                className={styles.uploadButton}
                onClick={() => fileInputRef.current?.click()} // Vérification de null
            >
                <span>Upload an Image</span>
            </button>
            <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                style={{ display: "none" }} // Cache l'input visuellement
                onChange={handleUpload} // Appelle handleUpload après la sélection
            />
        </div>
    );
};
