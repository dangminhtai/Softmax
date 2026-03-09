export const formatProbability = (prob: number, decimals: number = 6): string => {
  return prob.toFixed(decimals);
};

export const formatPercentage = (prob: number, decimals: number = 2): string => {
  return (prob * 100).toFixed(decimals) + '%';
};
