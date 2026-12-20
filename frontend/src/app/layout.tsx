import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'InvoiceFlow AI — Invoice Email Ingestion & AP Audit',
  description:
    'InvoiceFlow AI reads invoice emails from Gmail or IMAP, extracts invoice data, reconciles payments, and audits accounts payable for duplicates, fraud, and PO mismatches.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
