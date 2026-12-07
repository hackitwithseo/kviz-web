import './globals.css';
import './intro.css';
import './surfaces.css';
import './paper.css';
import './quiz.css';
import './mobile.css';
import PaperGround from '@/components/PaperGround';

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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500&family=JetBrains+Mono:wght@400;500&family=Newsreader:opsz,wght@6..72,400;6..72,500&display=swap"
        />
      </head>
      <body>
        <PaperGround />
        {children}
      </body>
    </html>
  );
}
