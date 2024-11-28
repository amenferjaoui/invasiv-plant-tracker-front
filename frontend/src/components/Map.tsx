import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { getInvaisvImg } from "../logic/process_img";
import { useEffect, useState } from "react";
import { PlantIdResponse } from "../types/fetchedInfosType";
import { PlantInfoCard } from "./PlantInfo";
import styles from "./map.module.css";

export const Map = () => {
  const [fetchedInfos, setFetchedInfos] = useState<PlantIdResponse[]>([]);

  const getFetchedDate = async () => {
    const imageInfo = await getInvaisvImg();
    console.log(imageInfo);
    setFetchedInfos(imageInfo);
  };

  useEffect(() => {
    getFetchedDate();
  }, []);

  return (
    <div className={styles.mapWrapper}>
      <MapContainer
        center={[51.505, -0.09]}
        zoom={13}
        scrollWheelZoom={true}
        touchZoom={true}
        dragging={true}
        doubleClickZoom={true}
        zoomControl={true}
        className={styles.map}
        minZoom={3}
        maxZoom={18}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[51.505, -0.09]}>
          <Popup>
            A pretty CSS3 popup. <br /> Easily customizable.
          </Popup>
        </Marker>
        {fetchedInfos.map((item, index) => {
          return (
            <Marker
              position={[Number(item.latitude), Number(item.longitude)]}
              key={index}
            >
              <Popup>
                <PlantInfoCard
                  isInvasiv={Boolean(item.is_invasive)}
                  name={item.name}
                  probability={item.probability}
                  img={item.img_url}
                />
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
};
