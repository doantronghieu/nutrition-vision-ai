"use client";

/**
 * Main Nutrition Chatbot Page
 *
 * Simple chat interface that communicates with backend for all AI features.
 * - Image upload component
 * - Chat interface
 * - FDA nutrition label display
 * - Neobrutalism design
 */

import { useState } from "react";
import { ImageUpload } from "@/components/image-upload";
import { Chat } from "@/components/chat";
import { NutritionLabel } from "@/components/nutrition-label";
import type { NutritionFacts } from "@/types/nutrition";

export default function Home() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [nutritionFacts, setNutritionFacts] = useState<NutritionFacts | null>(null);

  const handleImageUpload = (base64: string, file: File) => {
    setUploadedImage(base64);
    setUploadedFile(file);
    setNutritionFacts(null);
  };

  const handleImageRemove = () => {
    setUploadedImage(null);
    setUploadedFile(null);
    setNutritionFacts(null);
  };

  return (
    <div className="h-screen bg-gradient-to-br from-yellow-100 via-pink-100 to-blue-100 overflow-hidden">
      <div className="h-full flex flex-col max-w-[1920px] mx-auto">
        {/* Header */}
        <div className="flex-shrink-0 card-neobrutalism bg-white m-4 md:m-6 p-4 md:p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
            <div>
              <h1 className="text-3xl md:text-4xl font-black">
                🍕 Lumina Nutrition Chat
              </h1>
              <p className="text-sm md:text-base mt-1">
                Upload a food image → Get FDA-compliant nutrition label → Ask any questions!
              </p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 min-h-0 px-4 md:px-6 pb-4 md:pb-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 h-full">
            {/* Left Column: Image Upload & FDA Label */}
            <div className="flex flex-col gap-4 min-h-0 overflow-y-auto">
              <div className="flex-shrink-0">
                <ImageUpload
                  onImageUpload={handleImageUpload}
                  onImageRemove={handleImageRemove}
                  currentImage={uploadedImage ? `data:image/jpeg;base64,${uploadedImage}` : null}
                />
              </div>

              {nutritionFacts && (
                <div className="flex-shrink-0">
                  <NutritionLabel nutritionFacts={nutritionFacts} />
                </div>
              )}
            </div>

            {/* Right Column: Chat Interface */}
            <div className="h-[500px] lg:h-full lg:min-h-0">
              <div className="card-neobrutalism bg-white h-full">
                <Chat
                  uploadedImage={uploadedImage}
                  uploadedFile={uploadedFile}
                  onAnalysisComplete={setNutritionFacts}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
