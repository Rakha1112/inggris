import express from 'express';

const siswaRoutes = express.Router();

siswaRoutes.get('/', (req, res) => {
  res.send('Data Siswa');
});

siswaRoutes.get("/:id", (req, res) => {
  res.send("Data Siswa ke " + req.params.id);
});


export default siswaRoutes;