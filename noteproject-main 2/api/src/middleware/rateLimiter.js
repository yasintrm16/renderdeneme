import ratelimit from "../config/upstash.js";

const rateLimiter = async (req, res, next) => {
  try {
    // GÜNCELLENDİ: Statik anahtar yerine istek yapan kullanıcının IP adresini kullan
    const identifier = req.ip; 
    const { success } = await ratelimit.limit(identifier);

    if (!success) {
      return res.status(429).json({
        message: "Çok fazla istek gönderdiniz, lütfen daha sonra tekrar deneyin.",
      });
    }
    next();
  } catch (error) {
    console.log("Rate limit error", error);
    // Hata olsa bile uygulamanın çökmesini engellemek için devam et
    next(); 
  }
};

export default rateLimiter;