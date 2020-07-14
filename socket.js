import io from 'socket.io-client';

import config, { backend } from './config/config';

const auth = Buffer.from(`${backend.clientId}:${backend.clientSecret}`).toString('base64');

export const socket = io(config.loginServer.url, { query: { authorization: `Client ${auth}` }, transports: ['websocket'] });

console.log(socket.connected); // false

socket.on('connect', () => {
  console.log(socket.connected); // true
});

socket.on('disconnect', () => {
  console.log(socket.connected); // false
});
