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
            delay: 50,
            maxRetries: 5,
        },
        presence: {
            status: "idle",
        },
    },
];
