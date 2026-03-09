export const extractNumbers = (input: string): number[] => {
  const regex = /-?\d+(\.\d+)?/g;
  const matches = input.match(regex);
  if (!matches) return [];
  return matches.map(Number);
};

export const calculateSoftmax = (logits: number[]): number[] => {
  if (logits.length === 0) return [];
  // Sử dụng maxLogit để tăng tính ổn định số học (numerical stability)
  // Tránh tràn số (overflow) khi tính e^x với x lớn
  const maxLogit = Math.max(...logits);
  const exponentials = logits.map((logit) => Math.exp(logit - maxLogit));
  const sumExponentials = exponentials.reduce((sum, exp) => sum + exp, 0);
  return exponentials.map((exp) => exp / sumExponentials);
};
