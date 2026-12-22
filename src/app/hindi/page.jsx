import React from "react";
import Link from "next/link";

export default function HindiInfoPage() {
  const cards = [
    {
      title: "120 घंटे के ट्रेनिंग प्रोग्राम",
      desc: "हर प्रोग्राम में पहले ट्रेनिंग होती है और फिर एक इंटर्नशिप प्रोजेक्ट। ये प्रोग्राम NEP-2020 के CBCS / CCFUP नियमों के हिसाब से बनाए गए हैं।",
    },
    {
      title: "ऑनलाइन लाइव क्लास",
      desc: "Google Meet पर लाइव क्लास होती हैं। क्लास की रिकॉर्डिंग, नोट्स और असाइनमेंट आपके स्टूडेंट डैशबोर्ड में मिलते हैं।",
    },
    {
      title: "हर स्ट्रीम के लिए",
      desc: "B.Tech और डिप्लोमा के साथ-साथ BA, BSc, BCom, एजुकेशन और लॉ के छात्रों के लिए भी अलग प्रोग्राम हैं।",
    },
    {
      title: "मेंटर का साथ",
      desc: "अपने विषय के मेंटर के साथ WhatsApp ग्रुप में सवाल पूछ सकते हैं, और लाइव सवाल-जवाब सेशन भी होते हैं।",
    },
  ];

  return (
    <main className="bg-bg-main min-h-screen py-14 sm:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[60px]">
        <p className="flex items-center gap-3 text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-brand-ink mb-4">
          <span className="h-px w-8 bg-brand-ink/60" aria-hidden="true" />
          हिंदी में जानकारी
        </p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-text-main">
          KpInterns की पूरी जानकारी,{" "}
          <span className="kp-mark">आसान हिंदी में</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base sm:text-lg text-text-muted leading-relaxed">
          ग्रेजुएशन और डिप्लोमा छात्रों के लिए: KpInterns क्या है, रजिस्ट्रेशन
          कैसे करें, फ़ीस कितनी है, आपको कौन-से दस्तावेज़ मिलते हैं और क्रेडिट
          कैसे जुड़ते हैं।
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/register-process"
            className="rounded-xl bg-brand-primary px-6 py-3.5 text-sm font-bold text-white hover:bg-brand-primary/90 transition"
          >
            रजिस्ट्रेशन शुरू करें
          </Link>
          <Link
            href="/internship"
            className="rounded-xl border border-border-main bg-bg-card px-6 py-3.5 text-sm font-bold text-text-main hover:border-brand-primary/50 transition"
          >
            ट्रेनिंग प्रोग्राम देखें
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((c) => (
            <div
              key={c.title}
              className="rounded-2xl border border-border-main bg-bg-card p-6 sm:p-8"
            >
              <h2 className="text-xl font-extrabold text-text-main">
                {c.title}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-text-muted leading-relaxed">
                {c.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
