export function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 py-12 mt-20">
      <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
        <p className="font-bold text-lg text-gray-800 mb-2">Vote for Amogh. Vote for Fire & Ice.</p>
        <p className="mb-6 max-w-md mx-auto">This platform is designed for student voice and safety. Fire to act. Ice to listen.</p>
        <p>&copy; {new Date().getFullYear()} Fire & Ice Campaign. All rights reserved.</p>
      </div>
    </footer>
  );
}
