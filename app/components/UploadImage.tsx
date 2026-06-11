"use client";
import { useRef } from "react";
import { useUploadThing } from "@/lib/uploadthing";
import { Upload, Loader2, X } from "lucide-react";

interface Props {
  value: string | null;
  onChange: (url: string) => void;
}

export function UploadImage({ value, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const { startUpload, isUploading } = useUploadThing("imageUploader");

  return (
    <div className="relative">
      <div
        onClick={() => !isUploading && inputRef.current?.click()}
        className="w-full h-32 border border-dashed border-white/10 rounded-sm flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-white/30 transition-colors overflow-hidden"
      >
        {isUploading ? (
          <Loader2 size={18} className="animate-spin text-zinc-500" />
        ) : value ? (
          <img src={value} className="w-full h-full object-cover" />
        ) : (
          <div className="flex flex-col items-center gap-2 text-zinc-600 hover:text-zinc-400">
            <Upload size={18} />
            <span className="text-[10px] uppercase tracking-widest">
              Upload image
            </span>
          </div>
        )}
      </div>
      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute top-2 right-2 bg-black/70 text-white w-6 h-6 rounded-full flex items-center justify-center hover:bg-red-500/80 transition-colors"
        >
          <X size={12} />
        </button>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          const res = await startUpload([file]);
          if (res?.[0]?.ufsUrl) onChange(res[0].ufsUrl);
        }}
      />
    </div>
  );
}
