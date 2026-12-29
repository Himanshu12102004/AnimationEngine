import { renderingStore } from "../store/renderingStore";
import { loadShader } from "./utils/loadShader";

export let startEngine = async () => {
  const gl = renderingStore.canvas?.getContext("webgl2");
  if (!gl) {
    throw "Your browser does not support webgl2";
  }
  renderingStore.gl = gl;
  let vertexShader = await loadShader("vertex", "basic", gl);
  let fragShader = await loadShader("fragment", "basic", gl);
  let program = gl.createProgram();
  gl.viewport(
    0,
    0,
    renderingStore.renderingResolutionX,
    renderingStore.renderingResolutionY,
  );
  gl.attachShader(program!, vertexShader);
  gl.attachShader(program!, fragShader);
  gl.linkProgram(program);
  let buffer = gl.createBuffer();
  let loc = gl.getAttribLocation(program, "a_position");
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  const vertices = new Float32Array([
    0.0, 0.5, 0.0, -0.5, -0.5, 0.0, 0.5, -0.5, 0.0,
  ]);

  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);

  gl.enableVertexAttribArray(loc);

  gl.vertexAttribPointer(loc, 3, gl.FLOAT, false, 0, 0);
  gl.useProgram(program!);
  
  gl.drawArrays(gl.TRIANGLES, 0, 3);
};
