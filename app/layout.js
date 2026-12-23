import './globals.css';

export const metadata = {
  title: 'Nutria — Eat well, live well',
  description: 'Understand your nutrition, discover balanced food, and plan your daily meals with Nutria.'
};

export default function RootLayout({ children }) {
  return <html lang="id"><body>{children}</body></html>;
}
