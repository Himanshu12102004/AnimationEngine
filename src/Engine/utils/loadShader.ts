// This file is responsible for tetching the shader from the
//public folder and compine and send it back to the caller

export const loadShader = async (
  type: string,
  shaderName: string,
  gl: WebGL2RenderingContext,
) => {
  let shaderResponse = await fetch(
    `./shaders/${type}Shaders/${shaderName}.glsl`,
  );
  let shaderSource = await shaderResponse.text();
  let glShader: WebGLShader;
  if (type == "fragment") {
    let glShaderTemp = gl.createShader(gl.FRAGMENT_SHADER);
    if (!glShaderTemp) throw "Unable to create shader";
    glShader = glShaderTemp;
  } else {
    let glShaderTemp = gl.createShader(gl.VERTEX_SHADER);
    if (!glShaderTemp) throw "Unable to create shader";
    glShader = glShaderTemp;
  }
  gl.shaderSource(glShader, shaderSource);
  gl.compileShader(glShader);

  if (!gl.getShaderParameter(glShader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(glShader));
  }
  return glShader;
};
