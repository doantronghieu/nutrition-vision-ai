"use client";

/**
 * Simple Chat Component
 *
 * Minimal chat interface that communicates with backend for all AI features.
 */

import { useState, useRef, useEffect, useCallback } from "react";
import { Send } from "lucide-react";
import type { NutritionFacts } from "@/types/nutrition";

interface Message {
  role: "user" | "assistant";
  content: string;
  nutritionFacts?: NutritionFacts;
}

interface ChatProps {
  uploadedImage: string | null;
  uploadedFile: File | null;
  onAnalysisComplete?: (nutritionFacts: NutritionFacts) => void;
}

export function Chat({ uploadedImage, uploadedFile, onAnalysisComplete }: ChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi! 👋 Upload a food image to get started. I'll analyze its nutritional content and answer any questions you have!",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleAnalyze = useCallback(async () => {
    if (!uploadedFile || !uploadedImage) return;

    setIsLoading(true);
    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: "🔬 Analyzing food image..." },
    ]);

    try {
      const formData = new FormData();
      formData.append("file", uploadedFile);

      const response = await fetch("http://localhost:8000/api/analyze-initial", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Analysis failed: ${response.statusText}`);
      }

      const data = await response.json();

      setMessages((prev) => [
        ...prev.slice(0, -1),
        {
          role: "assistant",
          content: data.general_context,
          nutritionFacts: data.nutrition_facts,
        },
      ]);

      onAnalysisComplete?.(data.nutrition_facts);
    } catch (error) {
      setMessages((prev) => [
        ...prev.slice(0, -1),
        {
          role: "assistant",
          content: `Failed to analyze image: ${error instanceof Error ? error.message : "Unknown error"}`,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }, [uploadedFile, uploadedImage, onAnalysisComplete]);

  // Auto-analyze when image is uploaded
  useEffect(() => {
    if (uploadedFile && uploadedImage) {
      handleAnalyze();
    }
  }, [uploadedFile, uploadedImage, handleAnalyze]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    if (!uploadedImage) {
      setMessages((prev) => [
        ...prev,
        { role: "user", content: input },
        { role: "assistant", content: "Please upload a food image first before asking questions." },
      ]);
      setInput("");
      return;
    }

    const userMessage = input;
    setInput("");
    setIsLoading(true);

    setMessages((prev) => [
      ...prev,
      { role: "user", content: userMessage },
      { role: "assistant", content: "🤔 Analyzing..." },
    ]);

    try {
      const response = await fetch("http://localhost:8000/api/ask-question", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          image_base64: uploadedImage,
          question: userMessage,
        }),
      });

      if (!response.ok) {
        throw new Error(`Question failed: ${response.statusText}`);
      }

      const data = await response.json();

      setMessages((prev) => [
        ...prev.slice(0, -1),
        { role: "assistant", content: data.answer },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev.slice(0, -1),
        {
          role: "assistant",
          content: `Failed to answer question: ${error instanceof Error ? error.message : "Unknown error"}`,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] p-4 border-[3px] border-black ${
                message.role === "user"
                  ? "bg-blue-200"
                  : "bg-gray-100"
              }`}
              style={{ boxShadow: "3px 3px 0px black" }}
            >
              <p className="whitespace-pre-wrap">{message.content}</p>
              {message.nutritionFacts && (
                <div className="mt-4">
                  <div className="text-sm font-bold mb-2">FDA Nutrition Facts:</div>
                  <div className="bg-white p-3 border-[2px] border-black">
                    <div className="text-xs space-y-1">
                      <div><strong>Calories:</strong> {message.nutritionFacts.calories}</div>
                      <div><strong>Total Fat:</strong> {message.nutritionFacts.total_fat.amount}</div>
                      <div><strong>Sodium:</strong> {message.nutritionFacts.sodium.amount}</div>
                      <div><strong>Total Carbs:</strong> {message.nutritionFacts.total_carbohydrates.amount}</div>
                      <div><strong>Protein:</strong> {message.nutritionFacts.protein}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t-[4px] border-black p-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask a question about the food..."
            disabled={isLoading}
            className="flex-1 input-neobrutalism"
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="btn-neobrutalism bg-blue-400 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed px-6"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
