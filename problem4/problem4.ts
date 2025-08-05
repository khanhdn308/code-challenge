export function sumToN1(n: number): number {
  if (n <= 0) {
    return 0;
  }
  return n + sumToN1(n - 1);
}

export function sumToN2(n: number): number {
  if (n <= 0) {
    return 0;
  }
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}

export function sumToN3(n: number): number {
  if (n <= 0) {
    return 0;
  }
  return (n * (n+1))/2;
}