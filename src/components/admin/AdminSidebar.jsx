'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: '📊' },
  { href: '/admin/feedback', label: 'Feedback', icon: '💬' },
  { href: '/admin/announcements', label: 'Announcements', icon: '📢' },
  { href: '/admin/votes', label: 'Support Votes', icon: '🗳️' },
  { href: '/admin/progress', label: 'Progress', icon: '✅' },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-6">
      <div className="mb-8">
        <h1 className="text-xl font-bold text-orange-400">Fire & Ice</h1>
        <p className="text-sm text-slate-400">Admin Dashboard</p>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href || 
            (item.href !== '/admin' && pathname.startsWith(item.href));
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive 
                  ? 'bg-orange-500 text-white' 
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-8 pt-8 border-t border-slate-700">
        <Link
          href="/"
          className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white transition-colors"
        >
          <span>🏠</span>
          <span>Back to Site</span>
        </Link>
      </div>
    </aside>
  );
}