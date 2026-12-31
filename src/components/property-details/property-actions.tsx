"use client";

import { useState } from "react";
import { Check, Heart, Share2 } from "lucide-react";
import { useFavorites } from "@/components/providers/favorites-provider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface PropertyActionsProps {
  propertyId: string;
  propertyTitle: string;
  fullWidth?: boolean;
}

export function PropertyActions({
  propertyId,
  propertyTitle,
  fullWidth = false,
}: PropertyActionsProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(propertyId);
  const [shareMessage, setShareMessage] = useState<string | null>(null);

  async function handleShare() {
    const url = window.location.href;
    setShareMessage(null);

    if (typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: `${propertyTitle} — RentSafe`,
          url,
        });
        setShareMessage("Shared successfully.");
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
      }
    }

    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(url);
        setShareMessage("Link copied.");
        return;
      } catch {
        setShareMessage("Could not copy link.");
        return;
      }
    }

    setShareMessage("Sharing is unavailable in this browser.");
  }

  return (
    <div className={cn("flex flex-col gap-2", fullWidth && "w-full")}>
      <div className={cn("flex flex-wrap items-center gap-2", fullWidth && "grid grid-cols-2")}>
        <Button
          type="button"
          variant="outline"
          size="md"
          onClick={() => toggleFavorite(propertyId)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${propertyTitle} from saved` : `Save ${propertyTitle}`}
          leftIcon={
            <Heart
              className={cn(
                "h-4 w-4 transition-colors",
                saved ? "fill-error text-error" : "text-foreground",
              )}
              aria-hidden="true"
            />
          }
        >
          {saved ? "Saved" : "Save"}
        </Button>

        <Button
          type="button"
          variant="outline"
          size="md"
          onClick={handleShare}
          aria-label={`Share ${propertyTitle}`}
          leftIcon={
            shareMessage === "Link copied." || shareMessage === "Shared successfully." ? (
              <Check className="h-4 w-4 text-success" aria-hidden="true" />
            ) : (
              <Share2 className="h-4 w-4" aria-hidden="true" />
            )
          }
        >
          Share
        </Button>
      </div>

      {shareMessage && (
        <p role="status" aria-live="polite" className="text-xs font-medium text-muted">
          {shareMessage}
        </p>
      )}
    </div>
  );
}
