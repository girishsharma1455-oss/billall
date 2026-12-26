import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FlowOps — Company Operations Workspace',
  description:
    'FlowOps brings projects, tasks, docs, goals, chat, and dashboards into one workspace, so every team runs your company operations in sync.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
