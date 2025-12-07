export function filterByDateRange(
  items: any[],
  dateKey: string,
  startDate: Date,
  endDate: Date
) {
  return items.filter((item) => {
    const itemDate = new Date(item[dateKey]);
    return itemDate >= startDate && itemDate <= endDate;
  });
}

export function filterByProperty(items: any[], key: string, value: any) {
  return items.filter((item) => item[key] === value);
}

export function filterBySearch(items: any[], keys: string[], searchTerm: string) {
  const lowerSearch = searchTerm.toLowerCase();
  return items.filter((item) =>
    keys.some((key) => {
      const value = String(item[key]).toLowerCase();
      return value.includes(lowerSearch);
    })
  );
}

export function filterByMultiple(items: any[], filters: Record<string, any>) {
  return items.filter((item) =>
    Object.entries(filters).every(([key, value]) => {
      if (value === null || value === undefined || value === '') return true;
      return item[key] === value;
    })
  );
}

