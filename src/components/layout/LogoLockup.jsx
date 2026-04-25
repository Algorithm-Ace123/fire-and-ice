import Link from 'next/link';

export function LogoLockup() {
  return (
    <Link href="/" className="flex items-center gap-3">
      <div className="flex items-center justify-center w-10 h-10 bg-gray-200 rounded-full overflow-hidden shrink-0">
         <span className="text-xs font-bold text-gray-500">SCH</span>
      </div>
      <div className="h-6 w-px bg-gray-300"></div>
      <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-fire-orange to-ice-blue rounded-md overflow-hidden shrink-0">
         <span className="text-xs font-bold text-white">F&I</span>
      </div>
      <span className="font-bold text-xl tracking-tight hidden sm:block">Fire & Ice</span>
    </Link>
  );
}
