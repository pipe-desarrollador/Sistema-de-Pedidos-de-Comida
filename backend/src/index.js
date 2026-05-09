require('dotenv').config();

const http = require('http');
const { Server } = require('socket.io');
const createApp = require('./app');
const { roomPedido } = require('./utils/socketEmit');

const port = Number(process.env.PORT) || 3000;
const host = process.env.HOST || '0.0.0.0';

const corsOrigin =
  process.env.CORS_ORIGIN && process.env.CORS_ORIGIN.trim() !== ''
    ? process.env.CORS_ORIGIN.split(',').map((s) => s.trim())
    : '*';

const io = new Server({
  cors: {
    origin: corsOrigin,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  },
});

const app = createApp(io);
const server = http.createServer(app);

io.attach(server);

io.on('connection', (socket) => {
  socket.on('join:admin', () => {
    socket.join('admin');
  });

  /** Une al cliente a la sala pedido_{id} (múltiples dispositivos). */
  socket.on('join_pedido', (pedidoIdRaw) => {
    const id = Number(pedidoIdRaw);
    if (Number.isInteger(id) && id >= 1) {
      socket.join(roomPedido(id));
    }
  });
});

server.listen(port, host, () => {
  console.log(`API y WebSockets: http://localhost:${port}`);
  console.log(`Red local: http://<IP-de-esta-PC>:${port} (HOST=${host})`);
});
