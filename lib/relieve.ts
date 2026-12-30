import {
  AmbientLight,
  CanvasTexture,
  Color,
  CustomToneMapping,
  ExtrudeGeometry,
  Mesh,
  MeshStandardMaterial,
  Path,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  RepeatWrapping,
  Scene,
  ShaderChunk,
  Shape,
  SpotLight,
  SRGBColorSpace,
  WebGLRenderer,
} from 'three';
import logo from '@/content/logo.json';

/**
 * El logo del estudio construido en papel y pegado a un muro del mismo color.
 * Las caras salen de las coordenadas del logo original (lienzo de 1000 x 1000). Cada bloque se
 * inclina hacia atrás lo mismo que en el dibujo, así que visto de frente coincide con el logo.
 */
type Punto = [number, number];
type Bloque = { cara: Punto[]; hueco?: Punto[]; atras: Punto; grosor: number };

const BLOQUES: Bloque[] = [
  {
    cara: [[336, 210], [486, 221], [486, 257], [389, 260], [382, 421], [448, 420], [446, 465], [382, 469], [390, 657], [314, 663]],
    atras: [-32, -34],
    grosor: 1.15,
  },
  {
    cara: [[463, 514], [551, 511], [547, 639], [465, 641]],
    hueco: [[491, 543], [529, 546], [519, 606], [490, 606]],
    atras: [-21, -27],
    grosor: 0.85,
  },
  {
    cara: [[585, 268], [627, 256], [624, 408], [657, 407], [661, 451], [618, 443], [625, 635], [581, 635], [592, 437], [537, 439], [537, 416], [590, 411]],
    atras: [-16, -15],
    grosor: 0.65,
  },
  {
    cara: [[685, 512], [765, 516], [745, 625], [677, 617]],
    hueco: [[702, 535], [750, 529], [731, 597], [695, 592]],
    atras: [-13, -14],
    grosor: 0.6,
  },
];

const CARTULINA = '#D0D344';
const X = (x: number) => (x - 500) / 100;
const Y = (y: number) => (500 - y) / 100;
const mezcla = (a: number, b: number, t: number) => a + (b - a) * t;

/** Grano de cartulina. Se genera aquí para no descargar una textura. */
function grano() {
  const n = 256;
  const c = document.createElement('canvas');
  c.width = c.height = n;
  const g = c.getContext('2d')!;
  const d = g.createImageData(n, n);
  for (let i = 0; i < d.data.length; i += 4) {
    const v = 118 + Math.random() * 40;
    d.data[i] = d.data[i + 1] = d.data[i + 2] = v;
    d.data[i + 3] = 255;
  }
  g.putImageData(d, 0, 0);
  g.globalAlpha = 0.5;
  g.filter = 'blur(1px)';
  g.drawImage(c, 0, 0);
  const t = new CanvasTexture(c);
  t.wrapS = t.wrapT = RepeatWrapping;
  t.repeat.set(26, 26);
  return t;
}

