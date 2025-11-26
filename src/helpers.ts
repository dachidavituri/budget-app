export const fetchData = (key: string | null) => {
  const value = key ? localStorage.getItem(key) : null;
  return value ? JSON.parse(value) : null;
};
