import express from "express";
import { WebSocketServer } from "ws";
import { SerialPort, ReadlineParser } from "serialport";

const app = express();
const port = 3000;

// 1. Mở Serial COMxx (kiểm tra trong Device Manager)
const serial = new SerialPort({
  path: "COM1",
  baudRate: 9600
});

const parser = serial.pipe(new ReadlineParser());

// 2. WebSocket server
const wss = new WebSocketServer({ port: 8080 });

wss.on("connection", (ws) => {
  console.log("Web client connected");
});

// 3. Khi Arduino gửi dữ liệu
parser.on("data", (line) => {
  console.log("Serial:", line);

  // Gửi cho tất cả client Web
  wss.clients.forEach((client) => {
    if (client.readyState === 1) {
      client.send(line);
    }
  });
});

// 4. Web server phục vụ trang web
app.use(express.static("public"));

app.listen(port, () => {
  console.log("Web server chạy tại http://localhost:3000");
});
