"use client";

/**
 * Image Upload Component
 *
 * Neobrutalist-styled file upload with preview.
 * Validates file type and size, converts to base64.
 */

import { useState, useRef, ChangeEvent } from "react";
import { Upload, X } from "lucide-react";

interface ImageUploadProps {
  onImageUpload: (base64: string, file: File) => void;
  onImageRemove: () => void;
  currentImage: string | null;
}

export function ImageUpload({ onImageUpload, onImageRemove, currentImage }: ImageUploadProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(currentImage);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const validateAndProcess = (file: File) => {
    // Validate file type
    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file (JPEG, PNG, etc.)");
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert("Image size must be less than 10MB");
      return;
    }

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      setPreviewUrl(result);

      // Extract base64 data (remove data:image/...;base64, prefix)
      const base64 = result.split(",")[1];
      onImageUpload(base64, file);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      validateAndProcess(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file) {
      validateAndProcess(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleRemove = () => {
    setPreviewUrl(null);
    onImageRemove();
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <div className="w-full">
      {previewUrl ? (
        <div className="card-neobrutalism bg-white relative">
          <button
            onClick={handleRemove}
            className="absolute top-2 right-2 p-2 bg-red-500 text-white border-[3px] border-black hover:bg-red-600 transition-colors"
            style={{ boxShadow: "3px 3px 0px black" }}
          >
            <X size={20} />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={previewUrl}
            alt="Uploaded food"
            className="w-full h-auto max-h-[400px] object-contain"
          />
        </div>
      ) : (
        <div
          className={`card-neobrutalism bg-white cursor-pointer transition-colors ${
            isDragging ? "bg-yellow-100" : ""
          }`}
          onClick={() => inputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Upload size={48} className="mb-4" />
            <h3 className="text-xl font-bold mb-2">Upload Food Image</h3>
            <p className="text-gray-600 mb-4">
              Click to browse or drag and drop
            </p>
            <p className="text-sm text-gray-500">
              JPEG, PNG, or WebP (max 10MB)
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
