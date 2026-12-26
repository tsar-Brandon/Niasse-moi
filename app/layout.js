import "./globals.css";

export const metadata = {
  title: "Niasse-moi - Rencontres au Cameroun",
  description: "Faites des rencontres à Douala, Yaoundé, Kribi et partout au Cameroun.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className="antialiased selection:bg-rose-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
