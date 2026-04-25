import '@/app/globals.css';

export const metadata = {
  title: 'Fire & Ice | Admin Dashboard',
  description: 'Admin dashboard for Fire & Ice election campaign',
};

export default function AdminLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        {children}
      </body>
    </html>
  );
}