function texturaTexto() {
  const c = document.createElement('canvas');
  c.width = 1400;
  c.height = 340;
  const g = c.getContext('2d')!;
  g.scale(2, 2);
  g.translate(-180, -665);
  g.fillStyle = '#1D1D1B';
  g.fill(new Path2D(logo.texto), 'evenodd');
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/**
 * Revelado: hasta el tono de la cartulina no cambia nada; de ahí hacia arriba la luz se comprime
 * y se aclara, como en papel fotográfico, en vez de quemarse en amarillo neón.
 */
const REVELADO = `vec3 CustomToneMapping( vec3 color ) {
  float m = max( color.r, max( color.g, color.b ) );
  const float a = 0.655;
  const float b = 1.0;
  if ( m <= a ) return color;
  float n = 1.0 - exp( -( m - a ) / ( b - a ) );
  vec3 c = color * ( ( a + ( b - a ) * n * 0.82 ) / m );
  return mix( c, vec3( dot( c, vec3( 0.34, 0.5, 0.16 ) ) * 1.06 ), n * 0.34 );
}`;

export type EstadoRelieve = {
  /** 0 = cerca y de lado, 1 = de frente, idéntico al logo. */
  camara: number;
  /** Posición de la lámpara, de -1 a 1 en cada eje. */
  lampara: Punto;
  /** Potencia de la lámpara, de 0 a 1. */
  brillo: number;
};

export function crearRelieve(lienzo: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({ canvas: lienzo, antialias: true, powerPreference: 'high-performance' });
  ShaderChunk.tonemapping_pars_fragment = ShaderChunk.tonemapping_pars_fragment.replace(
    'vec3 CustomToneMapping( vec3 color ) { return color; }',
    REVELADO,
  );
  renderer.toneMapping = CustomToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.setClearColor(new Color(CARTULINA).multiplyScalar(0.03));

  const escena = new Scene();
  const camara = new PerspectiveCamera(30, 1, 0.5, 400);
  const bump = grano();

  const muro = new MeshStandardMaterial({ color: CARTULINA, roughness: 1, bumpMap: bump, bumpScale: 0.35 });
  const canto = new MeshStandardMaterial({ color: CARTULINA, roughness: 1 });
  const cara = new MeshStandardMaterial({ color: '#ffffff', roughness: 0.95 });

  const pared = new Mesh(new PlaneGeometry(90, 90), muro);
  pared.receiveShadow = true;
  escena.add(pared);

  for (const b of BLOQUES) {
    const forma = new Shape();
    b.cara.forEach(([x, y], i) => (i ? forma.lineTo(X(x), Y(y)) : forma.moveTo(X(x), Y(y))));
    forma.closePath();
    if (b.hueco) {
      const h = new Path();
      b.hueco.forEach(([x, y], i) => (i ? h.lineTo(X(x), Y(y)) : h.moveTo(X(x), Y(y))));
      h.closePath();
      forma.holes.push(h);
    }
    const geo = new ExtrudeGeometry(forma, { depth: b.grosor, bevelEnabled: false, steps: 1 });
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const k = 1 - p.getZ(i) / b.grosor;
      p.setX(i, p.getX(i) + (b.atras[0] / 100) * k);
      p.setY(i, p.getY(i) - (b.atras[1] / 100) * k);
    }
    geo.computeVertexNormals();
    const m = new Mesh(geo, [cara, canto]);
    m.castShadow = m.receiveShadow = true;
    escena.add(m);
  }

  const mapaTexto = texturaTexto();
  const texto = new Mesh(
    new PlaneGeometry(7, 1.7),
    new MeshStandardMaterial({ map: mapaTexto, transparent: true, roughness: 0.9 }),
  );
  texto.position.set(X(180 + 350), Y(665 + 85), 0.012);
  texto.receiveShadow = true;
  escena.add(texto);

  const ambiente = new AmbientLight('#fffbe8', 1);
  const lampara = new SpotLight('#ffffff', 1, 0, 0.95, 1, 2);
  lampara.castShadow = true;
  const sombra = window.innerWidth < 700 ? 1024 : 2048;
  lampara.shadow.mapSize.set(sombra, sombra);
  lampara.shadow.radius = 5;
  lampara.shadow.bias = -0.0006;
  lampara.shadow.normalBias = 0.02;
  lampara.shadow.camera.near = 2;
  lampara.shadow.camera.far = 40;
  escena.add(ambiente, lampara, lampara.target);

  let altoFinal = 16;
  let vivo = true;

  return {
    /** `diametro`: tamaño en pixeles CSS que ocuparía el círculo del logo visto de frente. */
    medir(ancho: number, alto: number, diametro: number) {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, ancho < 700 ? 1.5 : 1.75));
      renderer.setSize(ancho, alto, false);
      camara.aspect = ancho / alto;
      altoFinal = (alto / diametro) * 10;
    },
    pintar({ camara: t, lampara: [lx, ly], brillo }: EstadoRelieve) {
      if (!vivo) return;
      const ancho = altoFinal * camara.aspect;
      // Al inicio la cámara está cerca y con un lente abierto; termina lejos y con telefoto (dolly zoom).
      const alto = mezcla(Math.min(altoFinal, (6.4 * altoFinal) / Math.min(ancho, 12)), altoFinal, t);
      const dist = mezcla(9, 70, t * t);
      const az = mezcla(-0.62, 0, t);
      const el = mezcla(0.3, 0, t);
      const cx = mezcla(-0.75, 0, t);
      const cy = mezcla(0.85, 0, t);
      camara.fov = (Math.atan(alto / 2 / dist) * 360) / Math.PI;
      camara.position.set(cx + Math.sin(az) * Math.cos(el) * dist, cy + Math.sin(el) * dist, Math.cos(az) * Math.cos(el) * dist);
      camara.lookAt(cx, cy, 0.2);
      camara.updateProjectionMatrix();

      lampara.position.set(lx * 11, ly * 11, 6.5);
      const d2 = lampara.position.lengthSq();
      const cos = lampara.position.z / Math.sqrt(d2);
      // La suma de ambiente y lámpara en el centro del muro da exactamente el color de la cartulina.
      const relleno = Math.PI * 0.3;
      ambiente.intensity = relleno * mezcla(0.1, 1, brillo * brillo);
      lampara.intensity = ((Math.PI - relleno) / Math.max(cos, 0.42)) * d2 * brillo;
      renderer.render(escena, camara);
    },
    destruir() {
      vivo = false;
      escena.traverse((o) => {
        if (o instanceof Mesh) o.geometry.dispose();
      });
      [muro, canto, cara, texto.material].forEach((m) => m.dispose());
      bump.dispose();
      mapaTexto.dispose();
      lampara.shadow.map?.dispose();
      renderer.dispose();
    },
  };
}

export type Relieve = ReturnType<typeof crearRelieve>;
