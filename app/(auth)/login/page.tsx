"use client";
import { BackgroundHero } from "@/app/components/Background";
import { EmailAgeForm } from "@/app/components/EmailAge";
import { OtpForm } from "@/app/components/OtpForm";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/app/user-provider";

export default function LoginScreen() {
  const router = useRouter();
  const { refreshUser } = useUser();
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [otp, setOtp] = useState("");
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({ email: "", age: "", otp: "" });

  const validateInitialDetails = () => {
    let valid = true;
    let newErrors = { email: "", age: "", otp: "" };

    if (!email) {
      newErrors.email = "Email address is required.";
      valid = false;
    } else if (
      !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)
    ) {
      newErrors.email = "Please enter a valid email address.";
      valid = false;
    }

    if (!age) {
      newErrors.age = "Age is required.";
      valid = false;
    } else if (isNaN(Number(age)) || Number(age) < 21) {
      newErrors.age = "You must be 21 or older to access this site.";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSendOtp = async () => {
    if (!validateInitialDetails()) return;
    setIsLoading(true);
    setErrors({ email: "", age: "", otp: "" });

    try {
      const response = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, age: Number(age) }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrors((prev) => ({
          ...prev,
          email: data.message || "Failed to send code.",
        }));
        return;
      }

      setIsOtpSent(true);
    } catch (error) {
      console.error(error);
      setErrors((prev) => ({
        ...prev,
        email: "Connection error. Please try again.",
      }));
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async () => {
    if (!otp) {
      setErrors((prev) => ({ ...prev, otp: "Verification code is required." }));
      return;
    }
    setIsLoading(true);
    setErrors((prev) => ({ ...prev, otp: "" }));

    try {
      const response = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrors((prev) => ({
          ...prev,
          otp: data.message || "Invalid verification code.",
        }));
        return;
      }

      localStorage.setItem("accessToken", data.accessToken);
      await refreshUser();
      router.push("/");
    } catch (error) {
      console.error(error);
      setErrors((prev) => ({
        ...prev,
        otp: "Login failed. Please try again.",
      }));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center bg-black px-4 overflow-hidden font-sans antialiased tracking-normal selection:bg-white selection:text-black">
      <BackgroundHero />

      <div className="relative z-10 w-full max-w-[440px] bg-zinc-950/80 backdrop-blur-xl border border-white/[0.06] rounded-sm p-8 md:p-10 shadow-[0_0_50px_rgba(0,0,0,0.9)] text-white">
        <div className="text-center mb-8">
          <div className="inline-flex justify-center items-center w-11 h-11 border border-white/20 rounded-full mb-4 text-[11px] font-bold tracking-widest text-zinc-400">
            +21
          </div>
          <h1 className="font-black text-xl text-white tracking-[0.2em] uppercase">
            THE LIQUOR STORE
          </h1>
          <p className="text-[11px] text-zinc-500 uppercase tracking-widest mt-2">
            {isOtpSent
              ? `Verification code sent to ${email}.`
              : "Please verify your email and age to enter."}
          </p>
        </div>

        <div className="space-y-4">
          {!isOtpSent ? (
            <EmailAgeForm
              email={email}
              setEmail={setEmail}
              age={age}
              setAge={setAge}
              errors={errors}
              isLoading={isLoading}
              onSubmit={handleSendOtp}
            />
          ) : (
            <OtpForm
              otp={otp}
              setOtp={setOtp}
              error={errors.otp}
              isLoading={isLoading}
              onSubmit={handleLogin}
              onBack={() => setIsOtpSent(false)}
            />
          )}
        </div>

        <div className="mt-8 text-center border-t border-white/[0.06] pt-5">
          <p className="text-[9px] text-zinc-600 leading-relaxed tracking-widest uppercase font-medium">
            Strictly for individuals aged 21 and above. Your personal data is
            securely handled.
          </p>
        </div>
      </div>
    </div>
  );
}
