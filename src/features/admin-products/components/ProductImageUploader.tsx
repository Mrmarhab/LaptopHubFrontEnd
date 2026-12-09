import React, { useRef, useState } from 'react';
import { ImagePlus, Link2, Star, Trash2, Upload } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/shared/ui/Button';
import { Image } from '@/shared/ui/Image';
import { Input } from '@/shared/ui/Input';
import {
  MAX_PRODUCT_GALLERY_COUNT,
  readAndOptimizeImageFile,
  validateProductImageFile,
} from '@/shared/utils/fileValidation';

interface ProductImageUploaderProps {
  images: string[];
  primaryImage: string;
  productName: string;
  onChange: (nextPrimary: string, nextGallery: string[]) => void;
}

export const ProductImageUploader: React.FC<ProductImageUploaderProps> = ({
  images,
  primaryImage,
  productName,
  onChange,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [urlInput, setUrlInput] = useState('');

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const files = Array.from(fileList);

    const remainingSlots = MAX_PRODUCT_GALLERY_COUNT - images.length;
    if (remainingSlots <= 0) {
      toast.error(`Maximum of ${MAX_PRODUCT_GALLERY_COUNT} images per laptop reached.`);
      return;
    }

    const candidates = files.slice(0, remainingSlots);
    if (files.length > remainingSlots) {
      toast.info(`Only ${remainingSlots} additional image(s) could be added.`);
    }

    setUploading(true);
    try {
      const uploadedUrls: string[] = [];
      for (const file of candidates) {
        const validationError = validateProductImageFile(file);
        if (validationError) {
          toast.error(validationError);
          continue;
        }
        const optimizedUrl = await readAndOptimizeImageFile(file);
        uploadedUrls.push(optimizedUrl);
      }

      if (uploadedUrls.length > 0) {
        // Make the newly uploaded image the primary image when replacing default/empty or prepend
        const nextGallery = [...uploadedUrls, ...images].slice(0, MAX_PRODUCT_GALLERY_COUNT);
        const nextPrimary = uploadedUrls[0] || primaryImage || nextGallery[0];
        onChange(nextPrimary, nextGallery);
        toast.success(
          uploadedUrls.length === 1
            ? 'Laptop image uploaded and set as primary storefront photo.'
            : `${uploadedUrls.length} laptop images uploaded.`
        );
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to process uploaded image.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleAddUrl = () => {
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    if (!/^https?:\/\//i.test(trimmed) && !trimmed.startsWith('/')) {
      toast.error('Enter a valid image URL starting with https:// or /');
      return;
    }
    if (images.length >= MAX_PRODUCT_GALLERY_COUNT) {
      toast.error(`Maximum of ${MAX_PRODUCT_GALLERY_COUNT} images allowed.`);
      return;
    }
    const nextGallery = [trimmed, ...images.filter((img) => img !== trimmed)];
    onChange(trimmed, nextGallery);
    setUrlInput('');
    toast.success('Image URL added and set as primary storefront photo.');
  };

  const handleSetPrimary = (img: string) => {
    const reordered = [img, ...images.filter((item) => item !== img)];
    onChange(img, reordered);
    toast.success('Primary storefront image updated.');
  };

  const handleRemove = (img: string) => {
    const nextGallery = images.filter((item) => item !== img);
    const nextPrimary = img === primaryImage ? nextGallery[0] ?? '' : primaryImage;
    onChange(nextPrimary, nextGallery);
  };

  return (
    <div className="bg-surface-subtle/60 border border-border-subtle rounded-xl p-5 flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-navy flex items-center gap-2">
            <ImagePlus className="w-4 h-4 text-primary" />
            Laptop Photos (Shown on Public Storefront)
          </h3>
          <p className="text-xs text-muted mt-0.5">
            Upload JPEG, PNG, or WebP images (max 5 MB each, up to {MAX_PRODUCT_GALLERY_COUNT} photos).
            The Primary photo appears on Home, Catalogue, Compare, and Cart cards.
          </p>
        </div>
        <span className="text-xs font-medium text-muted tabular-nums">
          {images.length}/{MAX_PRODUCT_GALLERY_COUNT} images
        </span>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          void handleFiles(e.dataTransfer.files);
        }}
        className={`border-2 border-dashed rounded-xl p-6 text-center transition-colors flex flex-col items-center justify-center gap-3 bg-surface ${
          dragActive ? 'border-primary bg-primary-tint/30' : 'border-border'
        }`}
      >
        <span className="w-11 h-11 rounded-full bg-primary-tint text-primary flex items-center justify-center">
          <Upload className="w-5 h-5" aria-hidden="true" />
        </span>
        <div>
          <p className="text-sm font-semibold text-navy">
            Drag & drop laptop images here, or browse from your computer
          </p>
          <p className="text-xs text-muted mt-0.5">
            Recommended 4:3 or 16:9 studio product photo • Automatically optimized for fast loading
          </p>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          aria-label="Upload laptop images"
          className="sr-only"
          onChange={(e) => void handleFiles(e.target.files)}
        />

        <Button
          type="button"
          variant="primary"
          size="sm"
          loading={uploading}
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload className="w-4 h-4" />
          Choose Image File(s)
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Input
            type="url"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="Or paste an image URL (https://...)"
            aria-label="Paste product image URL"
          />
        </div>
        <Button type="button" variant="outline" size="md" onClick={handleAddUrl}>
          <Link2 className="w-4 h-4" />
          Add Image URL
        </Button>
      </div>

      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
          {images.map((img, idx) => {
            const isPrimary = img === primaryImage || (idx === 0 && !primaryImage);
            return (
              <div
                key={`${img.slice(0, 48)}-${idx}`}
                className={`bg-surface rounded-xl border overflow-hidden flex flex-col ${
                  isPrimary ? 'border-primary ring-2 ring-primary/15' : 'border-border-subtle'
                }`}
              >
                <div className="aspect-[4/3] bg-surface-subtle p-2 flex items-center justify-center relative">
                  <Image
                    src={img}
                    alt={`${productName || 'Laptop'} preview ${idx + 1}`}
                    className="w-full h-full object-contain"
                  />
                  {isPrimary && (
                    <span className="absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-primary text-on-primary text-[11px] font-semibold">
                      <Star className="w-3 h-3 fill-current" /> Primary
                    </span>
                  )}
                </div>
                <div className="p-2 flex items-center justify-between gap-1 border-t border-border-subtle bg-surface">
                  {!isPrimary ? (
                    <button
                      type="button"
                      onClick={() => handleSetPrimary(img)}
                      className="text-xs font-semibold text-primary hover:underline cursor-pointer whitespace-nowrap"
                    >
                      Set Primary
                    </button>
                  ) : (
                    <span className="text-[11px] text-muted">Cover photo</span>
                  )}
                  <button
                    type="button"
                    onClick={() => handleRemove(img)}
                    aria-label={`Remove image ${idx + 1}`}
                    className="w-7 h-7 rounded-md text-muted hover:text-error hover:bg-error-bg flex items-center justify-center cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
