import { Card, CardContent } from '@/components/common/Card';
import { Button } from '@/components/common';
import Link from 'next/link';

export function QuickActions() {
  const actions = [
    {
      icon: '📝',
      label: 'Log Activity',
      href: '/activities',
      color: 'bg-blue-50 text-blue-600',
    },
    {
      icon: '🎯',
      label: 'Browse Challenges',
      href: '/challenges',
      color: 'bg-purple-50 text-purple-600',
    },
    {
      icon: '📈',
      label: 'View Progress',
      href: '/progress',
      color: 'bg-green-50 text-green-600',
    },
    {
      icon: '🏆',
      label: 'Leaderboard',
      href: '/leaderboard',
      color: 'bg-orange-50 text-orange-600',
    },
  ];

  return (
    <Card>
      <CardContent>
        <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-3">
          {actions.map((action, index) => (
            <Link key={index} href={action.href}>
              <div className={`${action.color} rounded-lg p-4 text-center hover:shadow-md transition-shadow cursor-pointer`}>
                <span className="text-3xl block mb-2">{action.icon}</span>
                <span className="text-sm font-medium">{action.label}</span>
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

