import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Translator() {
  useEffect(() => {
    // Load fonts
    const fonts = [
      {
        id: "alice-font",
        href: "https://fonts.googleapis.com/css2?family=Alice&display=swap",
      },
      {
        id: "ams-font",
        href: "https://fonts.googleapis.com/css2?family=Amsterdam+One&display=swap",
      },
      {
        id: "pacifico-font",
        href: "https://fonts.googleapis.com/css2?family=Pacifico&display=swap",
      },
    ];
    fonts.forEach(({ id, href }) => {
      if (!document.getElementById(id)) {
        const link = document.createElement("link");
        link.id = id;
        link.rel = "stylesheet";
        link.href = href;
        document.head.appendChild(link);
      }
    });
  }, []);

  const [text, setText] = useState("");
  const [translated, setTranslated] = useState("");
  const [language, setLanguage] = useState("ta");
  const [loading, setLoading] = useState(false);
  const [showThanks, setShowThanks] = useState(false);

  const translateText = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setTranslated("");
    setShowThanks(false);
    try {
      const res = await fetch("https://text-translator2.p.rapidapi.com/translate", {
        method: "POST",
        headers: {
          "content-type": "application/x-www-form-urlencoded",
          "X-RapidAPI-Key": import.meta.env.VITE_RAPIDAPI_KEY,
          "X-RapidAPI-Host": import.meta.env.VITE_RAPIDAPI_HOST,
        },
        body: new URLSearchParams({
          source_language: "en",
          target_language: language,
          text,
        }),
      });
      const data = await res.json();
      const result =
        data?.data?.translatedText ??
        data?.data?.translated_text ??
        data?.translatedText ??
        "";

      setTranslated(result);

      setTimeout(() => {
        setShowThanks(true);
      }, 2000);
    } catch (err) {
      console.error(err);
      setTranslated("❌ Translation failed. Check your API key.");
      setTimeout(() => {
        setShowThanks(true);
      }, 2000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        .alice-font { font-family: 'Alice', serif; }
        .ams-font { font-family: 'Amsterdam One', cursive; }
        .pacifico-font { font-family: 'Pacifico', cursive; }

        .center-screen {
          position: fixed;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #1e3a8a, #00008b, #4b0082);
          box-shadow: inset 0 0 120px rgba(0,0,0,0.9);
          overflow: hidden;
        }

        .mobile-screen-wrapper {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          display: flex;
          align-items: center;
          justify-content: center;
          width: auto;
          height: auto;
        }

        .mobile-screen {
          width: 420px;
          height: 820px;
          background: #111;
          border-radius: 40px;
          box-shadow: 0 0 40px rgba(0,0,0,0.4);
          padding: 16px;
          display: flex;
          flex-direction: column;
          border: 20px solid #222; /* ✅ border size doubled */
          position: relative;
          overflow: hidden;
          z-index: 2;
        }

        .mobile-screen::before {
          content: "";
          position: absolute;
          top: 8px;
          left: 50%;
          transform: translateX(-50%);
          width: 160px;
          height: 28px;
          background: #000;
          border-radius: 14px;
          z-index: 10;
        }

        /* Rainbow background + Grey bright glow */
        .main-card {
          flex: 1;
          overflow-y: auto;
          border-radius: 28px;
          padding: 28px;
          background: linear-gradient(
            135deg,
            red,
            orange,
            yellow,
            green,
            cyan,
            blue,
            violet
          );
          border: 5px solid transparent;
          box-shadow:
            0 0 25px rgba(200,200,200,0.8),
            0 0 50px rgba(180,180,180,0.9),
            0 0 80px rgba(220,220,220,1);
          transition: all 0.4s ease;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .logo-glow {
          animation: logoGlow 3s ease-in-out infinite;
        }
        @keyframes logoGlow {
          0% { filter: drop-shadow(0 0 12px #1e3a8a) drop-shadow(0 0 18px #9333ea); }
          50% { filter: drop-shadow(0 0 25px #2563eb) drop-shadow(0 0 30px #a855f7); }
          100% { filter: drop-shadow(0 0 12px #1e3a8a) drop-shadow(0 0 18px #9333ea); }
        }

        .top-marquee {
          font-family: 'Alice', serif;
          font-size: 35px;
          color: #000; /* ✅ changed to dark black */
          white-space: nowrap;
          overflow: hidden;
          width: 100%;
          box-sizing: border-box;
          border-bottom: 2px solid rgba(255,255,255,0.3);
          padding-bottom: 8px;
        }
        .top-marquee span {
          display: inline-block;
          padding-left: 100%;
          animation: marquee 10s linear infinite;
        }
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-100%); }
        }

        .translator-textarea:focus {
          box-shadow: 0 0 18px rgba(236,72,153,0.95), 0 0 30px rgba(219,39,119,0.5);
          outline: none;
          transform: translateY(-2px);
        }

        .golden-glow {
          font-family: 'Amsterdam One', cursive;
          font-size: 32px;
          text-align: center;
          color: white;
          text-shadow:
            0 0 8px #FFD700,
            0 0 16px #FFD700,
            0 0 32px #FFD700;
        }

        .firecracker-text {
          font-family: 'Pacifico', cursive;
          font-size: 24px;
          color: #fff;
          text-align: center;
          margin-top: 16px;
          text-shadow: 0 0 10px #ff4, 0 0 20px #f80, 0 0 30px #f00;
          animation: boom 1.2s ease-out forwards;
        }
        @keyframes boom {
          0% { transform: scale(0.2); opacity: 0; text-shadow: none; }
          40% { transform: scale(1.4); opacity: 1; text-shadow: 0 0 25px #ff0, 0 0 45px #f80, 0 0 65px #f00; }
          70% { transform: scale(0.9); }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>

      <div className="center-screen alice-font">
        {/* Floating icons */}
        <motion.div
          className="absolute opacity-15"
          style={{ top: "2%", left: "3%", fontSize: "300px" }}
          animate={{ y: [0, -1000, 50, -500, 0], x: [0, 750, -50, 400, 0], rotate: [0, 360, -180, 180, 0] }}
          transition={{ repeat: Infinity, duration: 40 }}
        >🌐</motion.div>

        <motion.div
          className="absolute opacity-15"
          style={{ bottom: "5%", right: "5%", fontSize: "250px" }}
          animate={{ y: [0, 1000, -50, 500, 0], x: [0, -750, 100, -400, 0], rotate: [0, -360, 180, -180, 0] }}
          transition={{ repeat: Infinity, duration: 38 }}
        >📖</motion.div>

        <motion.div
          className="absolute opacity-15"
          style={{ top: "10%", right: "15%", fontSize: "250px" }}
          animate={{ y: [0, -875, 50, -375, 0], x: [0, 625, -80, 300, 0], rotate: [0, 360, -90, 90, 0] }}
          transition={{ repeat: Infinity, duration: 42 }}
        >🔤</motion.div>

        <motion.div
          className="absolute opacity-15"
          style={{ bottom: "20%", left: "20%", fontSize: "300px" }}
          animate={{ y: [0, 750, -50, 300, 0], x: [0, -500, 50, -250, 0], rotate: [0, 360, -180, 180, 0] }}
          transition={{ repeat: Infinity, duration: 36 }}
        >✍️</motion.div>

        <motion.div
          className="absolute opacity-10"
          style={{ top: "25%", left: "5%", fontSize: "300px" }}
          animate={{ y: [0, -1000, 80, -500, 0], x: [0, 750, -100, 400, 0], rotate: [0, -360, 180, -180, 0] }}
          transition={{ repeat: Infinity, duration: 44 }}
        >🌍</motion.div>

        <motion.div
          className="absolute opacity-10"
          style={{ bottom: "30%", right: "3%", fontSize: "250px" }}
          animate={{ y: [0, 1000, -80, 500, 0], x: [0, -750, 100, -400, 0], rotate: [0, 360, -180, 180, 0] }}
          transition={{ repeat: Infinity, duration: 46 }}
        >💬</motion.div>

        {/* Centered Mobile Mockup */}
        <div className="mobile-screen-wrapper">
          <motion.div
            className="mobile-screen"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="main-card">
              <div className="top-marquee">
                <span>✨🎉 Translator App 🎉✨</span>
              </div>

              <div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 20,
                    marginBottom: 28,
                  }}
                >
                  <motion.img
                    src="https://cdn-icons-png.flaticon.com/512/4712/4712027.png"
                    alt="Translator Logo"
                    className="logo-glow"
                    style={{ width: 180, height: 180, objectFit: "contain" }}
                  />
                  <h1
                    style={{
                      fontSize: 32,
                      margin: 0,
                      color: "#fff",
                      fontWeight: 700,
                    }}
                  >
                    Text Translator
                  </h1>
                </div>

                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Type your English text here..."
                  rows={4}
                  className="translator-textarea alice-font"
                  style={{
                    width: "100%",
                    padding: 18,
                    borderRadius: 18,
                    border: "2px solid #ec4899",
                    backgroundColor: "#fff0f6",
                    color: "#1e293b",
                    fontSize: 16,
                    marginBottom: 20,
                  }}
                />

                <div
                  style={{
                    display: "flex",
                    gap: 14,
                    justifyContent: "center",
                    flexWrap: "wrap",
                    marginBottom: 20,
                  }}
                >
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    style={{
                      padding: "12px 16px",
                      borderRadius: 14,
                      border: "2px solid #9333ea",
                      fontSize: 16,
                      fontFamily: "'Alice', serif",
                    }}
                  >
                    <option value="ta">Tamil</option>
                    <option value="hi">Hindi</option>
                    <option value="te">Telugu</option>
                    <option value="ml">Malayalam</option>
                  </select>

                  <motion.button
                    onClick={translateText}
                    disabled={loading}
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.96 }}
                    style={{
                      padding: "12px 22px",
                      borderRadius: 16,
                      fontSize: 16,
                      fontWeight: 700,
                      color: "#fff",
                      background: "linear-gradient(90deg,#9333ea,#6366f1)",
                      border: "none",
                      cursor: "pointer",
                      fontFamily: "'Alice', serif",
                    }}
                  >
                    {loading ? "Translating..." : "Translate"}
                  </motion.button>
                </div>

                {translated && (
                  <motion.div
                    className="golden-glow"
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    style={{
                      marginTop: 20,
                      padding: 18,
                      borderRadius: 14,
                      background: "rgba(255,255,255,0.05)",
                    }}
                  >
                    ❤️ {translated}
                  </motion.div>
                )}
              </div>

              {showThanks && (
                <motion.div
                  key="thanks"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="firecracker-text"
                >
                  🎉 Thank you, have a nice day! ✨

                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}
