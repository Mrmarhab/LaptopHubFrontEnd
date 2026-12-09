export const ALLOWED_PRODUCT_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;
export const MAX_PRODUCT_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB per Blueprint §8.1
export const MAX_PRODUCT_GALLERY_COUNT = 8;

export function validateProductImageFile(file: File): string | null {
  if (!ALLOWED_PRODUCT_IMAGE_TYPES.includes(file.type as (typeof ALLOWED_PRODUCT_IMAGE_TYPES)[number])) {
    return `"${file.name}" must be a JPEG, PNG, or WebP image.`;
  }
  if (file.size > MAX_PRODUCT_IMAGE_BYTES) {
    return `"${file.name}" exceeds the 5 MB file size limit.`;
  }
  return null;
}

/**
 * Reads an uploaded image File and scales it down to <= 1200px while preserving aspect ratio
 * so it can be stored cleanly and displayed across public storefront views.
 */
export function readAndOptimizeImageFile(file: File, maxDimension = 1200): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error(`Could not read "${file.name}".`));
    reader.onload = () => {
      const dataUrl = reader.result;
      if (typeof dataUrl !== 'string') {
        reject(new Error(`Invalid image data in "${file.name}".`));
        return;
      }

      const img = new window.Image();
      img.onerror = () => reject(new Error(`"${file.name}" is not a valid image.`));
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width || 1, img.height || 1));
        const targetW = Math.max(1, Math.round(img.width * scale));
        const targetH = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, targetW, targetH);

        const outputType = file.type === 'image/png' ? 'image/webp' : file.type;
        const optimized = canvas.toDataURL(outputType, 0.84);
        resolve(optimized.length < dataUrl.length ? optimized : dataUrl);
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}
