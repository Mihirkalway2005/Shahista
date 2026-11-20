export function initShaderBackground() {
  const canvas = document.getElementById('hero-shader-canvas');
  if (!canvas) return;

  const gl = canvas.getContext('webgl', {
    alpha: false,
    antialias: true,
    powerPreference: 'high-performance'
  });
  if (!gl) return;

  const vertexShaderSource = `
    attribute vec2 a_position;
    varying vec2 v_uv;
    void main() {
      v_uv = a_position * 0.5 + 0.5;
      gl_Position = vec4(a_position, 0.0, 1.0);
    }
  `;

  // Optical Fluted / Reeded Glass + Chromatic Liquid-Metal Refraction Shader
  // Reproduces the exact vertical cylindrical ribs and hanging U-shaped parabolic
  // chromatic refraction loops from the reference hero (Screenshots 9 & 10).
  const fragmentShaderSource = `
    precision highp float;
    varying vec2 v_uv;
    uniform vec2 u_resolution;
    uniform vec2 u_mouse;
    uniform float u_time;
    uniform float u_lightMode;

    float hash(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    // Cosine-based continuous iridescent color spectrum
    vec3 cosinePalette(float t, vec3 a, vec3 b, vec3 c, vec3 d) {
      return a + b * cos(6.283185 * (c * t + d));
    }

    vec3 acesFilm(vec3 x) {
      return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
    }

    void main() {
      vec2 uv = v_uv;
      float aspect = u_resolution.x / max(u_resolution.y, 1.0);
      float t = u_time * 0.28;

      // Subtle cursor fluid displacement
      vec2 m = uv - u_mouse;
      m.x *= aspect;
      float mouseWave = exp(-dot(m, m) * 5.0);

      // Non-uniform flute density: broader crimson/amber ribs on the left,
      // tighter high-refraction chromatic ribs on the right (matching Screenshot 10)
      float xNonLinear = uv.x + 0.18 * pow(uv.x, 2.2)
                       + 0.022 * sin(uv.y * 2.2 - t * 0.9)
                       + mouseWave * m.x * 0.08;

      // Total ~15 vertical fluted columns with organic width modulation
      float fluteCoord = xNonLinear * 14.5 + 0.55 * sin(uv.x * 9.0 + t * 0.5);
      float fluteIndex = floor(fluteCoord);
      float fluteLocal = fract(fluteCoord) * 2.0 - 1.0; // -1.0 to +1.0 across each vertical rib

      // Smooth cylindrical glass profile for each vertical rib
      float cylinderZ = sqrt(max(0.02, 1.0 - fluteLocal * fluteLocal * 0.92));

      // Per-column phase variation so adjacent columns have staggered vertical heights
      float colSeed = sin(fluteIndex * 1.73 + cos(fluteIndex * 0.91) * 1.4);
      float colSpeed = 0.6 + 0.4 * cos(fluteIndex * 2.1);

      // Parabolic U-arch refraction inside each vertical column:
      // Near the center of each rib (fluteLocal = 0), the wave dips down into a U-shape,
      // while near the rib edges (abs(fluteLocal) -> 1), it pulls upward!
      float uArchCurve = (fluteLocal * fluteLocal) * (0.55 + 0.45 * uv.x);

      // Underlying flowing liquid-metal wave coordinate sampled through the fluted glass
      float sampleY = uv.y * (1.15 + 0.55 * uv.x)
                    + uArchCurve * (0.85 + 0.5 * sin(colSeed + t * 0.6))
                    + colSeed * 0.38
                    - t * colSpeed * 0.32
                    + mouseWave * 0.14;

      float sampleX = uv.x + fluteLocal * (0.045 + 0.04 * uv.x);

      // Multi-harmonic smooth wave field (creates nested U-rings in upper-right)
      float wave1 = sin(sampleY * 5.8 + sin(sampleX * 6.5 - t * 0.7) * 0.85);
      float wave2 = cos(sampleY * 11.2 - sampleX * 4.2 + t * 0.55);
      float combinedWave = wave1 * 0.68 + wave2 * 0.32;

      // Shared optical wave & flute masks (used by both dark gold chrome & light silver chrome)
      float warmPhase = smoothstep(-0.85, 0.92, combinedWave);
      float cyanMask = smoothstep(0.35, 0.92, sin(sampleY * 6.4 + fluteLocal * 1.4));
      float darkRing = smoothstep(-0.92, -0.35, cos(sampleY * 12.5 + colSeed * 2.0));
      float rightBlend = smoothstep(0.36, 0.72, uv.x + 0.06 * sin(uv.y * 3.0));
      float monoWave = smoothstep(-0.60, 0.85, sin(sampleY * 6.0 - fluteLocal * 1.2 + colSeed));

      // Dark-mode sculpted liquid gold chrome & jet-obsidian fluted glass
      vec3 chromeBlack     = vec3(0.016, 0.014, 0.014);
      vec3 chromeUmber     = vec3(0.240, 0.165, 0.055);
      vec3 chromeGold      = vec3(0.880, 0.675, 0.255);
      vec3 chromeChampagne = vec3(1.000, 0.895, 0.560);
      vec3 chromeMirror    = vec3(1.000, 0.975, 0.865);

      // Sharp metallic S-curve reflection band (creates real polished-chrome contrast, not muddy brown)
      float metalBand = smoothstep(-0.65, 0.75, sin(sampleY * 5.2 + cos(sampleX * 5.8 - t * 0.6) * 0.9));
      float chromeRidge = pow(max(0.0, sin(sampleY * 8.6 + fluteLocal * 1.45 + colSeed * 1.3)), 2.2);
      float darkGroove = smoothstep(-0.96, -0.22, cos(sampleY * 10.5 + colSeed * 1.8));

      // Left side: broad liquid champagne-gold chrome ribbons over jet obsidian
      vec3 goldLeft = mix(chromeBlack, chromeUmber, smoothstep(0.08, 0.34, warmPhase));
      goldLeft = mix(goldLeft, chromeGold, smoothstep(0.28, 0.62, warmPhase));
      goldLeft = mix(goldLeft, chromeChampagne, smoothstep(0.58, 0.86, warmPhase));
      goldLeft = mix(goldLeft, chromeMirror, pow(warmPhase, 3.8) * 0.82);

      // Right side: crisp nested liquid-gold U-arch mirror reflections & jet-black chrome valleys
      vec3 goldRight = mix(chromeBlack, chromeUmber, smoothstep(0.10, 0.45, metalBand) * 0.75);
      goldRight = mix(goldRight, chromeGold, smoothstep(0.32, 0.72, max(cyanMask, metalBand)));
      goldRight = mix(goldRight, chromeChampagne, chromeRidge * 0.88);
      goldRight = mix(goldRight, chromeMirror, pow(chromeRidge * cyanMask, 1.6) * 0.78);
      goldRight *= (0.14 + 0.86 * darkGroove);

      vec3 col = mix(goldLeft, goldRight, rightBlend);

      // Cylindrical vertical rib shading + anisotropic dual-edge chrome reflection
      float ribEdgeShadow = smoothstep(1.0, 0.14, abs(fluteLocal));
      float ribVolume = 0.16 + 0.84 * pow(cylinderZ, 0.78) * ribEdgeShadow;
      col *= ribVolume;

      // Secondary warm gold Fresnel rim on the opposite flute slope for real 3D chrome depth
      float rimGold = pow(max(0.0, 1.0 - cylinderZ), 2.4) * smoothstep(1.0, 0.62, abs(fluteLocal));
      col += chromeGold * rimGold * 0.42 * (0.35 + 0.65 * warmPhase);

      // Razor-crisp mirror champagne-white specular ribbon along each cylindrical flute
      float specular = pow(max(0.0, cylinderZ - abs(fluteLocal + 0.17) * 0.56), 5.8);
      float microSpec = pow(max(0.0, cylinderZ - abs(fluteLocal - 0.28) * 0.65), 11.0);
      col += chromeMirror * specular * 0.68 * smoothstep(0.12, 0.92, uv.y);
      col += chromeChampagne * microSpec * 0.34 * smoothstep(0.16, 0.95, uv.y);

      // Filmic tone mapping preserving crisp gold saturation and bright chrome peaks
      col = acesFilm(col * 1.12);

      // Smooth bottom & subtle top vignette into #0B0B0E
      vec3 bgDark = vec3(0.043, 0.043, 0.055);
      float bottomVignette = smoothstep(0.02, 0.38, uv.y);
      float topVignette = 1.0 - smoothstep(0.92, 1.0, uv.y) * 0.16;
      vec3 darkCol = mix(bgDark, col * topVignette, bottomVignette);

      // Light-mode pure monochrome silver & smoked quartz fluted glass over #F8F8FA
      vec3 bgLight = vec3(0.973, 0.973, 0.980);

      // Pure achromatic silver/quartz tonal scale (zero hue tint)
      vec3 monoHighlight = vec3(0.992, 0.992, 0.996);
      vec3 monoSilver    = vec3(0.845, 0.848, 0.860);
      vec3 monoQuartz    = vec3(0.610, 0.615, 0.635);
      vec3 monoSmoked    = vec3(0.365, 0.370, 0.392);

      // Left side: broad liquid-silver & smoked-quartz ribbons
      vec3 monoLeft = mix(monoHighlight, monoSilver, smoothstep(0.08, 0.48, warmPhase));
      monoLeft = mix(monoLeft, monoQuartz, smoothstep(0.42, 0.78, warmPhase) * 0.82);
      monoLeft = mix(monoLeft, monoSmoked, pow(warmPhase, 2.6) * 0.56);

      // Right side: crisp nested chrome U-arch reflections & frosted glass bands
      vec3 monoRight = mix(monoHighlight, monoSilver, cyanMask * 0.84);
      monoRight = mix(monoRight, monoQuartz, monoWave * (1.0 - cyanMask) * 0.78);
      monoRight = mix(monoRight, monoSmoked, (1.0 - darkRing) * 0.46);

      vec3 lightGlass = mix(monoLeft, monoRight, rightBlend);

      // Sculptural cylindrical glass rib shading & sharp frosted flute edges
      float lightFluteShade = 0.76 + 0.24 * pow(cylinderZ, 0.82) * ribEdgeShadow;
      float lightCrease = smoothstep(0.74, 1.0, abs(fluteLocal));
      lightGlass *= lightFluteShade;
      lightGlass = mix(lightGlass, lightGlass * 0.80, lightCrease * 0.52);

      // Razor-crisp pure white specular glass ribbons along each flute
      float lightSpec = pow(max(0.0, cylinderZ - abs(fluteLocal + 0.16) * 0.58), 5.6);
      lightGlass = mix(lightGlass, vec3(1.0, 1.0, 1.0), lightSpec * 0.68 * smoothstep(0.12, 0.95, uv.y));

      // Smooth fade into #F8F8FA toward the bottom metadata & Fold 2 transition
      float lightBottomFade = smoothstep(0.06, 0.48, uv.y);
      float lightTopClear = 1.0 - smoothstep(0.92, 1.0, uv.y) * 0.10;
      vec3 lightCol = mix(bgLight, lightGlass, lightBottomFade * lightTopClear * 0.92);

      col = mix(darkCol, lightCol, u_lightMode);

      // Subtle optical dither
      float dither = (hash(uv * u_resolution + fract(u_time)) - 0.5) * 0.008;
      col += dither;

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `;

  function compileShader(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  const vs = compileShader(gl.VERTEX_SHADER, vertexShaderSource);
  const fs = compileShader(gl.FRAGMENT_SHADER, fragmentShaderSource);
  if (!vs || !fs) return;

  const program = gl.createProgram();
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW
  );

  const posLoc = gl.getAttribLocation(program, 'a_position');
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(program, 'u_resolution');
  const uMouse = gl.getUniformLocation(program, 'u_mouse');
  const uTime = gl.getUniformLocation(program, 'u_time');
  const uLightMode = gl.getUniformLocation(program, 'u_lightMode');

  let targetMouseX = 0.65;
  let targetMouseY = 0.55;
  let currentMouseX = 0.65;
  let currentMouseY = 0.55;

  const darkMedia = window.matchMedia('(prefers-color-scheme: dark)');
  const getIsLightTheme = () => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    const content = meta ? meta.content.trim() : 'light dark';
    if (content === 'light') return true;
    if (content === 'dark') return false;
    return !darkMedia.matches;
  };

  let targetLight = getIsLightTheme() ? 1.0 : 0.0;
  let currentLight = targetLight;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const cssWidth = rect.width || canvas.clientWidth || window.innerWidth;
    const cssHeight = rect.height || canvas.clientHeight || window.innerHeight;
    const nextWidth = Math.max(1, Math.round(cssWidth * dpr));
    const nextHeight = Math.max(1, Math.round(cssHeight * dpr));

    if (canvas.width !== nextWidth || canvas.height !== nextHeight) {
      canvas.width = nextWidth;
      canvas.height = nextHeight;
      gl.viewport(0, 0, nextWidth, nextHeight);
      return true;
    }
    return false;
  };

  resize();
  window.addEventListener('resize', resize, { passive: true });

  window.addEventListener(
    'pointermove',
    (e) => {
      targetMouseX = e.clientX / Math.max(window.innerWidth, 1);
      targetMouseY = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
    },
    { passive: true }
  );

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const startTime = performance.now();

  function render(now) {
    resize();

    const elapsed = prefersReducedMotion.matches ? 2.4 : (now - startTime) * 0.001;
    currentMouseX += (targetMouseX - currentMouseX) * 0.04;
    currentMouseY += (targetMouseY - currentMouseY) * 0.04;
    currentLight = prefersReducedMotion.matches
      ? targetLight
      : currentLight + (targetLight - currentLight) * 0.08;

    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform2f(uMouse, currentMouseX, currentMouseY);
    gl.uniform1f(uTime, elapsed);
    gl.uniform1f(uLightMode, currentLight);

    gl.drawArrays(gl.TRIANGLES, 0, 6);

    if (!prefersReducedMotion.matches) {
      requestAnimationFrame(render);
    }
  }

  const syncSize = () => {
    if (resize() && prefersReducedMotion.matches) {
      render(performance.now());
    }
  };

  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(syncSize);
    ro.observe(canvas);
  }
  window.addEventListener('load', syncSize, { once: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncSize);
  }

  const syncTheme = () => {
    targetLight = getIsLightTheme() ? 1.0 : 0.0;
    if (prefersReducedMotion.matches) {
      currentLight = targetLight;
      render(performance.now());
    }
  };

  window.addEventListener('theme-change', syncTheme);
  darkMedia.addEventListener('change', syncTheme);

  requestAnimationFrame(render);
}
