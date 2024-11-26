import { FC } from "react";

interface plantInfoProps {
  name: string;
}

export const PlantInfo: FC<plantInfoProps> = ({ name }) => {
  return <div>{name}</div>;
};
