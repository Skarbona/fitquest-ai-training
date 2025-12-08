'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { setSidebarOpen } from '@/store/slices/uiSlice';
import { PAGE_ROUTES } from '@/constants';

export function Sidebar() {
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const { sidebarOpen } = useAppSelector((state) => state.ui);
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  if (!isAuthenticated) return null;

  const navItems = [
    { href: PAGE_ROUTES.DASHBOARD, label: 'Dashboard', icon: '📊' },
    { href: PAGE_ROUTES.CHALLENGES, label: 'Challenges', icon: '🎯' },
    { href: PAGE_ROUTES.ACTIVITIES, label: 'Activities', icon: '📝' },
    { href: PAGE_ROUTES.PROGRESS, label: 'Progress', icon: '📈' },
    { href: PAGE_ROUTES.LEADERBOARD, label: 'Leaderboard', icon: '🏆' },
    { href: PAGE_ROUTES.SOCIAL, label: 'Social', icon: '👥' },
    { href: PAGE_ROUTES.SETTINGS, label: 'Settings', icon: '⚙️' },
  ];

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => dispatch(setSidebarOpen(false))}
        ></div>
      )}

      <aside
        className={`fixed top-16 left-0 h-[calc(100vh-4rem)] w-64 bg-white border-r border-gray-200 transform transition-transform duration-200 z-30 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <nav className="p-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => dispatch(setSidebarOpen(false))}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                pathname === item.href
                  ? 'bg-primary-50 text-primary-600'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
}

