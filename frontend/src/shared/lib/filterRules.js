export const applyFilters = (items, filters, rules) =>
  items.filter((item) =>
    Object.entries(rules).every(([key, test]) => {
      const value = filters[key];
      const isEmpty =
        value == null || (Array.isArray(value) && value.length === 0);
      return isEmpty || test(item, value);
    }),
  );

export const inRange =
  (getValue) =>
  (item, [min, max]) =>
    getValue(item) >= min && getValue(item) <= max;

export const atLeast = (getValue) => (item, min) => getValue(item) >= min;

export const atMost = (getValue) => (item, max) => getValue(item) <= max;

export const oneOf = (getValue) => (item, list) =>
  list.includes(getValue(item));

export const hasAll = (getList) => (item, selected) => {
  const own = getList(item) ?? [];
  return selected.every((s) => own.includes(s));
};

export const getRange = (items, getValue) => {
  if (!items.length) return { min: 0, max: 0 };
  const values = items.map(getValue);
  return { min: Math.min(...values), max: Math.max(...values) };
};
