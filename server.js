const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

// permite acessar index.html, js, geojson etc
app.use(express.static(__dirname));

app.get("/dados", (req, res) => {
  res.sendFile(__dirname + "/dados.geojson");
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});