/* Multivers Escape · Backrooms — effet caméscope VHS (passe de post-traitement)
   Bavure des couleurs (la chroma VHS est floue horizontalement), décalage rouge/bleu, lignes de balayage,
   grain, bande de « tracking » qui défile, petites secousses de ligne, vignettage et couleurs délavées.
   uPeur (0 à 1) : parasites quand l'entité approche (lignes déchirées, neige, bandes noires) ; la page active aussi
   cette passe hors du caméscope, juste pour les parasites.
   Option « réduire les animations » : image stable (pas de secousses ni de bande qui défile, grain figé). */

export const VHSShader = {
  uniforms: { tDiffuse: { value: null }, uTemps: { value: 0 }, uRes: { value: null }, uForce: { value: 1 }, uCalme: { value: 0 }, uPeur: { value: 0 } },
  vertexShader: /* glsl */`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse; uniform float uTemps; uniform vec2 uRes; uniform float uForce; uniform float uCalme; uniform float uPeur;
    varying vec2 vUv;
    float h1(float n){ return fract(sin(n) * 43758.5453); }
    float h2(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    vec3 versYIQ(vec3 c){ return vec3(dot(c, vec3(0.299, 0.587, 0.114)), dot(c, vec3(0.596, -0.274, -0.322)), dot(c, vec3(0.211, -0.523, 0.312))); }
    vec3 versRGB(vec3 y){ return vec3(y.x + 0.956 * y.y + 0.621 * y.z, y.x - 0.272 * y.y - 0.647 * y.z, y.x - 1.106 * y.y + 1.703 * y.z); }
    void main(){
      float t = uTemps * (1.0 - uCalme);
      vec2 uv = vUv;
      float ligne = floor(uv.y * uRes.y * 0.5);
      // secousses horizontales de quelques lignes, plus fortes dans la bande de tracking
      float bande = fract(t * 0.045);
      float dansBande = smoothstep(0.035, 0.0, abs(uv.y - (1.0 - bande))) * (1.0 - uCalme);
      float jit = (h1(ligne + floor(t * 30.0)) - 0.5) * 0.0016 * (1.0 - uCalme) + dansBande * (h1(ligne * 1.7 + t) - 0.5) * 0.02;
      uv.x += jit * uForce;
      // parasites de l'entité : blocs de lignes arrachés sur le côté, tremblement fin
      float pe = uPeur * (1.0 - 0.6 * uCalme);
      float bloc = floor(uv.y * 22.0 + floor(t * 11.0) * 5.0);
      uv.x += step(1.0 - pe * 0.28, h1(bloc + floor(t * 13.0))) * (h1(bloc * 3.1 + floor(t * 9.0)) - 0.5) * 0.11 * pe;
      uv.x += (h1(ligne + floor(t * 60.0)) - 0.5) * 0.008 * pe;
      // luminance un peu floue, chrominance très floue et décalée vers la droite (bavure)
      vec2 px = vec2(1.0 / uRes.x, 0.0);
      vec3 cy = vec3(0.0); float wy = 0.0;
      for (int i = -2; i <= 2; i++) { float w = 1.0 - abs(float(i)) * 0.3; cy += versYIQ(texture2D(tDiffuse, uv + px * float(i) * 1.2).rgb) * w; wy += w; }
      cy /= wy;
      vec3 cc = vec3(0.0); float wc = 0.0;
      for (int i = -4; i <= 6; i++) { float w = 1.0 - abs(float(i) - 1.0) * 0.12; cc += versYIQ(texture2D(tDiffuse, uv + px * (float(i) * 2.2 + 3.0)).rgb) * w; wc += w; }
      cc /= wc;
      vec3 yiq = vec3(cy.x, cc.y * 0.82, cc.z * 0.82);
      vec3 col = versRGB(yiq);
      // décalage rouge / bleu
      col.r = mix(col.r, versRGB(vec3(versYIQ(texture2D(tDiffuse, uv + px * 2.5).rgb).x, yiq.yz)).r, 0.5);
      col.b = mix(col.b, versRGB(vec3(versYIQ(texture2D(tDiffuse, uv - px * 2.5).rgb).x, yiq.yz)).b, 0.5);
      // couleurs délavées, noirs relevés, teinte chaude de la bande
      float l = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(vec3(l), col, 0.82);
      col = col * 0.92 + vec3(0.035, 0.03, 0.02);
      col *= vec3(1.03, 1.0, 0.93);
      // lignes de balayage
      col *= 0.93 + 0.07 * sin(vUv.y * uRes.y * 3.14159);
      // grain et neige dans la bande de tracking
      float g = h2(vUv * uRes + vec2(floor(t * 24.0) * 13.1, 0.0));
      col += (g - 0.5) * (0.07 + 0.3 * pe);
      // bandes noires qui sautent, image qui se délave
      col *= 1.0 - pe * 0.75 * step(0.93, h2(vec2(floor(vUv.y * 70.0), floor(t * 15.0))));
      col = mix(col, vec3(dot(col, vec3(0.299, 0.587, 0.114))), pe * 0.45);
      col = mix(col, vec3(g * 0.9), dansBande * 0.35 * step(0.55, h2(vec2(ligne, floor(t * 20.0)))));
      // vignettage
      vec2 d = vUv - 0.5; col *= 1.0 - dot(d, d) * 0.9;
      vec3 src = texture2D(tDiffuse, vUv).rgb;
      gl_FragColor = vec4(mix(src, clamp(col, 0.0, 1.0), uForce), 1.0);
    }`
};
