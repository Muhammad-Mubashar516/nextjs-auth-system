// server.js - Ye hamari Main Backend File hai
const { createServer } = require("http");
const { parse } = require("url");
const next = require("next");
const { Server } = require("socket.io");

const dev = process.env.NODE_ENV !== "production";
const app = next({ dev });
const handle = app.getRequestHandler();

// Next.js app ko prepare karo
app.prepare().then(() => {
  const server = createServer((req, res) => {
    const parsedUrl = parse(req.url, true);
    handle(req, res, parsedUrl);
  });

  // Socket.io ko Server k sath attach karo
  const io = new Server(server);

  io.on("connection", (socket) => {
    console.log("A user connected: " + socket.id);

    // Jab frontend se message aye
    socket.on("send-message", (data) => {
      // Us message ko sab users ko bhej do (Broadcast)
      io.emit("receive-message", data);
    });

    socket.on("disconnect", () => {
      console.log("User disconnected");
    });
  });

  // Server start karo port 3000 par
  server.listen(3000, (err) => {
    if (err) throw err;
    console.log("> Ready on http://localhost:3000");
  });
});