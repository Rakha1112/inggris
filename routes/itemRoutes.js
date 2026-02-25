import express from "express";

const itemRoutes = express.Router();

itemRoutes.post("/", (req, res, next) => {
  try {
    if (!req.body || !req.body.nama) {
      return res.status(400).json({ message: "Nama barang wajib diisi" });
    }

    res.status(201).json({
      message: "Barang berhasil disimpan",
      data: req.body,
    });
  } catch (error) {
    next(error);
  }
});

export default itemRoutes;
