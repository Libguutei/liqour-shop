export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      {children}
    </div>
  );
}
