interface CelAssets {
  paper: string;
  tooth: string;
  dust: string[];
  marker: string;
  longCang: string;
  caveat: string;
}

export interface CelCopy {
  boxBrand: string;
  boxDetail: string;
  taglineLeft: string;
  taglineRight: string;
}

interface CelScene {
  draw(
    context: CanvasRenderingContext2D,
    pixelRatio: number,
    time: number,
    values: CelCopy,
    durationFrames: number,
  ): void;
}

export function loadCelScene(assets: CelAssets): Promise<CelScene>;
