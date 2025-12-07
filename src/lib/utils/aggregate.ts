export function aggregate(items: any[], key: string, aggregateKey: string) {
  return items.reduce((acc, item) => {
    const groupKey = item[key];
    if (!acc[groupKey]) {
      acc[groupKey] = [];
    }
    acc[groupKey].push(item[aggregateKey]);
    return acc;
  }, {} as Record<string, any[]>);
}

export function sum(items: any[], key: string): number {
  return items.reduce((total, item) => total + (item[key] || 0), 0);
}

export function average(items: any[], key: string): number {
  if (items.length === 0) return 0;
  return sum(items, key) / items.length;
}

export function min(items: any[], key: string): number {
  if (items.length === 0) return 0;
  return Math.min(...items.map((item) => item[key] || 0));
}

export function max(items: any[], key: string): number {
  if (items.length === 0) return 0;
  return Math.max(...items.map((item) => item[key] || 0));
}

export function count(items: any[], key: string, value: any): number {
  return items.filter((item) => item[key] === value).length;
}

