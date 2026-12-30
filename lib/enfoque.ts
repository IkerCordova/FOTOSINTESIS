/**
 * Cambio de foco sobre una fotografía, con un mapa de profundidad.
 * WebGL2 directo, sin librerías. Con `fuerza` 0 la imagen queda igual que el original.
 */
const VERTICE = `#version 300 es
in vec2 a; out vec2 uv;
void main(){ uv = vec2(a.x, 1.0 - a.y); gl_Position = vec4(a * 2.0 - 1.0, 0.0, 1.0); }`;

const FRAGMENTO = `#version 300 es
precision highp float;
uniform sampler2D foto, prof;
uniform float foco, fuerza, aspecto, nivel;
in vec2 uv; out vec4 o;
const int N = 40;
float circulo(float d){ return clamp((abs(d - foco) - 0.035) * 2.6, 0.0, 1.0) * fuerza; }
void main(){
  float d = texture(prof, uv).r;
  float c = circulo(d);
  // El borde de lo desenfocado se abre un poco sobre lo nítido, como en un lente real.
  for (int i = 0; i < 8; i++){
    float a = float(i) * 0.7854;
    float dv = texture(prof, uv + vec2(cos(a), sin(a) * aspecto) * 0.006).r;
    if (dv > d) c = max(c, circulo(dv) * 0.7);
  }
  float R = c * 0.021;
  float lod = max(0.0, log2(max(R * nivel, 1.0)) - 1.9);
  vec3 s = vec3(0.0); float w = 0.0;
  for (int i = 0; i < N; i++){
    float r = sqrt((float(i) + 0.5) / float(N)) * R;
    float a = float(i) * 2.39996;
    vec2 q = uv + vec2(cos(a), sin(a) * aspecto) * r;
    float dq = texture(prof, q).r;
    // Un punto nítido de adelante no mancha el fondo borroso.
    float k = dq > d + 0.04 ? circulo(dq) / max(c, 0.001) : 1.0;
    k = clamp(k, 0.0, 1.0) + 0.0001;
    vec3 t = textureLod(foto, q, lod).rgb;
    t *= t;
    k *= 1.0 + 2.2 * smoothstep(0.62, 1.0, max(t.r, t.g)) * c;
    s += t * k; w += k;
  }
  o = vec4(sqrt(s / w), 1.0);
}`;

export type Enfoque = { pintar(foco: number, fuerza: number): void; medir(ancho: number, alto: number): void; destruir(): void };

export function crearEnfoque(lienzo: HTMLCanvasElement, foto: HTMLImageElement, profundidad: HTMLImageElement): Enfoque | null {
  const gl = lienzo.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return null;

  const compilar = (tipo: number, codigo: string) => {
    const s = gl.createShader(tipo)!;
    gl.shaderSource(s, codigo);
    gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, compilar(gl.VERTEX_SHADER, VERTICE));
  gl.attachShader(prog, compilar(gl.FRAGMENT_SHADER, FRAGMENTO));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);

  const caja = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, caja);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(prog, 'a');
  gl.enableVertexAttribArray(a);
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);

  const textura = (unidad: number, img: HTMLImageElement, mip: boolean) => {
    const t = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unidad);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    if (mip) gl.generateMipmap(gl.TEXTURE_2D);
    return t;
  };
  const tFoto = textura(0, foto, true);
  const tProf = textura(1, profundidad, false);
  const u = (n: string) => gl.getUniformLocation(prog, n);
  gl.uniform1i(u('foto'), 0);
  gl.uniform1i(u('prof'), 1);
  gl.uniform1f(u('aspecto'), foto.naturalWidth / foto.naturalHeight);
  gl.uniform1f(u('nivel'), foto.naturalWidth);
  const uFoco = u('foco');
  const uFuerza = u('fuerza');

  return {
    medir(ancho, alto) {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      lienzo.width = Math.round(ancho * dpr);
      lienzo.height = Math.round(alto * dpr);
      gl.viewport(0, 0, lienzo.width, lienzo.height);
    },
    pintar(foco, fuerza) {
      gl.uniform1f(uFoco, foco);
      gl.uniform1f(uFuerza, fuerza);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
    destruir() {
      gl.deleteTexture(tFoto);
      gl.deleteTexture(tProf);
      gl.deleteBuffer(caja);
      gl.deleteProgram(prog);
    },
  };
}
