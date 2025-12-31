import React, { useState } from "react";
import { motion } from "framer-motion";
import Confetti from "react-confetti";

export default function BirthdayPage() {
  const [showSurprise, setShowSurprise] = useState(false);

  // Romantic photos (replace later)
  const photos = [
    "https://media.tenor.com/UNsGrDTTDoMAAAAM/couple-love.gif",
    "https://media.tenor.com/8huH5TpsuH4AAAAM/couple-hug.gif",
    "https://media.tenor.com/ZyscVra3JgEAAAAM/love-couple.gif",
  ];

  // Floating hearts (random positions)
  const floatingHearts = Array.from({ length: 10 });

  const containerStyle = {
    width: "100%",
    minHeight: "100vh",
    background: "linear-gradient(to bottom, #ffd6e7, #ffeef5)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "20px",
    textAlign: "center",
    overflowX: "hidden",
    position: "relative",
  };

  const cardStyle = {
    width: "100%",
    maxWidth: "380px",
    background: "rgba(255,255,255,0.9)",
    borderRadius: "24px",
    padding: "22px",
    boxShadow: "0 4px 14px rgba(255, 100, 150, 0.35)",
    marginTop: "20px",
    backdropFilter: "blur(6px)",
  };

  const buttonStyle = {
    padding: "12px 22px",
    background: "#e11d48",
    color: "white",
    borderRadius: "18px",
    fontSize: "18px",
    fontWeight: "600",
    border: "none",
    boxShadow: "0 4px 14px rgba(225,29,72,0.4)",
  };

  const photoBox = {
    width: "100%",
    maxWidth: "300px",
    borderRadius: "18px",
    overflow: "hidden",
    border: "4px solid #e11d48",
    marginBottom: "20px",
    boxShadow: "0 4px 14px rgba(225,29,72,0.45)",
  };

  return (
    <div style={containerStyle}>
      <Confetti recycle={false} numberOfPieces={180} />

      {/* Floating romantic hearts */}
      {floatingHearts.map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: "absolute",
            bottom: -20,
            left: `${Math.random() * 90}%`,
            fontSize: Math.random() * 20 + 20,
            color: "#ff4d6d",
            opacity: 0.7,
          }}
          animate={{
            y: [-20, -600],
            opacity: [0.8, 0],
          }}
          transition={{
            duration: Math.random() * 4 + 4,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
        >
          💗
        </motion.div>
      ))}

      {/* Hero Title */}
      <motion.h1
        initial={{ opacity: 0, scale: 0.4 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        style={{
          fontSize: "34px",
          fontWeight: "900",
          color: "#be123c",
          marginTop: "40px",
          textShadow: "0 3px 10px rgba(190,18,60,0.25)",
        }}
      >
        💖 Happy Birthday My Love 💖
      </motion.h1>

      {!showSurprise && (
        <>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            style={{
              fontSize: "18px",
              color: "#7f1d1d",
              marginTop: "14px",
              maxWidth: "320px",
              lineHeight: "28px",
              fontWeight: "500",
            }}
          >
            You fill my world with joy, warmth, and endless love.  
            Today is all about YOU, my precious girl. 💗
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            style={{ marginTop: "28px" }}
          >
            <button style={buttonStyle} onClick={() => setShowSurprise(true)}>
              💝 Open Your Special Surprise
            </button>
          </motion.div>
        </>
      )}

      {/* Surprise Section */}
      {showSurprise && (
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75 }}
          style={cardStyle}
        >
          <h2
            style={{
              fontSize: "26px",
              fontWeight: "700",
              color: "#e11d48",
              marginBottom: "12px",
            }}
          >
            💞 For My Beautiful Girl 💞
          </h2>

          <p
            style={{
              lineHeight: "26px",
              fontSize: "16px",
              marginBottom: "18px",
              color: "#7f1d1d",
              fontWeight: "500",
            }}
          >
            Every moment with you is a memory I hold close.  
            Here are some little pieces of love… just for you. 💘
          </p>

          {/* Photos */}
          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {photos.map((src, i) => (
              <motion.div
                key={i}
                style={photoBox}
                initial={{ opacity: 0, y: 60, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.7, delay: i * 0.25 }}
                whileHover={{
                  scale: 1.06,
                  borderColor: "#be123c",
                  boxShadow: "0 0 20px rgba(225,29,72,0.7)",
                }}
              >
                <img src={src} alt="love" style={{ width: "100%" }} />
              </motion.div>
            ))}
          </div>

          <button
            onClick={() => setShowSurprise(false)}
            style={{
              ...buttonStyle,
              background: "#fb7185",
              marginTop: "10px",
            }}
          >
            🔙 Back
          </button>
        </motion.div>
      )}
    </div>
  );
}
