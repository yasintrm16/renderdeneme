import express from "express";
import noteRoutes from "./src/routes/notesRoutes.js";
import { connectDB } from "./src/config/db.js";
import dotenv from "dotenv";
import cors from "cors";
import rateLimiter from "./src/middleware/rateLimiter.js";
// ÖNERİ: Hata yönetimi middleware'larını import edin (dosya yolunuzu kontrol edin)
import { errorHandler, notFound } from "./src/middleware/errorMiddleware.js";

dotenv.config();
connectDB();

const app = express();

// --- Güvenlik Önerisi: Production için CORS yapılandırması ---
// Geliştirme ortamında `app.use(cors())` yeterlidir.
// Ancak canlıya geçtiğinizde sadece kendi frontend adresinizden gelen isteklere izin vermelisiniz.
const corsOptions = {
  origin: process.env.NODE_ENV === 'production' 
            ? 'https://sizin-frontend-adresiniz.com' // Örn: Vercel, Netlify adresiniz
            : '*', // Geliştirme ortamında tüm isteklere izin ver
  optionsSuccessStatus: 200 
};
app.use(cors(corsOptions));
// -----------------------------------------------------------

// Önce genel middleware'lar
app.use(rateLimiter); // Hız limitini uygula
app.use(express.json()); // Gelen istekleri JSON olarak parse et

// Sağlık kontrolü rotası (Health Check)
app.get("/", (req, res) => {
    // DÜZELTME: Sondaki 'a' harfi kaldırıldı.
    res.send("API is running....");
});

// Ana API rotalarınız
app.use("/api/notes", noteRoutes);
// Diğer rotalarınız varsa buraya ekleyebilirsiniz: app.use("/api/ogrenciler", ogrencilerRoutes);


// ÖNERİ: Hata yönetimi middleware'ları en sonda olmalı
app.use(notFound);       // Var olmayan rotalar için 404 hatası
app.use(errorHandler);   // Diğer tüm hataları yakalamak için

const PORT = process.env.PORT || 5001;

app.listen(
    PORT,
    console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`)
);