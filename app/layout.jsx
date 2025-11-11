import './globals.css';

export const metadata = {
  title: 'Project Briefing | Cloud Orchestration Migration Study',
  description: 'Briefing on standardized cloud orchestration models and migration efficiency.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}
