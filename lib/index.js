/**

* ╔══════════════════════════════════════╗
* ║          🐉 BAHIRAVA TECH 🐉         ║
* ║       WHATSAPP WEB LIBRARY            ║
* ║          BAILEYS BASED                ║
* ╚══════════════════════════════════════╝
* 
* Developer : BAHIRAVA TEAM
* Library   : DG_BAHIRAVA
* Platform  : WhatsApp Web
  */

import './Utils/long-safe.js';

import makeWASocket from './Socket/index.js';

import chalk from 'chalk';

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//          BAHIRAVA BRANDING
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

console.log(
chalk.hex('#00c2ff')("╔══════════════════════════════════════╗ ║                                      ║ ║       🐉  B A H I R A V A  🐉       ║ ║                                      ║ ║          WHATSAPP LIBRARY            ║ ║                                      ║ ╚══════════════════════════════════════╝")
);

console.log(
chalk.hex('#00c2ff')(
'🔥 @DG_BAHIRAVA — A Baileys-Based WhatsApp Web Library\n'
)
);

console.log(
chalk.gray('📢 Stay updated with the latest BAHIRAVA news:\n')
);

console.log(
chalk.cyan('🔗 https://t.me/DG_BAHIRAVA\n')
);

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//          BAHIRAVA EXPORTS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// WhatsApp Protocol
export * from '../WAProto/index.js';

// Utility Functions
export * from './Utils/index.js';

// Type Definitions
export * from './Types/index.js';

// Default Configurations
export * from './Defaults/index.js';

// WhatsApp Binary
export * from './WABinary/index.js';

// WhatsApp Messaging
export * from './WAM/index.js';

// WhatsApp USync
export * from './WAUSync/index.js';

// Session & Message Store
export * from './Store/index.js';

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//          SOCKET EXPORTS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export { makeWASocket };

export default makeWASocket;

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//       POWERED BY BAHIRAVA TECH
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
