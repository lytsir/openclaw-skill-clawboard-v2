import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI三省六部·像素运营指挥中心',
  description: '一人活成一支队伍，无为而治的自媒体操作系统',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#0f0f1e] text-white font-mono min-h-screen">
        {children}
      </body>
    </html>
  );
}
