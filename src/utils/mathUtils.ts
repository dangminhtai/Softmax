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

export const calculateGradients = (
  probabilities: number[],
  yTrue: number[],
  x: number[]
) => {
  // dz = y_hat - y
  const dz = probabilities.map((p, i) => p - (yTrue[i] || 0));
  
  // db = dz
  const db = dz;
  
  // dW = dz * x^T
  // dW is a matrix of shape (C, F) where C is classes, F is features
  const dW = dz.map(dz_c => x.map(x_f => dz_c * x_f));
  
  return { dz, dW, db };
};

export const calculateUpdateWeights = (
  wOld: number[][],
  bOld: number[],
  dW: number[][],
  db: number[],
  learningRate: number
) => {
  // W_new = W_old - LR * dW
  const wNew = wOld.map((row, i) => 
    row.map((w, j) => w - learningRate * (dW[i]?.[j] || 0))
  );

  // b_new = b_old - LR * db
  const bNew = bOld.map((b, i) => b - learningRate * (db[i] || 0));

  return { wNew, bNew };
};
