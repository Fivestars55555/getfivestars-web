import './globals.css';

export const metadata = {
  title: 'GetFiveStars | Multiplica tus reseñas 5 estrellas en Google en piloto automático',
  description: 'El escudo inteligente para clínicas estéticas, centros de uñas y negocios locales. Consigue más reseñas en Google Maps por WhatsApp y frena las quejas en privado.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="bg-slate-950 text-slate-50 antialiased selection:bg-amber-400 selection:text-slate-950">
        {children}
      </body>
    </html>
  );
}
