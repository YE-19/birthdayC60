// ============================================================
// 🎁 GIFT DATA — EDIT HERE to add or change customer content
// ============================================================
// Each key is the URL slug: /gift/aya → id = "aya"
// ============================================================

export interface GiftData {
  name: string;           // Shown in the intro "Make a wish, [name]!"
  senderName?: string;    // Signature at the bottom of the letter (e.g., "Aya ✨")
  envelopeImage: string;  // Path inside /public — the envelope image
  birthdayImage: string;  // Path inside /public — the main birthday card image
  message: string;        // The birthday message (supports \n for line breaks)
  musicUrl?: string;      // Optional: URL to a background music mp3
  accentColor?: string;   // Optional: custom accent color (default: #38bdf8)
}

// ============================================================
// CUSTOMER DATA
// ============================================================
const giftData: Record<string, GiftData> = {

  // ----------------------------------------------------------
  // CUSTOMER: Aya
  // Link: yourdomain.com/gift/aya
  // ----------------------------------------------------------
  aya: {
    name: "noury",                                     // اسم مستلم الهدية
    senderName: "your love",                                   // التوقيع في آخر الرسالة (اختياري)
    envelopeImage: "/images/envelope-aya.png",           // صورة الظرف
    birthdayImage: "/images/birthday-aya.png",           // صورة الهدية النهائية
    accentColor: "#38bdf8",                              // اللون الأزرق الفاتح المتوافق مع التصميم الجديد
    musicUrl: "",                                        // رابط الموسيقى هنا
    message: `كل سنه وانتي طيبه يا اجمل حاجه حصلت لي في حياتي ربنا يديمك ف حياتي ويخليكي ليا ويحققلك كل اللي بتتمنيه ونفضل مع بعض دايما يا احن قلب في الدنيا كل سنه وضحكتك منوره حياتي وعايز اقولك ان وجودك في حياتي بيفرق معايا اوي انتي اكتر حد بيرتاح قلبي معاه وجودك بيخلي اي حاجه صعبه تعدي ربنا يخليكي ليا ويخلي ضحتك الحلوه منوره حياتي علطول 
Happy birthday ya noury❤️❤️❤️❤️❤️`,
  },

};

export default giftData;