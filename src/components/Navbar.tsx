import Link from 'next/link';
import { Activity } from 'lucide-react';
import { ModeToggle } from './ModeToggle';

const Navbar = () => {
  return (
    <nav className="bg-white dark:bg-black text-black dark:text-white shadow-md sticky top-0 z-50 border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <Activity className="h-8 w-8 text-red-600 dark:text-red-500" />
              <span className="font-bold text-xl text-gray-900 dark:text-gray-100">HeartSafe AI</span>
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/dataset" className="text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">Dataset</Link>
            <Link href="/preprocessing" className="text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">Preprocessing</Link>
            <Link href="/algorithms" className="text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">Algorithms</Link>
            <Link href="/evaluation" className="text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">Evaluation</Link>
            <Link href="/prediction" className="bg-red-600 dark:bg-red-600 text-white hover:bg-red-700 dark:hover:bg-red-700 px-4 py-2 rounded-md text-sm font-bold shadow-sm transition-colors">Predict</Link>
            <Link href="/visualization" className="text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">Visuals</Link>
            <Link href="/lifecycle" className="text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">Lifecycle</Link>
            <Link href="/about" className="text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">About</Link>
            <ModeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
