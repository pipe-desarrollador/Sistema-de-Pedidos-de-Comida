require('dotenv').config();

const http = require('http');
const { Server } = require('socket.io');
const createApp = require('./app');

const port = Number(process.env.PORT) || 3000;

const io = new Server({
  cors: { origin: '*' },
});

const app = createApp(io);
const server = http.createServer(app);

io.attach(server);

io.on('connection', (socket) => {
  socket.on('join:admin', () => {
    socket.join('admin');
  });

  socket.on('join:pedido', (pedidoId) => {
    const id = Number(pedidoId);
    if (Number.isInteger(id) && id >= 1) {
      socket.join(`pedido:${id}`);
    }
  });
});

server.listen(port, () => {
  console.log(`API escuchando en http://localhost:${port}`);
});
