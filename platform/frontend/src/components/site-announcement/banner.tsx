"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";

interface Announcement {
  id: string;
  content: string; // markdown
  expiresAt: string | null;
}

export function SiteAnnouncementBanner() {
  const [announcement, setAnnouncement] = useState<Announcement | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    async function fetchAnnouncement() {
      try {
        const res = await fetch("/api/announcements/active");
        if (res.ok) {
          const data = await res.json();
          if (data?.id) {
            setAnnouncement(data);
          }
        }
      } catch {
        // silently fail — announcements are non-critical
      }
    }
    const dismissedId = localStorage.getItem("dismissed_announcement");
    if (dismissedId) {
      fetchAnnouncement().then(() => {
        if (announcement && announcement.id === dismissedId) {
          setDismissed(true);
        }
      });
    } else {
      fetchAnnouncement();
    }
  }, []);

  if (!announcement || dismissed) return null;

  const handleDismiss = () => {
    if (announcement) {
      localStorage.setItem("dismissed_announcement", announcement.id);
    }
    setDismissed(true);
  };

  return (
    <div className="bg-primary/10 border-b border-primary/20 px-4 py-2 flex items-center justify-between text-sm">
      <div
        className="flex-1 text-center [&_a]:underline [&_a]:text-primary"
        dangerouslySetInnerHTML={{ __html: announcement.content }}
      />
      <button
        onClick={handleDismiss}
        className="ml-2 p-1 hover:bg-primary/10 rounded cursor-pointer"
        aria-label="Dismiss announcement"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
