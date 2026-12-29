import express from "express";
import { loggerIp } from './middleware/logger-ip.mjs';
export function createApp(){
const app = express();
app.disable('x-powered-by');
app.use(loggerIp);
const port = 3000;

app.get("/", (req, res) => {
  res.send("SiTúVas funcionando");
});

app.listen(port, () => {          
    console.log(`Servidor escuchando en http://localhost:${port}`);
});
app.use(loggerIp);
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("SiTúVas funciona");

});

app.post("/planes", (req, res) => {
  console.log(req.body);
  res.send("Recibido");
});
return app;
}