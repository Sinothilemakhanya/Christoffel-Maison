import React, { useEffect } from "react";
import splashImage from "../assets/images/load.jpg";

interface SplashProps {
  onFinish: () => void;
}

const SplashScreen: React.FC<SplashProps> = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(onFinish, 100000); // Reduced to 5 seconds for better UX
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div style={styles.container}>
      {/* Keyframes for advanced animations */}
      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(2deg); }
          }
          
          @keyframes walk {
            0% { transform: translateX(-100px) scaleX(1); }
            25% { transform: translateX(25vw) scaleX(1); }
            26% { transform: translateX(25vw) scaleX(-1); }
            75% { transform: translateX(75vw) scaleX(-1); }
            76% { transform: translateX(75vw) scaleX(1); }
            100% { transform: translateX(calc(100vw + 100px)) scaleX(1); }
          }
          
          @keyframes pulseGlow {
            0%, 100% { 
              box-shadow: 0 0 20px rgba(11, 94, 215, 0.6),
                        0 0 40px rgba(11, 94, 215, 0.4),
                        0 0 60px rgba(11, 94, 215, 0.2);
            }
            50% { 
              box-shadow: 0 0 30px rgba(11, 94, 215, 0.8),
                        0 0 60px rgba(11, 94, 215, 0.6),
                        0 0 90px rgba(11, 94, 215, 0.4);
            }
          }
          
          @keyframes textGlow {
            0%, 100% { 
              text-shadow: 0 0 10px #fff,
                         0 0 20px #fff,
                         0 0 30px #0b5ed7,
                         0 0 40px #0b5ed7;
            }
            50% { 
              text-shadow: 0 0 20px #fff,
                         0 0 30px #fff,
                         0 0 40px #0b5ed7,
                         0 0 50px #0b5ed7,
                         0 0 60px #0b5ed7;
            }
          }
          
          @keyframes particleFloat {
            0% { 
              transform: translateY(0px) rotate(0deg);
              opacity: 0;
            }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { 
              transform: translateY(-100px) rotate(360deg);
              opacity: 0;
            }
          }
          
          @keyframes sparkle {
            0%, 100% { 
              transform: scale(0) rotate(0deg);
              opacity: 0;
            }
            50% { 
              transform: scale(1) rotate(180deg);
              opacity: 1;
            }
          }
          
          @keyframes ripple {
            0% {
              transform: scale(0.8);
              opacity: 1;
            }
            100% {
              transform: scale(3);
              opacity: 0;
            }
          }
        `}
      </style>

      {/* Animated background particles */}
      <div style={styles.particlesContainer}>
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            style={{
              ...styles.particle,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      {/* Walking man container */}
      <div style={styles.walkingManContainer}>
        <div style={styles.walkingMan}>
          <img 
            src={splashImage} 
            alt="Walking Chef" 
            style={styles.walkingImage}
          />
        </div>
        {/* Walking shadow */}
        <div style={styles.walkingShadow}></div>
      </div>

      {/* Ripple effects */}
      <div style={styles.rippleContainer}>
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            style={{
              ...styles.ripple,
              animationDelay: `${i * 1.5}s`
            }}
          />
        ))}
      </div>

      {/* Main title with enhanced effects */}
      <div style={styles.titleContainer}>
        <h1 style={styles.mainTitle}>Maison Christoffel</h1>
        <h2 style={styles.subTitle}>Fine Dining Experience</h2>
        <div style={styles.titleUnderline}></div>
      </div>

      {/* Sparkle elements around title */}
      <div style={styles.sparkleContainer}>
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            style={{
              ...styles.sparkle,
              transform: `rotate(${i * 45}deg)`,
              animationDelay: `${i * 0.3}s`
            }}
          />
        ))}
      </div>

      {/* Enhanced loading spinner */}
      <div style={styles.loadingContainer}>
        <div style={styles.orbitalSpinner}>
          <div style={styles.spinnerCore}></div>
          <div style={styles.spinnerOrbit}></div>
          <div style={styles.spinnerParticle}></div>
        </div>
        <p style={styles.loadingText}>Preparing Your Experience</p>
      </div>

      {/* Floating food icons */}
      <div style={styles.floatingIcons}>
        {['🍷', '🍽️', '👨‍🍳', '⭐', '🎯'].map((icon, i) => (
          <div
            key={i}
            style={{
              ...styles.floatingIcon,
              left: `${20 + i * 15}%`,
              animationDelay: `${i * 0.5}s`
            }}
          >
            {icon}
          </div>
        ))}
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    height: "100vh",
    width: "100vw",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #0a0a2a 0%, #1a1a4a 30%, #2d2d6b 70%, #4a4a8c 100%)",
    overflow: "hidden",
    position: "relative",
  },
  particlesContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    pointerEvents: "none",
  },
  particle: {
    position: "absolute",
    width: "4px",
    height: "4px",
    backgroundColor: "#0b5ed7",
    borderRadius: "50%",
    animation: "particleFloat 3s ease-in-out infinite",
    boxShadow: "0 0 10px #0b5ed7",
  },
  walkingManContainer: {
    position: "absolute",
    bottom: "120px",
    left: 0,
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    zIndex: 10,
  },
  walkingMan: {
    animation: "walk 8s ease-in-out infinite",
    zIndex: 11,
  },
  walkingImage: {
    width: "120px",
    height: "120px",
    objectFit: "cover",
    borderRadius: "50%",
    border: "3px solid #0b5ed7",
    animation: "float 3s ease-in-out infinite",
    boxShadow: "0 0 20px rgba(11, 94, 215, 0.6)",
    filter: "brightness(1.1) contrast(1.1)",
  },
  walkingShadow: {
    width: "60px",
    height: "15px",
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    borderRadius: "50%",
    marginTop: "10px",
    animation: "pulseGlow 2s ease-in-out infinite",
    filter: "blur(5px)",
  },
  rippleContainer: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "200px",
    height: "200px",
  },
  ripple: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "200px",
    height: "200px",
    border: "2px solid rgba(11, 94, 215, 0.3)",
    borderRadius: "50%",
    animation: "ripple 4.5s linear infinite",
  },
  titleContainer: {
    textAlign: "center",
    marginBottom: "60px",
    zIndex: 5,
    animation: "float 6s ease-in-out infinite",
  },
  mainTitle: {
    fontSize: "4rem",
    fontWeight: "800",
    color: "#fff",
    textAlign: "center",
    animation: "textGlow 2s ease-in-out infinite",
    margin: "0 0 10px 0",
    letterSpacing: "3px",
    textTransform: "uppercase",
  },
  subTitle: {
    fontSize: "1.5rem",
    fontWeight: "300",
    color: "rgba(255, 255, 255, 0.8)",
    textAlign: "center",
    animation: "textGlow 2s ease-in-out infinite",
    margin: "0 0 20px 0",
    letterSpacing: "2px",
  },
  titleUnderline: {
    width: "100px",
    height: "3px",
    background: "linear-gradient(90deg, transparent, #0b5ed7, transparent)",
    margin: "0 auto",
    animation: "pulseGlow 2s ease-in-out infinite",
  },
  sparkleContainer: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "400px",
    height: "400px",
    pointerEvents: "none",
  },
  sparkle: {
    position: "absolute",
    top: "0",
    left: "50%",
    width: "2px",
    height: "20px",
    backgroundColor: "#0b5ed7",
    transformOrigin: "0 200px",
    animation: "sparkle 2s ease-in-out infinite",
    boxShadow: "0 0 10px #0b5ed7",
  },
  loadingContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    zIndex: 5,
    marginTop: "40px",
  },
  orbitalSpinner: {
    position: "relative",
    width: "80px",
    height: "80px",
    marginBottom: "20px",
  },
  spinnerCore: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "20px",
    height: "20px",
    backgroundColor: "#0b5ed7",
    borderRadius: "50%",
    animation: "pulseGlow 1.5s ease-in-out infinite",
    boxShadow: "0 0 20px #0b5ed7",
  },
  spinnerOrbit: {
    position: "absolute",
    top: "0",
    left: "0",
    width: "100%",
    height: "100%",
    border: "2px solid rgba(11, 94, 215, 0.3)",
    borderRadius: "50%",
    animation: "spin 2s linear infinite",
  },
  spinnerParticle: {
    position: "absolute",
    top: "0",
    left: "50%",
    width: "8px",
    height: "8px",
    backgroundColor: "#0b5ed7",
    borderRadius: "50%",
    transform: "translateX(-50%)",
    animation: "pulseGlow 1s ease-in-out infinite",
  },
  loadingText: {
    fontSize: "1rem",
    fontWeight: "300",
    color: "rgba(255, 255, 255, 0.7)",
    animation: "textGlow 2s ease-in-out infinite",
    letterSpacing: "1px",
  },
  floatingIcons: {
    position: "absolute",
    bottom: "40px",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    gap: "40px",
  },
  floatingIcon: {
    fontSize: "2rem",
    animation: "float 4s ease-in-out infinite",
    filter: "drop-shadow(0 0 10px rgba(11, 94, 215, 0.6))",
  },
};

export default SplashScreen;