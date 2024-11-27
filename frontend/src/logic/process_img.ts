export async function getInvaisvImg(): Promise<any> {
  try {
    const response = await fetch("http://localhost:3000/getInvasivPlants");
    const result = await response.json();
    console.log(result); 
    return result
  } catch (error) {
    console.error("Error:", error);
    throw error;
  }
}
