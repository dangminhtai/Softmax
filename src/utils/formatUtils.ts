export const formatProbability = (prob: number, decimals: number = 6): string => {
  return prob.toFixed(decimals);
};

export const formatPercentage = (prob: number, decimals: number = 2): string => {
  return (prob * 100).toFixed(decimals) + '%';
};

export const format1DArray = (arr: number[], decimals: number = 6): string => {
  return `{{${arr.map(v => formatProbability(v, decimals)).join(', ')}}}`;
};

export const format2DArray = (arr: number[][], decimals: number = 6): string => {
  const rows = arr.map(row => `{${row.map(v => formatProbability(v, decimals)).join(', ')}}`);
  return `{${rows.join(', ')}}`;
};
