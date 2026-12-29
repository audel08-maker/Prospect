#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
command -v node >/dev/null || { echo 'Install Node.js LTS first: https://nodejs.org/'; exit 1; }
command -v npm >/dev/null || { echo 'npm is required.'; exit 1; }
if [ -e Prospect ]; then echo 'A Prospect folder already exists. Move or rename it before running setup again.'; exit 1; fi
node build-web.mjs
npx --yes create-expo-app@latest Prospect --template blank
cp app-src/App.js app-src/web-content.js Prospect/
cp assets/prospect-icon.png Prospect/assets/prospect-icon.png
cd Prospect
node --input-type=commonjs - <<'JS'
const fs = require('node:fs');
const config = JSON.parse(fs.readFileSync('app.json','utf8'));
Object.assign(config.expo,{name:'Prospect',slug:'prospect',orientation:'portrait',userInterfaceStyle:'light',icon:'./assets/prospect-icon.png'});
config.expo.ios = {...config.expo.ios,supportsTablet:true};
config.expo.android = {...config.expo.android,adaptiveIcon:{...config.expo.android?.adaptiveIcon,foregroundImage:'./assets/prospect-icon.png',backgroundColor:'#112544'}};
fs.writeFileSync('app.json',JSON.stringify(config,null,2)+'\n');
JS
npx expo install react-native-webview @react-native-async-storage/async-storage expo-file-system expo-sharing react-native-safe-area-context
echo
echo 'Prospect is ready to launch. Run:'
echo '  cd Prospect'
echo '  npx expo start'
