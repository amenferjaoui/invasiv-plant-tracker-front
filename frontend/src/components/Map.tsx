import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import { sendImageWithLocation } from "../logic/process_img";
import { useEffect, useState } from "react";
import { PlantIdResponse } from "../types/fetchedInfosType";
import { PlantInfoCard } from "./PlantInfo";

export const Map = () => {
  const [fetchedInfos, setFetchedInfos] = useState<PlantIdResponse>();
  console.log(fetchedInfos?.imgUrl)

  const getFetchedDate = async () => {
    const imageInfo = await sendImageWithLocation();
    setFetchedInfos(imageInfo);
  };

  useEffect(() => {
    getFetchedDate();
  }, []);

  return (
    <>
      <MapContainer
        center={[51.505, -0.09]}
        zoom={13}
        scrollWheelZoom={true}
        style={{ height: "50vh", width: "50vw" }}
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
        {!fetchedInfos ? null : (
          <Marker
            position={[
              Number(fetchedInfos?.latitude),
              Number(fetchedInfos?.longitude),
            ]}
          >
            <Popup>
              <PlantInfoCard
                name={fetchedInfos.name}
                probability={
                  fetchedInfos.probabilty
                }
                img={fetchedInfos.imgUrl}
              ></PlantInfoCard>
            </Popup>
          </Marker>
        )}
      </MapContainer>
    </>
  );
};
