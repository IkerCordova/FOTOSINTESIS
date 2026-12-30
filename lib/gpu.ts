let respuesta: boolean | undefined;

/**
 * ¿El equipo tiene aceleración gráfica real? Si no, el sitio usa las versiones sin 3D:
 * la entrada con el logo plano, el logo fijo en Estudio y la foto original en Trabajo destacado.
 */
export function hayGpu() {
  if (respuesta !== undefined) return respuesta;
  const { deviceMemory } = navigator as Navigator & { deviceMemory?: number };
  if (deviceMemory && deviceMemory <= 2) return (respuesta = false);
  try {
    const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true });
    const info = gl?.getExtension('WEBGL_debug_renderer_info');
    const motor = gl ? String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER)) : '';
    // Algunos navegadores entregan WebGL dibujado por el procesador sin avisarlo.
    respuesta = !!gl && !/swiftshader|llvmpipe|software|basic render/i.test(motor);
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    respuesta = false;
  }
  return respuesta;
}
