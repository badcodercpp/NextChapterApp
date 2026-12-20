export interface PickedAvatar {
  uri: string;
  name: string;
  type: string;
  size?: number;
}

export async function pickAvatar(): Promise<PickedAvatar | null> {
  return new Promise((resolve, reject) => {
    const input = document.createElement('input');

    input.type = 'file';
    input.accept = 'image/*';

    input.onchange = async () => {
      const file = input.files?.[0];

      if (!file) {
        resolve(null);
        return;
      }

      try {
        const image = new Image();
        const objectUrl = URL.createObjectURL(file);

        image.onload = () => {
          try {
            const size = Math.min(image.width, image.height);
            const canvas = document.createElement('canvas');

            canvas.width = 800;
            canvas.height = 800;

            const context = canvas.getContext('2d');

            if (!context) {
              throw new Error('Unable to process image.');
            }

            const sx = (image.width - size) / 2;
            const sy = (image.height - size) / 2;

            context.drawImage(image, sx, sy, size, size, 0, 0, 800, 800);

            canvas.toBlob(
              blob => {
                URL.revokeObjectURL(objectUrl);

                if (!blob) {
                  reject(new Error('Image compression failed.'));
                  return;
                }

                const uri = URL.createObjectURL(blob);

                resolve({
                  uri,
                  name: file.name || 'avatar.jpg',
                  type: blob.type || 'image/jpeg',
                  size: blob.size,
                });
              },
              'image/jpeg',
              0.9,
            );
          } catch (error) {
            URL.revokeObjectURL(objectUrl);
            reject(error);
          }
        };

        image.onerror = () => {
          URL.revokeObjectURL(objectUrl);
          reject(new Error('Unable to load selected image.'));
        };

        image.src = objectUrl;
      } catch (error) {
        reject(error);
      }
    };

    input.click();
  });
}
