import React from "react";
import styles from "./map.module.css";

type PlantInfoCardProps = {
  name: string;
  probability: number;
  img: any;
  isInvasiv: boolean;
};

export const PlantInfoCard: React.FC<PlantInfoCardProps> = ({
  name,
  probability,
  img,
  isInvasiv,
}) => {
  return (
    <div className={styles.plantCard}>
      <img src={img} className={styles.plantImage} alt={name} />
      <div className={styles.plantContent}>
        <h2 className={styles.plantName}>{name}</h2>
        <p className={styles.plantProbability}>
          Probability: {(probability * 100).toFixed(1)}%
          <div className={styles.probabilityBar}>
            <div
              className={styles.probabilityFill}
              style={{ width: `${probability * 100}%` }}
            />
          </div>
          <p>isInvasiv: {isInvasiv}</p>
        </p>
      </div>
    </div>
  );
};
