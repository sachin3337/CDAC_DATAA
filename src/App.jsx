import React, { useState } from "react";
import { motion } from "framer-motion";
import Confetti from "react-confetti";
import img1 from './assets/img1.jpeg';
import img2 from './assets/img2.png';
import img3 from './assets/img3.png';


export default function BirthdayPage() {
  const [showSurprise, setShowSurprise] = useState(false);
  const photo = [img1, img2, img3];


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

      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        style={{
          fontSize: "30px",
          fontWeight: "300",
          color: "#4c0519", // Deep romantic wine
          marginTop: "50px",
          textAlign: "center",
          fontFamily: "'Georgia', serif",
          fontStyle: "italic",
          lineHeight: "1.4"
        }}
      >
        Celebrating the day
        <motion.span
          animate={{
            textShadow: [
              "0 0 8px rgba(254, 243, 199, 0.4)",
              "0 0 20px rgba(254, 243, 199, 0.8)",
              "0 0 8px rgba(254, 243, 199, 0.4)"
            ]
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          style={{
            fontSize: "42px",
            display: "block",
            fontWeight: "800",
            fontStyle: "normal",
            color: "#e569beff", // Soft moonlight cream
            margin: "10px 0"
          }}
        >
          🌙 My Love 🌏 ✨
        </motion.span>
        <span style={{
          fontSize: "18px",
          fontWeight: "600",
          letterSpacing: "3px",
          textTransform: "uppercase",
          color: "#be123c",
          fontStyle: "normal"
        }}>
          Happy Birthday
        </span>
      </motion.h1>

      {!showSurprise && (
        <>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            style={{
              marginTop: "25px",
              maxWidth: "380px",
              textAlign: "center",
              padding: "20px",
              background: "rgba(255, 255, 255, 0.2)", // Soft glass effect
              borderRadius: "30px",
              backdropFilter: "blur(5px)",
              border: "1px solid rgba(190, 18, 60, 0.1)"
            }}
          >
            <p
              style={{
                fontSize: "20px",
                color: "#4c0519",
                lineHeight: "34px",
                fontWeight: "500",
                fontFamily: "'Playfair Display', serif",
                fontStyle: "italic",
              }}
            >
              I’ve spent so many nights looking at the stars 🌙, but none of them
              shine as bright as the light you've brought into my life.✨ From the
              moment we met, my heart knew it had found its home in you. 🩷
            </p>

            <p
              style={{
                fontSize: "18px",
                color: "#a6115bff",
                marginTop: "20px",
                lineHeight: "30px",
                fontFamily: "'Georgia', serif",
              }}
            >
              I don’t just want to share my days with you; I want to share my
              entire life—every sunrise, every storm, and every dream. 💗⛈️
              You are my favorite person, my greatest adventure, and my forever.
            </p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2, duration: 1 }}
              style={{
                marginTop: "25px",
                padding: "15px",
                borderTop: "1.5px solid rgba(190, 18, 60, 0.2)"
              }}
            >
              <p style={{
                fontSize: "22px",
                color: "#e60dbaff",
                fontWeight: "800",
                letterSpacing: "1px",
                fontFamily: "'Playfair Display', serif"
              }}>
                So, with all that I am... <br />
                <span style={{ fontSize: "26px", display: "block", marginTop: "10px" }}>
                  Will you stay by my side, forever? 💍✨
                </span>
              </p>
            </motion.div>

            {/* Pulsing Ring/Heart Animation */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0]
              }}
              transition={{ repeat: Infinity, duration: 3 }}
              style={{ marginTop: "15px", fontSize: "30px" }}
            >
              💍
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            style={{ marginTop: "35px" }}
          >
            <motion.button
              onClick={() => setShowSurprise(true)}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 25px rgba(190, 18, 60, 0.6)",
                backgroundColor: "#be123c"
              }}
              whileTap={{ scale: 0.95 }}
              // The Pulsing Glow Animation
              animate={{
                boxShadow: [
                  "0 0 0px rgba(190, 18, 60, 0)",
                  "0 0 20px rgba(190, 18, 60, 0.4)",
                  "0 0 0px rgba(190, 18, 60, 0)"
                ]
              }}
              transition={{
                boxShadow: { repeat: Infinity, duration: 2 }
              }}
              style={{
                padding: "16px 32px",
                fontSize: "18px",
                fontWeight: "700",
                color: "#ffffff",
                background: "linear-gradient(45deg, #934781ff, #5f062eff)", // Romantic gradient
                border: "none",
                borderRadius: "50px", // Pill shape for a modern look
                cursor: "pointer",
                fontFamily: "'Georgia', serif",
                letterSpacing: "1px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                margin: "0 auto",
                transition: "background 0.3s ease"
              }}
            >
              <span>🎁 Unlock My Heart’s Message</span>
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                →
              </motion.span>
            </motion.button>

            <p style={{
              marginTop: "12px",
              fontSize: "12px",
              color: "#7f1d1d",
              fontStyle: "italic",
              opacity: 0.7
            }}>
              (A world made just for you is waiting inside...)
            </p>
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
              fontSize: "28px",
              fontWeight: "800",
              color: "#c041cfff", // Deep rose
              marginBottom: "16px",
              fontFamily: "'Playfair Display', serif", // Or a nice cursive/serif font
              letterSpacing: "-0.5px"
            }}
          >
            ✨ For My Favorite Person ✨
          </h2>

          <p
            style={{
              lineHeight: "28px",
              fontSize: "17px",
              color: "#060505ff", // Deep wine red
              fontWeight: "400",
              fontStyle: "italic",
              fontFamily: "'Georgia', serif", // Using a serif font for a "love letter" feel
            }}
          >
            "Every moment with you is a memory I hold close. You aren't just a part of my life;
            you are the light that makes even the shadows beautiful.
            Here are some little pieces of love… just for you."
          </p>

          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              padding: "20px 0"
            }}
          >
            {/* No more .map() - targeting index 1 directly */}
            {photo[1] && (
              <motion.div
                style={{
                  ...photoBox,
                  backgroundColor: "#000", // Dark base
                  borderRadius: "20px",
                  overflow: "hidden",
                  position: "relative",
                  border: "1.5px solid rgba(190, 18, 60, 0.3)", // Subtle love border
                }}
                initial={{ opacity: 0, y: 60, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8 }}
                whileHover={{
                  scale: 1.05,
                  borderColor: "#be123c", // Brighter red on hover
                  boxShadow: "0 0 25px rgba(225,29,72,0.5)",
                }}
              >
                <motion.img
                  src={photo[1]}
                  alt="love focus"
                  style={{
                    width: "100%",
                    display: "block",
                    borderRadius: "18px",
                  }}
                  // "Bark" Filter: Moody, dark, and aesthetic
                  animate={{
                    filter: "brightness(0.5) contrast(1.2) saturate(0.7)"
                  }}
                  // Slightly clearer on hover but NOT bright
                  whileHover={{
                    filter: "brightness(0.7) contrast(1.1) saturate(0.9)",
                    transition: { duration: 0.4 }
                  }}
                />

                {/* Vignette Overlay: Darkens the corners for a professional look */}
                <div style={{
                  position: "absolute",
                  top: 0, left: 0, right: 0, bottom: 0,
                  pointerEvents: "none",
                  boxShadow: "inset 0 0 60px rgba(0,0,0,0.8)",
                  borderRadius: "18px"
                }} />
              </motion.div>
            )}
            {/* ----------------------------------------------------------- */}
            <div style={{ marginTop: "60px", padding: "0 25px", textAlign: "center" }}>

              {/* --- Box 1: The Moonlight Script Style --- */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{
                  backgroundColor: "rgba(190, 18, 60, 0.05)",
                  boxShadow: "0 10px 30px rgba(190, 18, 60, 0.1)",
                  scale: 1.02
                }}
                transition={{ duration: 1 }}
                style={{
                  marginBottom: "80px",
                  padding: "30px 20px",
                  borderRadius: "20px",
                  cursor: "pointer",
                  border: "1px dashed rgba(190, 18, 60, 0.3)",
                  backgroundColor: "rgba(255, 255, 255, 0.1)"
                }}
              >
                <p style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "22px",
                  color: "#4c0519",
                  fontStyle: "italic",
                  lineHeight: "38px",
                }}>
                  🌙 Tumhe kitna chahte hain ye kehna nahi aata,<br />
                  Bas itna jaante hain ke tumhare bina rehna nahi aata.💘 ✨
                </p>
                <div style={{ fontSize: "24px", marginTop: "15px" }}>🌌</div>
              </motion.div>

              {/* --- Box 2: The Classic Romantic Style --- */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{
                  backgroundColor: "rgba(219, 52, 94, 0.05)",
                  boxShadow: "0 10px 30px rgba(190, 18, 60, 0.1)",
                  scale: 1.02
                }}
                transition={{ duration: 1, delay: 0.2 }}
                style={{
                  marginBottom: "80px",
                  padding: "30px 20px",
                  borderRadius: "20px",
                  cursor: "pointer",
                  border: "1px dashed rgba(190, 18, 60, 0.3)",
                  backgroundColor: "rgba(64, 226, 218, 0.1)"
                }}
              >
                <p style={{
                  fontFamily: "'Georgia', serif",
                  fontSize: "20px",
                  color: "#7f1d27ff",
                  fontWeight: "600",
                  lineHeight: "36px",
                }}>
                  Teri yaad bhi kisi karz ki tarah hai, 🍂<br />
                  Jitna chukate hain, utni hi badhti jati hai. 💞
                </p>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  style={{ fontSize: "22px", marginTop: "10px" }}
                >
                  (♡⁠‿⁠♡⁠) <br />⁠<br />⁠✿
                </motion.div>
              </motion.div>

              {/* --- Box 3: The Vintage Typewriter Style --- */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{
                  backgroundColor: "rgba(190, 18, 60, 0.08)",
                  boxShadow: "0 10px 30px rgba(190, 18, 60, 0.1)",
                  scale: 1.02
                }}
                transition={{ duration: 1, delay: 0.4 }}
                style={{
                  marginBottom: "80px",
                  padding: "30px 20px",
                  borderRadius: "20px",
                  cursor: "pointer",
                  border: "1px dashed rgba(190, 18, 60, 0.3)",
                  backgroundColor: "rgba(56, 219, 140, 0.1)"
                }}
              >
                <p style={{
                  fontFamily: "'Courier New', monospace",
                  fontSize: "19px",
                  color: "#4c0519",
                  fontWeight: "600",
                  lineHeight: "32px",
                }}>
                  Mere dil ki bas ek hi khwahish hai... 🔒<br />
                  Tum raho sath, jab tak tumhari woh condition na aye bich. 🌬️💝
                </p>
                <div style={{ fontSize: "24px", marginTop: "15px" }}>💌</div>
              </motion.div>

            </div>
            {/* --------------------------------------------------------------- */}


          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            style={{ marginTop: "50px", paddingBottom: "30px" }}
          >
            <motion.button
              onClick={() => setShowSurprise(false)}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 20px rgba(76, 5, 25, 0.2)",
              }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: "14px 28px",
                fontSize: "16px",
                fontWeight: "600",
                color: "#ffffff",
                // A deeper, more subtle gradient for the return journey
                background: "linear-gradient(45deg, #4c0519, #831843)",
                border: "none",
                borderRadius: "50px",
                cursor: "pointer",
                fontFamily: "'Georgia', serif",
                letterSpacing: "1px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                margin: "0 auto",
                boxShadow: "0 4px 15px rgba(0, 0, 0, 0.2)"
              }}
            >
              <motion.span
                animate={{ x: [0, -4, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                ←
              </motion.span>
              <span>Revisit the Beginning 🌙</span>
            </motion.button>

            <p style={{
              marginTop: "15px",
              fontSize: "11px",
              color: "#4c0519",
              textTransform: "uppercase",
              letterSpacing: "2px",
              opacity: 0.6,
              textAlign: "center"
            }}>
              Close this chapter for now
            </p>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
