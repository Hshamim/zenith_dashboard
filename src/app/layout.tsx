import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LayoutProvider } from "@/components/LayoutProvider";
import { AuthProvider } from "@/components/AuthProvider";
import DashboardShell from "@/components/DashboardShell";
import { ToastProvider } from "@/components/ui/Toast";
import { getSession } from "@/lib/auth";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

export const metadata: Metadata = {
  title: "Zenith Dashboard",
  description: "Modern Responsive Admin Dashboard Portfolio",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Resolve the session on the server so the client renders the dashboard
  // immediately instead of waiting on a /api/auth/session round trip.
  const session = await getSession();
  const initialUser = session ? { ...session, name: session.name ?? null } : null;

  return (
    <html lang="en" suppressHydrationWarning>
      <body 
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50 transition-colors duration-300`}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <AuthProvider initialUser={initialUser}>
            <ToastProvider>
              <LayoutProvider>
                <DashboardShell>
                  {children}
                </DashboardShell>
              </LayoutProvider>
            </ToastProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
