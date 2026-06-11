"use client";

import React from "react";

interface OtpFormProps {
  otp: string;
  setOtp: (val: string) => void;
  error: string;
  isLoading: boolean;
  onSubmit: () => void;
  onBack: () => void;
}

export function OtpForm({
  otp,
  setOtp,
  error,
  isLoading,
  onSubmit,
  onBack,
}: OtpFormProps) {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !isLoading) {
      e.preventDefault();
      onSubmit();
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-[10px] font-black uppercase tracking-[0.15em] text-zinc-400 mb-2">
          Verification Code
        </label>
        <input
          type="text"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter 4-digit code"
          maxLength={4}
          className={`w-full bg-zinc-900 border ${
            error
              ? "border-red-500/50 focus:border-red-500"
              : "border-white/[0.08] focus:border-white/30"
          } px-4 py-3 text-sm text-white text-center tracking-[0.5em] font-bold placeholder-zinc-600 outline-none transition-colors duration-300 rounded-sm`}
        />
        {error && (
          <p className="text-[11px] text-red-400 font-medium tracking-wide mt-1.5 text-center">
            {error}
          </p>
        )}
      </div>

      <button
        onClick={onSubmit}
        disabled={isLoading}
        className="w-full bg-white text-black hover:bg-zinc-200 text-[11px] font-black uppercase tracking-[0.2em] py-4 transition-colors duration-300 rounded-sm flex items-center justify-center"
      >
        {isLoading ? "Verifying..." : "Verify & Enter"}
      </button>

      <button
        onClick={onBack}
        className="w-full text-zinc-500 hover:text-white text-[10px] font-bold uppercase tracking-widest text-center transition-colors duration-300"
      >
        Back to Email
      </button>
    </div>
  );
}
