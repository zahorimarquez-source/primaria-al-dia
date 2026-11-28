// Plugin de Expo: reemplaza la pantalla de inicio (splash) por defecto de Expo
// por el perrito Chispa centrado sobre fondo turquesa.
const { withDangerousMod } = require('@expo/config-plugins');
const fs = require('fs');
const path = require('path');

const FONDO = '#35B6A7';
const DENSIDADES = ['mdpi', 'hdpi', 'xhdpi', 'xxhdpi', 'xxxhdpi'];

module.exports = function pantallaInicio(config) {
  return withDangerousMod(config, [
    'android',
    async (cfg) => {
      const res = path.join(cfg.modRequest.platformProjectRoot, 'app/src/main/res');
      for (const d of DENSIDADES) {
        const origen = path.join(cfg.modRequest.projectRoot, 'assets/splash', `splash-${d}.png`);
        const destino = path.join(res, `drawable-${d}`, 'splashscreen_logo.png');
        fs.mkdirSync(path.dirname(destino), { recursive: true });
        fs.copyFileSync(origen, destino);
      }
      const colores = path.join(res, 'values/colors.xml');
      let c = fs.readFileSync(colores, 'utf8');
      c = c.replace(/(<color name="splashscreen_background">)[^<]*(<\/color>)/, (_m, a, b) => `${a}${FONDO}${b}`);
      fs.writeFileSync(colores, c);

      // La imagen sola se estiraba por toda la pantalla; el drawable de capas la centra sobre el color de fondo.
      const estilos = path.join(res, 'values/styles.xml');
      let s = fs.readFileSync(estilos, 'utf8');
      s = s.replace('@drawable/splashscreen_logo', '@drawable/ic_launcher_background');
      fs.writeFileSync(estilos, s);
      return cfg;
    },
  ]);
};
