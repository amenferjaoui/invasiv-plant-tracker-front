import testImage from "../assets/test.jpeg";

function getImageBase64(img: HTMLImageElement): Promise<string> {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement("canvas");
    canvas.width = img.width;
    canvas.height = img.height;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.drawImage(img, 0, 0);
      resolve(canvas.toDataURL("image/png"));
    } else {
      reject(new Error("Canvas context is not available"));
    }
  });
}

export async function getInvasivImagesInfos(): Promise<any> {
  const latitude = 40.7128;
  const longitude = -74.006;

  try {
    const img = new Image();
    img.src = testImage;

    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = (error) =>
        reject(new Error("Error loading image: " + error));
    });

    const imageBase64 = await getImageBase64(img);

    const response = await fetch("http://localhost:3000/process-image", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        image: imageBase64,
        latitude: latitude,
        longitude: longitude,
      }),
    });

    const result = await response.json();
    return { ...result, img: img.src };
  } catch (error) {
    console.error("Error:", error);
    throw error;
  }
}
