export async function getInvaisvImg(): Promise<any> {
  try {
    const response = await fetch("https://x3r3cf19-3000.euw.devtunnels.ms/getInvasivPlants");
    const result = await response.json();
    console.log(result); 
    return result
  } catch (error) {
    console.error("Error:", error);
    throw error;
  }
}
