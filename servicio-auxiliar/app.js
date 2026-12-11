const express = require("express");
const app = express();

const PORT = process.env.PORT || 3001;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ servicio: "auxiliar", estado: "ok" });
});

const TARIFAS_POR_DIA = {
  GENERAL: 0.50,
  INFANTIL: 0.25,
  REFERENCIA: 1.00
};

app.get("/api/multas/calcular", (req, res) => {
  const seccion = req.query.seccion || "";
  const diasAtraso = Number(req.query.diasAtraso);

  if (!Number.isInteger(diasAtraso) || diasAtraso < 0) {
    return res.status(400).json({ message: "diasAtraso es requerido y debe ser un entero mayor o igual a cero" });
  }
  if (!TARIFAS_POR_DIA[seccion]) {
    return res.status(400).json({ message: "seccion debe ser GENERAL, INFANTIL o REFERENCIA" });
  }

  const multaPorDia = TARIFAS_POR_DIA[seccion];
  const multaTotal = Math.round(diasAtraso * multaPorDia * 100) / 100;

  res.json({
    seccion: seccion,
    diasAtraso: diasAtraso,
    multaPorDia: multaPorDia,
    multaTotal: multaTotal
  });
});

app.listen(PORT, () => {
  console.log("Servicio auxiliar corriendo en el puerto " + PORT);
});
