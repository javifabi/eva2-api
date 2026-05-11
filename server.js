const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const canchasRoutes = require("./routes/canchasRoutes");
const menuRoutes = require("./routes/menuRoutes");

app.use("/canchas_deportivas", canchasRoutes);
app.use("/menu_restaurante", menuRoutes);

app.get("/", (req, res) => {
    res.json({ mensaje: "API EVA2 funcionando" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Servidor corriendo en puerto " + PORT);
});