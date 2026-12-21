# Multi-Token Voice Stay

A lightweight Node.js application designed to keep multiple Discord accounts connected to voice channels 24/7. It uses environment variables for token security, supports auto-reconnect and custom presence, and includes a built-in Express keep-alive server.

## Features

- **Multi-Token Support:** Connect multiple accounts simultaneously from a single configuration file.
- **Secure Token Loading:** Uses `dotenv` to safely load tokens from a `.env` file.
- **Token Validation:** Automatically checks token length and filters out invalid or duplicate entries before connecting.
- **Custom Voice & Presence Settings:** Configure `selfMute`, `selfDeaf`, `presence.status`, and `autoReconnect` per account.
- **Keep-Alive Server:** Runs an Express HTTP server on port `3000` with a periodic `HEAD` self-ping every 15 seconds.
- **Crash Protection:** Includes global handlers for `uncaughtException` and `unhandledRejection`.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended for built-in `fetch` support)
- ES Modules enabled (`"type": "module"` in `package.json`)

## Installation

1. Clone the repository:
   ```bash
   git clone [https://github.com/joox10/multi-token-voice-stay.git](https://github.com/joox10/multi-token-voice-stay.git)
   cd multi-token-voice-stay
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Configuration

### 1. Environment Variables (`.env`)
Create a `.env` file in the root directory and add your tokens:

```env
TOKEN1=YOUR_DISCORD_TOKEN_HERE
# TOKEN2=ANOTHER_DISCORD_TOKEN_HERE
```

> **Security Note:** Never commit or share your `.env` file. Add `.env` to your `.gitignore`.

### 2. Accounts Configuration (`tokens.js`)
Edit `tokens.js` with your target server ID, voice channel ID, and account options:

```javascript
import 'dotenv/config';

export default [
    {
        channelId: "YOUR_VOICE_CHANNEL_ID",
        serverId: "YOUR_SERVER_ID",
        token: process.env.TOKEN1,
        selfDeaf: false,
        selfMute: true,
        autoReconnect: {
            enabled: true,
            delay: 5000,
            maxRetries: 5,
        },
        presence: {
            status: "idle",
        },
    },
];
```

### Configuration Options

| Option | Type | Description |
| :--- | :--- | :--- |
| `channelId` | `string` | The target Discord voice channel ID. |
| `serverId` | `string` | The target Discord server (guild) ID. |
| `token` | `string` | The account token loaded from `.env`. |
| `selfDeaf` | `boolean` | Whether the account joins deafened (`true` / `false`). |
| `selfMute` | `boolean` | Whether the account joins muted (`true` / `false`). |
| `autoReconnect.enabled` | `boolean` | Enables automatic reconnection on disconnect. |
| `autoReconnect.delay` | `number` | Delay between reconnect attempts in milliseconds (recommended: `5000`+). |
| `autoReconnect.maxRetries` | `number` | Maximum number of consecutive reconnect attempts. |
| `presence.status` | `string` | Account status (`online`, `idle`, `dnd`, `invisible`). |

## Usage

Start the application:
```bash
node index.js
```

Once running:
- The Express keep-alive server listens on port `3000`.
- Valid tokens initialize a `voiceClient` instance and connect to the specified voice channels.
- Console logs display login details, connection status, voice readiness, and self-ping results.

## Disclaimer

This project is intended for educational and personal testing purposes only. Using user tokens (self-bots) violates Discord's Terms of Service and may result in account limitations or suspension. Use at your own risk.

## License & Author

- **Author:** [joox.10](https://github.com/joox10)
- **Copyright © 2026 joox.10.** All rights reserved.
