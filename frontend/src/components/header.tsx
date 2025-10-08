'use client';

import { useState } from 'react';
import { MagnifyingGlassIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-primary-600">
                🏠 Агрегатор скидок
              </h1>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a
              href="#"
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors duration-200"
            >
              Квартиры
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors duration-200"
            >
              Застройщики
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors duration-200"
            >
              О проекте
            </a>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="btn btn-secondary btn-sm">
              <MagnifyingGlassIcon className="h-4 w-4 mr-2" />
              Поиск
            </button>
            <button className="btn btn-primary btn-sm">
              Избранное
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-md text-gray-700 hover:text-primary-600 hover:bg-gray-100 transition-colors duration-200"
            >
              {isMobileMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-gray-200">
              <a
                href="#"
                className="block px-3 py-2 text-gray-700 hover:text-primary-600 font-medium transition-colors duration-200"
              >
                Квартиры
              </a>
              <a
                href="#"
                className="block px-3 py-2 text-gray-700 hover:text-primary-600 font-medium transition-colors duration-200"
              >
                Застройщики
              </a>
              <a
                href="#"
                className="block px-3 py-2 text-gray-700 hover:text-primary-600 font-medium transition-colors duration-200"
              >
                О проекте
              </a>
              <div className="pt-4 space-y-2">
                <button className="w-full btn btn-secondary btn-sm">
                  <MagnifyingGlassIcon className="h-4 w-4 mr-2" />
                  Поиск
                </button>
                <button className="w-full btn btn-primary btn-sm">
                  Избранное
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
