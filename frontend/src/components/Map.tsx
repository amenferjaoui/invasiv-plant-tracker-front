import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import { sendImageWithLocation } from "../logic/process_img";
import { PlantInfo } from "./PlantInfo";

export const Map = () => {
  const imageInfo =  sendImageWithLocation();
  console.log(imageInfo);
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
      </MapContainer>
      <PlantInfo name= {"plant"} ></PlantInfo>
    </>
  );
};
