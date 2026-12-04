export function createFinanceScene(copy: {
  company: string;
  unit: string;
  revenues: number[];
}): (context: CanvasRenderingContext2D, time: number, pixelRatio: number) => void;
