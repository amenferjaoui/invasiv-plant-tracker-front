import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { getInvaisvImg } from "../logic/process_img";
import { useEffect, useState } from "react";
import { PlantIdResponse } from "../types/fetchedInfosType";
import { PlantInfoCard } from "./PlantInfo";
import styles from "./map.module.css";

// Type for grouped plants
interface GroupedPlants {
  [key: string]: PlantIdResponse[];
}

export const Map = () => {
  const [fetchedInfos, setFetchedInfos] = useState<PlantIdResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Default center of France
  const defaultCenter: [number, number] = [46.227638, 2.213749];

  // Function to group plants by location
  const groupPlantsByLocation = (plants: PlantIdResponse[]): GroupedPlants => {
    return plants.reduce((acc: GroupedPlants, plant) => {
      const key = `${plant.latitude},${plant.longitude}`;
      if (!acc[key]) {
        acc[key] = [];
      }
      acc[key].push(plant);
      return acc;
    }, {});
  };

  // Fetch invasive plants data
  useEffect(() => {
    const getFetchedData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const imageInfo = await getInvaisvImg();
        setFetchedInfos(imageInfo);
      } catch (error) {
        console.error("Error fetching invasive plants:", error);
        setError("Erreur lors de la récupération des plantes invasives.");
      } finally {
        setIsLoading(false);
      }
    };

    getFetchedData();
  }, []);

  // Group plants by location
  const groupedPlants = groupPlantsByLocation(fetchedInfos);

  return (
    <div className={styles.mapWrapper}>
      {error && <div className={styles.error}>{error}</div>}
      {isLoading ? (
        <div className={styles.loading}>Chargement de la carte...</div>
      ) : (
        <MapContainer
          center={defaultCenter}
          zoom={6}
          scrollWheelZoom={true}
          className={styles.map}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Markers for grouped plants */}
          {Object.entries(groupedPlants).map(([coords, plants]) => {
            const [lat, lng] = coords.split(',').map(Number);
            return (
              <Marker
                position={[lat, lng]}
                key={coords}
              >
                <Popup>
                  <div className={styles.multiplePopup}>
                    <h3>Plantes invasives à cet endroit :</h3>
                    <div className={styles.plantsList}>
                      {plants.map((plant, index) => (
                        <div key={index} className={styles.plantItem}>
                          <PlantInfoCard
                            isInvasiv={true}
                            name={plant.name}
                            probability={plant.probability}
                            img={plant.img_url}
                          />
                          {index < plants.length - 1 && (
                            <hr className={styles.plantDivider} />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      )}
    </div>
  );
};
