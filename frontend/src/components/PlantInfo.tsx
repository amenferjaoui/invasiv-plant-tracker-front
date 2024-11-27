import React from "react";

type PlantInfoCardProps = {
  name: string;
  probability: number;
  img:any; 
  isInvasiv: boolean ;
};

export const PlantInfoCard: React.FC<PlantInfoCardProps> = ({ name, probability, img , isInvasiv}) => {
  console.log(img);
  return (
    <div style={styles.card}>
      <img src= {img} style={styles.image} />
      <div style={styles.content}>
        <h2 style={styles.name}>{name}</h2>
        <p style={styles.probability}>Probability: {(probability * 100).toFixed(2)}%</p>
        <p>isInvasiv: {isInvasiv}</p>
      </div>
    </div>
  );
};

const styles = {
  card: {
    display: "flex",
    flexDirection: "column" as "column",
    border: "1px solid #ddd",
    borderRadius: "8px",
    width: "18em",
    height: "18em",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
    overflow: "hidden",
    fontFamily: "Arial, sans-serif",
  },
  image: {
    height: "8em",
    objectFit: "cover" as "cover",
  },
  content: {
    padding: "16px",
  },
  name: {
    fontSize: "1.5rem",
    margin: "0 0 8px 0",
  },
  probability: {
    fontSize: "1rem",
    color: "#555",
  },
};
