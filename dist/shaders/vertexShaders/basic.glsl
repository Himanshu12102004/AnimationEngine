#version 300es
precision mediump float;
in vec3 a_postion;
int main(){
gl_Position =vec4(a_position,1);
}