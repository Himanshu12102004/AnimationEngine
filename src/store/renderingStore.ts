type RenderingStore = {
  canvas: HTMLCanvasElement | null;
  canvasHeight: number;
  canvasWidth: number;
  aspectRatio: number;
  renderingResolutionX: number;
  renderingResolutionY: number;
  renderingScaleX: number;
  renderingScaleY: number;
  gl:WebGL2RenderingContext|null;
};

export const renderingStore: RenderingStore = {
  canvas: null,
  canvasHeight: 1080,
  canvasWidth: 1920,
  aspectRatio: 16 / 9,
  renderingResolutionX: 300,
  renderingResolutionY: 300,
  renderingScaleX: 1,
  renderingScaleY: 1,
  gl:null
};
