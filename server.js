const express = require('express')
const cors = require('cors')

const app = express()

var corOptions = {
    origin: 'https://localhost:8081'
}

//middleware
app.use(cors(corOptions))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// ----------------------------------------------------
// BAGIAN INI YANG HILANG (Tambahkan kode di bawah ini)
// ----------------------------------------------------
const db = require('./models') // Mengambil index.js dari folder models

// Gunakan force: true SEKALI SAJA jika mau menghapus tabel lama & buat baru (biar kolom 'published' muncul)
// Setelah tabel muncul, ubah lagi jadi force: false
db.sequelize.sync({ force: false }).then(() => {
    console.log("Database & Tables synced successfully!");
}).catch((err) => {
    console.error("Failed to sync database: " + err.message);
});
// ----------------------------------------------------

//routers
const router = require('./routes/productRouter.js')
app.use('/api/products', router)

//testing api
app.get('/', (req, res) => {
    res.json({ message: 'hello from api' })
})

//port
const PORT = process.env.PORT || 8080

//server
app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`)
})