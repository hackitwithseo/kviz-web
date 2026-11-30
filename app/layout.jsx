import './globals.css';
import './wallpaper.css';
import './mobile.css';
import LiveWallpaper from '@/components/LiveWallpaper';

export const metadata = {
  title: 'Kvíz – kultura 17. a 18. století',
  description: 'Dějepisný kvíz o baroku, rokoku, klasicismu a empíru – zvol si obtížnost a počet otázek.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="cs">
      <body>
        <LiveWallpaper />
        {children}
      </body>
    </html>
  );
}
