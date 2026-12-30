import http from 'http';
import fs from 'fs';
import { WebSocketServer } from 'ws';

const PORT = 3001;

// 1. HTTP server: serves the chat page and its client script
const server = http.createServer((req, res) => {
  let filePath = "./public/index.html";
  let contentType = "text/html";

  if (req.url === "/script.js") {
    filePath = "./public/script.js";
    contentType = "application/javascript";
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain" });
      return res.end("Server error");
    }

    res.writeHead(200, { "Content-Type": contentType });
    res.end(data);
  });
});

// 2. WebSocket server attached to the HTTP server
const wss = new WebSocketServer({ server });

// Send a message to every connected client
function broadcast(message) {
  const json = JSON.stringify(message);

  wss.clients.forEach((client) => {
    if (client.readyState === client.OPEN) {
      client.send(json);
    }
  });
}

// 3. New connection
wss.on("connection", (socket, req) => {
  // 4. Get the username and announce the join
  const username = new URL(req.url, "http://localhost").searchParams.get(
    "username",
  );

  broadcast({ type: "system", text: `${username} joined` });

  // 5. Chat messages
  socket.on("message", (data) => {
    try {
      const { username, text } = JSON.parse(data.toString());
      broadcast({ type: "chat", username, text });
    } catch (error) {
      console.error("Invalid message:", error.message);
    }
  });

  // 6. Disconnection
  socket.on("close", () => {
    broadcast({ type: "system", text: `${username} left` });
  });
});

// 7. Start the server
server.listen(PORT, () => {
  console.log(`Chat server running at http://localhost:${PORT}`);
});