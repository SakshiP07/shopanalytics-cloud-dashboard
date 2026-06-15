import { Menu } from 'lucide-react';

export default function Navbar({ onMenuClick, title }) {
  return (
    <header className="flex h-14 items-center border-b border-gray-200 bg-white px-4">
      <button onClick={onMenuClick} className="mr-3 rounded p-1.5 hover:bg-gray-100 lg:hidden">
        <Menu size={20} className="text-gray-600" />
      </button>
      <h1 className="text-base font-semibold text-gray-800">{title}</h1>
    </header>
  );
}
