const WebSocket = require('ws');
const PORT = process.env.PORT || 10000;
const wss = new WebSocket.Server({ port: PORT });
const players = new Map();

wss.on('connection', (ws) => {
  ws.on('message', (data) => {
    try {
      const msg = JSON.parse(data);
      if (msg.type === 'move') {
        players.set(msg.id, msg);
        const broadcast = JSON.stringify({ type:'players', list: Array.from(players.values()) });
        wss.clients.forEach(c => { if(c.readyState===1 && c!==ws) c.send(broadcast); });
      }
      if (msg.type === 'leave') players.delete(msg.id);
    } catch(e){}
  });
});
console.log('✅ Server on port ' + PORT);
