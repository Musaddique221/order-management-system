import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import http from "http"
import {Server} from "socket.io"

// 
import orderRoutes from "./routes/orderRoutes.js";
import archiveRoutes from "./routes/archiveRoutes.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";


dotenv.config();


connectDB();

const app = express();

// app.use(cors());
app.use(cors({
  origin: ["http://localhost:3000", "https://order-management-system-henna-three.vercel.app"],
}));    
app.use(express.json());  

app.get("/", (req, res) => {
  res.send("API is running...");
});
app.use("/orders", orderRoutes);
app.use("/", archiveRoutes)
app.use("/analytics", analyticsRoutes);




app.use(errorHandler);
// socket setup
const server = http.createServer(app)
const io = new Server(server,{
  cors:{
       origin: ["http://localhost:3000", "https://order-management-system-henna-three.vercel.app"],
    methods:["GET","POST","PATCH"]
  }
})

io.on("connection",(socket)=>{
  console.log("Client connected:", socket.id)

   socket.on("join_store", (storeId) => {
    socket.join(storeId);
    console.log(`Socket ${socket.id} joined store: ${storeId}`);
  });

  socket.on("disconnect",()=>{
    console.log("client disconnected",socket.id)
  })
})
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export { io };