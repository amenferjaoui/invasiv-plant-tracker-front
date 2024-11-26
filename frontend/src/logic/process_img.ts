import testImage from '../assets/test.jpeg';


function getImageBase64(img: HTMLImageElement): Promise<string> {
    return new Promise((resolve, reject) => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
            ctx.drawImage(img, 0, 0);
            resolve(canvas.toDataURL('image/png'));
        } else {
            reject(new Error('Canvas context is not available'));
        }
    });
}

export async function sendImageWithLocation() {
    const latitude = 40.7128; 
    const longitude = -74.0060; 
    
    try {
        const img = new Image();
        img.src = testImage;
        img.onload = async () => {
            const imageBase64 = await getImageBase64(img);

            const response = await fetch('http://localhost:3000/process-image', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                //mode: 'no-cors',
                body: JSON.stringify({
                    image: imageBase64,
                    latitude: latitude,
                    longitude: longitude
                })
            });

            const result = await response.json();
            console.log(result);
        };
        img.onerror = (error) => {
            console.error('Error loading image:', error);
        };
    } catch (error) {
        console.error('Error:', error);
    }
}

