export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-background flex flex-col relative overflow-x-hidden">
      {/* Subtle ambient accent glow */}
      <div
        className="pointer-events-none fixed inset-x-0 -top-32 h-96"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 0%, color-mix(in srgb, var(--primary) 10%, transparent), transparent 75%)",
        }}
      />

      {/* Content */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-5 py-8 sm:p-6">
        {children}
      </main>
    </div>
  );
}
