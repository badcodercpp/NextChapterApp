const fs = require('fs');
const path = require('path');

const configPath = path.resolve(__dirname, '../app.version.json');

const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));

const iosConfig = `
MARKETING_VERSION = ${config.version}
CURRENT_PROJECT_VERSION = ${config.iosBuild}
`;

fs.writeFileSync(
  path.resolve(__dirname, '../ios/Version.xcconfig'),
  iosConfig.trim() + '\n',
);

console.log(`App version synced: ${config.version}`);
