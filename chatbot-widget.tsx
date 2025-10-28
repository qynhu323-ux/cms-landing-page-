"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { MessageCircle, X } from "lucide-react"

export function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Chatbot iframe - only shown when open */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-[400px] h-[600px] max-w-[calc(100vw-3rem)] max-h-[calc(100vh-8rem)] shadow-2xl rounded-2xl overflow-hidden border-2 border-primary/20 bg-background">
          <div className="relative w-full h-full">
            <Button
              onClick={() => setIsOpen(false)}
              size="icon"
              variant="ghost"
              className="absolute top-2 right-2 z-10 bg-background/80 backdrop-blur-sm hover:bg-background"
            >
              <X className="size-5" />
            </Button>
            <iframe
              src="https://cdn.botpress.cloud/webchat/v3.3/shareable.html?configUrl=https://files.bpcontent.cloud/2025/10/26/08/20251026084312-KID2BNLD.json"
              className="w-full h-full border-0"
              title="Jennifer Chatbot"
            />
          </div>
        </div>
      )}

      {/* Floating button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        size="lg"
        className="fixed bottom-6 right-6 z-40 size-16 rounded-full shadow-2xl hover:scale-110 transition-transform"
      >
        {isOpen ? <X className="size-6" /> : <MessageCircle className="size-6" />}
      </Button>
    </>
  )
}
