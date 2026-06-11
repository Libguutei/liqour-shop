"use client";

import React from "react";

interface EmailAgeFormProps {
  email: string;
  setEmail: (val: string) => void;
  age: string;
  setAge: (val: string) => void;
  errors: { email: string; age: string };
  isLoading: boolean;
  onSubmit: () => void;
}

export function EmailAgeForm({
  email,
  setEmail,
  age,
  setAge,
  errors,
  isLoading,
  onSubmit,
}: EmailAgeFormProps) {
  return (
    <div className="space-y-5">
      <div>
        <label className="block text-[10px] font-black uppercase tracking-[0.15em] text-zinc-400 mb-2">
          Email Address
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="name@example.com"
          className={`w-full bg-zinc-900 border ${
            errors.email
              ? "border-red-500/50 focus:border-red-500"
              : "border-white/[0.08] focus:border-white/30"
          } px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors duration-300 rounded-sm`}
        />
        {errors.email && (
          <p className="text-[11px] text-red-400 font-medium tracking-wide mt-1.5">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label className="block text-[10px] font-black uppercase tracking-[0.15em] text-zinc-400 mb-2">
          Your Age
        </label>
        <input
          type="text"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          placeholder="e.g. 21"
          className={`w-full bg-zinc-900 border ${
            errors.age
              ? "border-red-500/50 focus:border-red-500"
              : "border-white/[0.08] focus:border-white/30"
          } px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors duration-300 rounded-sm`}
        />
        {errors.age && (
          <p className="text-[11px] text-red-400 font-medium tracking-wide mt-1.5">
            {errors.age}
          </p>
        )}
      </div>

      <button
        onClick={onSubmit}
        disabled={isLoading}
        className="w-full bg-white text-black hover:bg-zinc-200 text-[11px] font-black uppercase tracking-[0.2em] py-4 transition-colors duration-300 rounded-sm mt-2 flex items-center justify-center"
      >
        {isLoading ? "Loading..." : "Continue & Get Code"}
      </button>
    </div>
  );
}
