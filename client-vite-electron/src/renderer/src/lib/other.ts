export const setValue: any = (obj: any, path: string[] = [], value: any) => {
  if (path.length < 1) return obj;
  if (path.length === 1) return { ...obj, [path[0]]: value };

  return { ...obj, [path[0]]: setValue(obj[path[0]], path.slice(1), value) };
};

export const setNestedValue = (obj: any, path: string, value: any) => {
  const keys = path.split(".");

  return setValue(obj, keys, value);
};

export const getValue: any = (obj: any, path: string[] = []) => {
  if (!obj) return;
  if (path.length < 1) return obj;
  if (path.length === 1) return obj[path[0]];

  return getValue(obj[path[0]], path.slice(1));
};
export const getNestedValue = (obj: any, path: any) => {
  if (!obj) return;
  if (!path || typeof path !== "string") return obj;
  const keys = path.split(".");

  return getValue(obj, keys);
};
