import "../../css/Editor/main.css";
import { startEngine } from "../Engine/startEngine";

import { renderingStore } from "../store/renderingStore";

const horizontalDividers = document.querySelectorAll(".horizontal-divider");
let canvas = document.querySelector("canvas");
renderingStore.canvas = canvas!;
let renderingArea = document.querySelector(".rendering-area");
let isClicked = false;
let dragDir = 0; //-1 for horzontal drag and 1 for vertical drag

let paneLT: Element | null = null;
let paneRB: Element | null = null;
let paneBoundsLT = {
  left: 0,
  right: 0,
  bottom: 0,
  top: 0,
};
let paneBoundsRB = {
  left: 0,
  right: 0,
  bottom: 0,
  top: 0,
};
export const addEvent = <K extends keyof HTMLElementEventMap>(
  element: Element,
  eventType: K,
  callback: (event: HTMLElementEventMap[K]) => void,
) => {
  (element as HTMLElement).addEventListener(eventType, callback);
};

horizontalDividers.forEach((elem) => {
  addEvent(elem, "mousedown", (event) => {
    if (event.button === 0) {
      isClicked = true;
      dragDir = -1;
      document.body.style.cursor = "row-resize";
      paneLT = elem.parentElement?.querySelector(".horizontal-pane-top")!;
      paneRB = elem.parentElement?.querySelector(".horizontal-pane-bottom")!;
      paneBoundsLT = paneLT.getBoundingClientRect();
      paneBoundsRB = paneRB.getBoundingClientRect();
    }
  });
});

const verticalDividers = document.querySelectorAll(".vertical-divider");
verticalDividers.forEach((elem) => {
  addEvent(elem, "mousedown", (event) => {
    if (event.button === 0) {
      isClicked = true;
      dragDir = 1;
      document.body.style.cursor = "col-resize";
      paneLT = elem.parentElement?.querySelector(".vertical-pane-left")!;
      paneRB = elem.parentElement?.querySelector(".vertical-pane-right")!;
      paneBoundsLT = paneLT.getBoundingClientRect();
      paneBoundsRB = paneRB.getBoundingClientRect();
    }
  });
});

window.addEventListener("mousemove", (event) => {
  if (isClicked) {
    if (dragDir == 1) {
      let newWidthLT = event.clientX - paneBoundsLT.left;
      let newWidthRB = paneBoundsRB.right - event.clientX;
      (paneLT as HTMLElement).style.width = `${newWidthLT}px`;
      (paneRB as HTMLElement).style.width = `${newWidthRB}px`;
      resizeCanvas();
    } else if (dragDir == -1) {
      let newHeightLT = event.clientY - paneBoundsLT.top;
      let newHeightRB = paneBoundsRB.bottom - event.clientY;
      (paneLT as HTMLElement).style.height = `${newHeightLT}px`;
      (paneRB as HTMLElement).style.height = `${newHeightRB}px`;
      resizeCanvas();
    }
  }
});

window.addEventListener("mouseup", () => {
  isClicked = false;
  dragDir = 0;
  document.body.style.cursor = "";
});

const resizeCanvas = () => {
  const bounds = renderingArea!.getBoundingClientRect();

  const boxWidth = bounds.width;
  const boxHeight = bounds.height;
  const aspectRatio = renderingStore.aspectRatio;

  const bestWidth = aspectRatio * boxHeight;

  if (bestWidth > boxWidth) {
    renderingStore.canvasWidth = boxWidth;
    renderingStore.canvasHeight = boxWidth / aspectRatio;
  } else {
    renderingStore.canvasWidth = bestWidth;
    renderingStore.canvasHeight = boxHeight;
  }

  renderingStore.renderingScaleX =
    renderingStore.canvasWidth / renderingStore.renderingResolutionX;
  renderingStore.renderingScaleY =
    renderingStore.canvasHeight / renderingStore.renderingResolutionY;
  canvas!.style.width = `${renderingStore.canvasWidth}px`;
  canvas!.style.height = `${renderingStore.canvasHeight}px`;
};
setTimeout(() => {
  resizeCanvas();
  startEngine();
}, 0);
