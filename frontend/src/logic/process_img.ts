import { PlantIdResponse } from "../types/fetchedInfosType";

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export async function getInvaisvImg(): Promise<PlantIdResponse[]> {
  try {
    const response = await fetch(`${API_URL}/getInvasivPlants`);
    if (!response.ok) {
      throw new Error('Failed to fetch invasive plants');
    }
    const result = await response.json();
    
    // Update image URLs to include API_URL if they're relative paths
    // and ensure we only return invasive plants
    return result
      .filter((item: PlantIdResponse) => item.is_invasive)
      .map((item: PlantIdResponse) => ({
        ...item,
        img_url: item.img_url?.startsWith('/') ? `${API_URL}${item.img_url}` : item.img_url
      }));
  } catch (error) {
    console.error("Error fetching invasive plants:", error);
    throw error;
  }
}
