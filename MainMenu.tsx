import React, { useState } from "react";
import { MenuItem } from "../App";

// Import images for each category
import startersImage from "../assets/images/starter.jpg";
import mainMealImage from "../assets/images/main.jpg";
import dessertsImage from "../assets/images/desserts.jpg";
import filterImage from "../assets/images/chef.jpg";

interface MainMenuProps {
  onSelectCategory: (category: MenuItem["course"]) => void;
  onOpenChefPanel: () => void;
  onOpenFilterPage: () => void;
}

const MainMenu: React.FC<MainMenuProps> = ({
  onSelectCategory,
  onOpenChefPanel,
  onOpenFilterPage,
}) => {
  const categories: { 
    name: MenuItem["course"]; 
    image: string; 
    description: string;
    icon: string;
  }[] = [
    { 
      name: "Starters", 
      image: startersImage, 
      description: "Begin your culinary journey",
      icon: "🥗"
    },
    { 
      name: "Main Meal", 
      image: mainMealImage, 
      description: "Hearty and satisfying dishes",
      icon: "🍖"
    },
    { 
      name: "Desserts", 
      image: dessertsImage, 
      description: "Sweet endings to your meal",
      icon: "🍰"
    },
  ];

  const [hoveredButton, setHoveredButton] = useState<string | null>(null);

  const getCategoryColor = (categoryName: MenuItem["course"]) => {
    switch (categoryName) {
      case "Starters":
        return "#4CAF50";
      case "Main Meal":
        return "#FF5722";
      case "Desserts":
        return "#9C27B0";
      default:
        return "#1976d2";
    }
  };

  return (
    <div style={styles.container}>
      {/* Header Section */}
      <div style={styles.header}>
        <h1 style={styles.title}>Maison Christoffel</h1>
        <p style={styles.subtitle}>Fine Dining Experience</p>
        <div style={styles.titleUnderline}></div>
      </div>

      {/* Categories Grid */}
      <div style={styles.categoriesGrid}>
        {categories.map((cat) => (
          <div 
            key={cat.name} 
            style={styles.categoryCard}
            onMouseEnter={() => setHoveredButton(cat.name)}
            onMouseLeave={() => setHoveredButton(null)}
            onClick={() => onSelectCategory(cat.name)}
          >
            <div style={styles.imageContainer}>
              <img
                src={cat.image}
                alt={cat.name}
                style={{
                  ...styles.categoryImage,
                  transform: hoveredButton === cat.name ? "scale(1.1)" : "scale(1)",
                }}
              />
              <div style={{
                ...styles.overlay,
                backgroundColor: hoveredButton === cat.name 
                  ? `${getCategoryColor(cat.name)}40` 
                  : "rgba(0,0,0,0.4)"
              }}></div>
              <div style={styles.categoryIcon}>{cat.icon}</div>
            </div>
            
            <div style={styles.categoryContent}>
              <h3 style={{
                ...styles.categoryName,
                color: getCategoryColor(cat.name)
              }}>
                {cat.name}
              </h3>
              <p style={styles.categoryDescription}>{cat.description}</p>
              <div style={{
                ...styles.exploreButton,
                borderColor: getCategoryColor(cat.name),
                backgroundColor: hoveredButton === cat.name 
                  ? getCategoryColor(cat.name) 
                  : "transparent",
                color: hoveredButton === cat.name ? "white" : getCategoryColor(cat.name)
              }}>
                Explore Menu
                <span style={styles.arrow}>→</span>
              </div>
            </div>
          </div>
        ))}

        {/* Filter All Card */}
        <div 
          style={styles.categoryCard}
          onMouseEnter={() => setHoveredButton("Filter")}
          onMouseLeave={() => setHoveredButton(null)}
          onClick={onOpenFilterPage}
        >
          <div style={styles.imageContainer}>
            <img
              src={filterImage}
              alt="Filter All"
              style={{
                ...styles.categoryImage,
                transform: hoveredButton === "Filter" ? "scale(1.1)" : "scale(1)",
              }}
            />
            <div style={{
              ...styles.overlay,
              backgroundColor: hoveredButton === "Filter" 
                ? "rgba(25, 118, 210, 0.4)" 
                : "rgba(0,0,0,0.4)"
            }}></div>
            <div style={styles.categoryIcon}>👨‍🍳</div>
          </div>
          
          <div style={styles.categoryContent}>
            <h3 style={{
              ...styles.categoryName,
              color: "#1976d2"
            }}>
              View All Items
            </h3>
            <p style={styles.categoryDescription}>Browse our complete menu collection</p>
            <div style={{
              ...styles.exploreButton,
              borderColor: "#1976d2",
              backgroundColor: hoveredButton === "Filter" ? "#1976d2" : "transparent",
              color: hoveredButton === "Filter" ? "white" : "#1976d2"
            }}>
              View All
              <span style={styles.arrow}>→</span>
            </div>
          </div>
        </div>
      </div>

      {/* Chef Panel Section */}
      <div style={styles.chefSection}>
        <div style={styles.chefCard}>
          <h3 style={styles.chefTitle}>Chef's Corner</h3>
          <p style={styles.chefDescription}>Manage menu items and restaurant settings</p>
          <button 
            style={styles.chefBtn}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#9a1db4";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#bf0bd7";
              e.currentTarget.style.transform = "translateY(0)";
            }}
            onClick={onOpenChefPanel}
          >
            <span style={styles.chefIcon}>👨‍🍳</span>
            Open Chef Panel
          </button>
        </div>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: "100vh",
    padding: "40px 20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    background: "linear-gradient(135deg, #0f2b46 0%, #1a3a5f 50%, #2d4a7a 100%)",
    color: "white",
  },
  header: {
    textAlign: "center",
    marginBottom: "60px",
  },
  title: {
    fontSize: "3.5rem",
    fontWeight: "300",
    margin: "0 0 10px 0",
    letterSpacing: "2px",
    background: "linear-gradient(90deg, #fff, #e0e0e0, #fff)",
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundSize: "200% auto",
    animation: "textShine 3s ease-in-out infinite alternate",
  },
  subtitle: {
    fontSize: "1.2rem",
    fontWeight: "300",
    color: "rgba(255, 255, 255, 0.8)",
    margin: "0 0 20px 0",
    letterSpacing: "1px",
  },
  titleUnderline: {
    width: "100px",
    height: "3px",
    background: "linear-gradient(90deg, transparent, #0b5ed7, transparent)",
    margin: "0 auto",
    borderRadius: "2px",
  },
  categoriesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "30px",
    maxWidth: "1200px",
    margin: "0 auto 50px auto",
  },
  categoryCard: {
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
    transition: "all 0.3s ease",
    cursor: "pointer",
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
  },
  imageContainer: {
    position: "relative",
    height: "200px",
    overflow: "hidden",
  },
  categoryImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    transition: "transform 0.5s ease",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    transition: "background-color 0.3s ease",
  },
  categoryIcon: {
    position: "absolute",
    top: "15px",
    right: "15px",
    fontSize: "2rem",
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: "50%",
    width: "50px",
    height: "50px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
  },
  categoryContent: {
    padding: "25px",
    textAlign: "center",
  },
  categoryName: {
    fontSize: "1.5rem",
    fontWeight: "600",
    margin: "0 0 10px 0",
    transition: "color 0.3s ease",
  },
  categoryDescription: {
    fontSize: "0.95rem",
    color: "#666",
    margin: "0 0 20px 0",
    lineHeight: "1.5",
  },
  exploreButton: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    padding: "10px 20px",
    borderRadius: "25px",
    border: "2px solid",
    backgroundColor: "transparent",
    fontSize: "0.9rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    margin: "0 auto",
    width: "fit-content",
  },
  arrow: {
    transition: "transform 0.3s ease",
  },
  chefSection: {
    display: "flex",
    justifyContent: "center",
  },
  chefCard: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: "16px",
    padding: "30px",
    textAlign: "center",
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(255,255,255,0.2)",
    maxWidth: "400px",
    width: "100%",
  },
  chefTitle: {
    fontSize: "1.5rem",
    fontWeight: "500",
    color: "white",
    margin: "0 0 10px 0",
  },
  chefDescription: {
    fontSize: "1rem",
    color: "rgba(255,255,255,0.8)",
    margin: "0 0 20px 0",
  },
  chefBtn: {
    padding: "12px 25px",
    fontSize: "1rem",
    backgroundColor: "#bf0bd7",
    color: "white",
    border: "none",
    borderRadius: "25px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    fontWeight: "500",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    margin: "0 auto",
    boxShadow: "0 4px 15px rgba(191, 11, 215, 0.3)",
  },
  chefIcon: {
    fontSize: "1.2rem",
  },
};

// Add CSS animation for text shine
const styleSheet = document.styleSheets[0];
const keyframes = `
  @keyframes textShine {
    0% { background-position: -100% center; }
    100% { background-position: 200% center; }
  }
`;

if (styleSheet) {
  try {
    styleSheet.insertRule(keyframes, styleSheet.cssRules.length);
  } catch (e) {
    // Fallback if insertRule fails
    const style = document.createElement('style');
    style.textContent = keyframes;
    document.head.appendChild(style);
  }
}

export default MainMenu;