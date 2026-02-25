//backend
const express = require('express');
const cors = require('cors');
const app = express();

//middlewares
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

//ruta de prueba
app.get('/hello', (req, res) => {
  res.send('Hello World');
});

//endpoint para recibir pacientes
app.post('/api/register-patient', (req, res) => {
  const patientData = req.body;
  console.log("New Patient Received:", patientData);
  res.status(200).send({ message: "Registration successful!" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});


