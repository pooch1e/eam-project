'use client';
import { useState } from 'react';
export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const handleOpen = () => {
    setIsOpen((prev) => !prev);
  };
  return (
    <header className="min-w space-y-1.5 max-w-full whitespace-normal border-b">
      <div className="text-sm">
        <h1>rhyzome playground</h1>
      </div>
      <div className="flex flex-row items-center justify-between mb-2">
        <p className="text-xs">test playground for eam art project</p>

        <button
          className="text-xs border p-1 hover:bg-gray-200"
          onClick={() => handleOpen()}>
          {isOpen ? 'closed' : 'open'}
        </button>
      </div>
      {isOpen && (
        <div className='flex justify-end min-w-max border'>
          <ol>
            <li>item 1</li>
          </ol>
        </div>
      )}
    </header>
  );
}
