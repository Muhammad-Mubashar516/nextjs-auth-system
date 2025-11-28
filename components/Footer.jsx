export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-6 mt-auto">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} AuthApp. All rights reserved.
        </p>
        <p className="text-xs mt-2">
          Built with Next.js, Tailwind & MongoDB
        </p>
      </div>
    </footer>
  );
}