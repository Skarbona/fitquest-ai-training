import { Card, CardContent } from '@/components/common/Card';

interface Stat {
  label: string;
  value: string | number;
  icon?: string;
  color?: string;
}

interface StatsGridProps {
  stats: Stat[];
  columns?: 2 | 3 | 4;
}

export function StatsGrid({ stats, columns = 4 }: StatsGridProps) {
  const gridCols = {
    2: 'grid-cols-2',
    3: 'grid-cols-3',
    4: 'grid-cols-4',
  };

  return (
    <div className={`grid ${gridCols[columns]} gap-4`}>
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
                <p className={`text-2xl font-bold ${stat.color || 'text-gray-900'}`}>
                  {stat.value}
                </p>
              </div>
              {stat.icon && <span className="text-4xl">{stat.icon}</span>}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

