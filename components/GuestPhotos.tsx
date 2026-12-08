"use client";

import { motion } from "framer-motion";
import { ImagePlus } from "lucide-react";
import { useState } from "react";
import { couple } from "@/lib/content";
import { Eyebrow } from "./ui";

type Result = { urls: string[] };

export function GuestPhotos() {
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [done, setDone] = useState<string[]>([]);

  function upload(list: FileList | null) {
    if (!list?.length) return;
    setError("");
    setProgress(0);
    const body = new FormData();
    Array.from(list).forEach((file) => body.append("files", file));
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/upload");
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) setProgress(event.loaded / event.total);
    };
    xhr.onerror = () => {
      setProgress(null);
      setError("The upload could not reach the server.");
    };
    xhr.onload = () => {
      setProgress(null);
      try {
        const data = JSON.parse(xhr.responseText) as Result & { error?: string };
        if (xhr.status >= 200 && xhr.status < 300 && data.urls) {
          setDone((prev) => [...data.urls, ...prev]);
        } else {
          setError(data.error || "Upload failed.");
        }
      } catch {
        setError("Upload failed.");
      }
    };
    xhr.send(body);
  }

  return (
    <section id="photos" className="bg-ivory px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow>Your photos</Eyebrow>
        <h2 className="mt-3 font-display text-5xl text-maroon-900 sm:text-6xl">Every Moment, Through Your Eyes</h2>
        <p className="mx-auto mt-5 max-w-lg text-base leading-8 text-ink/75">
          Share a photograph from the ceremonies, so Abhishek and Nupur can keep it.
        </p>
        <label className="mt-8 inline-flex cursor-pointer items-center gap-2 border border-maroon-900 bg-maroon-900 px-6 py-3 font-royal text-[0.68rem] tracking-[0.22em] text-ivory uppercase">
          <ImagePlus size={16} />
          Upload photos
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            multiple
            className="sr-only"
            onChange={(e) => {
              upload(e.target.files);
              e.target.value = "";
            }}
          />
        </label>
        {progress !== null && (
          <div className="mx-auto mt-6 h-1 max-w-xs overflow-hidden bg-sand" aria-hidden>
            <div className="h-full bg-gold-500 transition-all" style={{ width: `${Math.round(progress * 100)}%` }} />
          </div>
        )}
        <p className="sr-only" aria-live="polite">
          {progress !== null ? `Uploading ${Math.round(progress * 100)} percent` : done.length ? "Photos saved" : ""}
        </p>
        {error && <p className="mt-4 text-sm text-maroon-800">{error}</p>}
        {done.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-10">
            <p className="font-display text-3xl italic text-maroon-900">Saved for {couple.names}</p>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {done.map((url) => (
                <img key={url} src={url} alt="A photo you shared" className="aspect-square w-full object-cover" />
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
