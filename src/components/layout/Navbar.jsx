import Link from 'next/link';
import { LogoLockup } from './LogoLockup';
import { Button } from '../ui/Button';

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/80 border-b border-gray-100">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <LogoLockup />
        <div className="hidden md:flex items-center gap-6 font-medium text-sm text-gray-700">
          <Link href="/about" className="hover:text-fire-orange transition-colors">About</Link>
          <Link href="/manifesto" className="hover:text-fire-orange transition-colors">Manifesto</Link>
          <Link href="/announcements" className="hover:text-fire-orange transition-colors">Announcements</Link>
          <Link href="/action-board" className="hover:text-fire-orange transition-colors">Action Board</Link>
          <Link href="/progress" className="hover:text-fire-orange transition-colors">Progress</Link>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/feedback">
            <Button variant="outline" size="sm">Feedback</Button>
          </Link>
          <Link href="/support">
            <Button variant="primary" size="sm">Support</Button>
          </Link>
          <Link href="/admin" className="p-2 text-gray-400 hover:text-gray-600 transition-colors" title="Admin">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </Link>
        </div>
      </div>
    </nav>
  );
}
