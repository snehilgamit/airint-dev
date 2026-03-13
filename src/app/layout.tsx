import 'animate.css';
import "./globals.css";
import "./styles/theme.css";
import ThemeProvider from "@/providers/ThemeProvider";

export const metadata = {
  title: "AirInt — AI Mock Interviews",
  description: "Practice with an AI that sounds and adapts like a real interviewer. Get instant feedback and land your dream job.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
