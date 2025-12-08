'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { logout } from '@/store/slices/authSlice';
import { toggleSidebar } from '@/store/slices/uiSlice';
import { PAGE_ROUTES } from '@/constants';

export function Header() {
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const { sidebarOpen } = useAppSelector((state) => state.ui);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-4">
            <button
              onClick={() => dispatch(toggleSidebar())}
              className="p-2 rounded-lg hover:bg-gray-100 lg:hidden"
            >
              <span className="text-2xl">☰</span>
            </button>
            
            <Link href={PAGE_ROUTES.HOME} className="flex items-center gap-2">
              <span className="text-2xl">🏃</span>
              <span className="text-xl font-bold text-primary-600">FitQuest</span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <Link
              href={PAGE_ROUTES.DASHBOARD}
              className={`text-sm font-medium ${
                pathname === PAGE_ROUTES.DASHBOARD
                  ? 'text-primary-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Dashboard
            </Link>
            <Link
              href={PAGE_ROUTES.CHALLENGES}
              className={`text-sm font-medium ${
                pathname === PAGE_ROUTES.CHALLENGES
                  ? 'text-primary-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Challenges
            </Link>
            <Link
              href={PAGE_ROUTES.LEADERBOARD}
              className={`text-sm font-medium ${
                pathname === PAGE_ROUTES.LEADERBOARD
                  ? 'text-primary-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Leaderboard
            </Link>
            <Link
              href={PAGE_ROUTES.PROGRESS}
              className={`text-sm font-medium ${
                pathname === PAGE_ROUTES.PROGRESS
                  ? 'text-primary-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Progress
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            {isAuthenticated && user ? (
              <>
                <Link
                  href={PAGE_ROUTES.PROFILE}
                  className="flex items-center gap-2 hover:opacity-80"
                >
                  <img
                    src={user.avatar || '/images/avatars/default-1.svg'}
                    alt={user.name}
                    className="w-8 h-8 rounded-full"
                  />
                  <span className="hidden sm:block text-sm font-medium">{user.name}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-sm text-gray-600 hover:text-gray-900"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href={PAGE_ROUTES.LOGIN}
                  className="text-sm font-medium text-gray-600 hover:text-gray-900"
                >
                  Login
                </Link>
                <Link
                  href={PAGE_ROUTES.REGISTER}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

