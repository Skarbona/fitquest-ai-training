export function sortByDate(items: any[], key: string, order: 'asc' | 'desc' = 'desc') {
  return [...items].sort((a, b) => {
    const dateA = new Date(a[key]).getTime();
    const dateB = new Date(b[key]).getTime();
    return order === 'desc' ? dateB - dateA : dateA - dateB;
  });
}

export function sortByNumber(items: any[], key: string, order: 'asc' | 'desc' = 'desc') {
  return [...items].sort((a, b) => {
    return order === 'desc' ? b[key] - a[key] : a[key] - b[key];
  });
}

export function sortByString(items: any[], key: string, order: 'asc' | 'desc' = 'asc') {
  return [...items].sort((a, b) => {
    const valueA = String(a[key]).toLowerCase();
    const valueB = String(b[key]).toLowerCase();
    
    if (order === 'asc') {
      return valueA < valueB ? -1 : valueA > valueB ? 1 : 0;
    } else {
      return valueA > valueB ? -1 : valueA < valueB ? 1 : 0;
    }
  });
}

