// Plugin de Expo: firma el APK de release con la llave propia y sube el número de versión.
//
// Lee estas variables de entorno (las pone el flujo de GitHub Actions):
//   VERSION_CODE        número entero que sube en cada compilación (ej. el número de ejecución)
//   KEYSTORE_PATH       ruta del archivo .jks
//   KEYSTORE_PASSWORD   contraseña del archivo
//   KEY_ALIAS           alias de la llave
//   KEY_PASSWORD        contraseña de la llave
//
// Si no están las variables de la llave, se deja la firma por defecto (solo sirve para pruebas).
const { withAppBuildGradle } = require('expo/config-plugins');

module.exports = function firmaAndroid(config) {
  return withAppBuildGradle(config, (cfg) => {
    let g = cfg.modResults.contents;

    const versionCode = parseInt(process.env.VERSION_CODE || '', 10);
    if (Number.isInteger(versionCode) && versionCode > 0) {
      g = g.replace(/versionCode\s+\d+/, `versionCode ${versionCode}`);
    }

    const { KEYSTORE_PATH, KEYSTORE_PASSWORD, KEY_ALIAS, KEY_PASSWORD } = process.env;
    if (KEYSTORE_PATH && KEYSTORE_PASSWORD && KEY_ALIAS && KEY_PASSWORD && !g.includes('signingConfigs.release')) {
      // Comillas simples de Groovy: no interpretan $ ni otros caracteres especiales.
      const q = (v) => `'${String(v).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
      const bloque = `        release {
            storeFile file(${q(KEYSTORE_PATH)})
            storePassword ${q(KEYSTORE_PASSWORD)}
            keyAlias ${q(KEY_ALIAS)}
            keyPassword ${q(KEY_PASSWORD)}
        }
`;
      // 1) agrega la configuración "release" dentro de signingConfigs (con función, para que "$" no se interprete)
      g = g.replace(/(signingConfigs\s*\{\n\s*debug\s*\{[\s\S]*?\n\s*\}\n)/, (m) => m + bloque);
      // 2) usa esa llave solo en el build de release (dentro de buildTypes)
      const i = g.indexOf('buildTypes {');
      const cabeza = g.slice(0, i);
      const cola = g.slice(i).replace(/release\s*\{[\s\S]*?signingConfig signingConfigs\.debug/, (m) =>
        m.replace('signingConfigs.debug', 'signingConfigs.release'),
      );
      g = cabeza + cola;
    }

    cfg.modResults.contents = g;
    return cfg;
  });
};
