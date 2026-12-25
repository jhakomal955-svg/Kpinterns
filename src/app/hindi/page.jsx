import React from "react";
import Link from "next/link";

export default function HindiInfoPage() {
  const cards = [
    {
      title: "120 घंटे का प्रशिक्षण और इंटर्नशिप",
      desc: "प्रत्येक कार्यक्रम में व्यावहारिक प्रशिक्षण के साथ एक वास्तविक प्रोजेक्ट शामिल है। इन्हें NEP-2020 के CBCS और CCFUP दिशानिर्देशों के अनुरूप तैयार किया गया है।",
    },
    {
      title: "इंटरैक्टिव लाइव सत्र",
      desc: "Google Meet के माध्यम से नियमित लाइव कक्षाएं आयोजित की जाती हैं। सभी रिकॉर्डिंग, अध्ययन सामग्री और असाइनमेंट आपके डैशबोर्ड पर उपलब्ध रहते हैं।",
    },
    {
      title: "सभी शैक्षणिक संकायों के लिए",
      desc: "इंजीनियरिंग और पॉलिटेक्निक (B.Tech / डिप्लोमा) के अलावा BA, BSc, BCom, शिक्षा तथा विधि (Law) के विद्यार्थियों के लिए भी विशेष ट्रैक मौजूद हैं।",
    },
    {
      title: "मेंटर सहायता और शंका समाधान",
      desc: "विषय विशेषज्ञों के साथ समर्पित WhatsApp समूहों में अपनी शंकाएं पूछें और लाइव डाउट-क्लियरिंग सत्रों का लाभ उठाएं।",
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
          KpInterns से जुड़ी सभी बातें,{" "}
          <span className="kp-mark">सरल हिंदी में</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base sm:text-lg text-text-muted leading-relaxed">
          डिग्री और डिप्लोमा विद्यार्थियों के लिए संपूर्ण मार्गदर्शिका: आवेदन की
          प्रक्रिया, शुल्क विवरण, मिलने वाले प्रमाणपत्र और आपके कॉलेज क्रेडिट
          कैसे मान्य होते हैं—सब कुछ एक जगह।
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
