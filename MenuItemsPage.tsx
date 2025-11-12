import React from "react";

interface MenuItem {
  name: string;
  price: number;
  description: string;
  course: string;
}

interface MenuItemsPageProps {
  items: MenuItem[];
  onBack: () => void;
}

const MenuItemsPage: React.FC<MenuItemsPageProps> = ({ items, onBack }) => {
  // Group items by course for better organization
  const groupedItems = items.reduce((acc, item) => {
    if (!acc[item.course]) {
      acc[item.course] = [];
    }
    acc[item.course].push(item);
    return acc;
  }, {} as Record<string, MenuItem[]>);

  const courses = Object.keys(groupedItems);

  const getCourseColor = (course: string) => {
    switch (course) {
      case "Starters": return "#4CAF50";
      case "Main Meal": return "#FF5722";
      case "Desserts": return "#9C27B0";
      default: return "#0b5ed7";
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.titleSection}>
          <h1 style={styles.title}>All Menu Items</h1>
          <p style={styles.subtitle}>Discover Our Culinary Masterpieces</p>
        </div>
        <button 
          onClick={onBack} 
          style={styles.backBtn}
        >
          ← Back to Main Menu
        </button>
      </div>

      {items.length === 0 ? (
        <div style={styles.emptyState}>
          <div style={styles.emptyIcon}>🍽️</div>
          <p style={styles.emptyText}>No menu items available yet</p>
          <button onClick={onBack} style={styles.backBtn}>
            ← Back to Main Menu
          </button>
        </div>
      ) : (
        <div style={styles.content}>
          {/* Show all items grouped by course */}
          {courses.map(course => (
            <div key={course} style={styles.courseSection}>
              <div style={styles.courseHeader}>
                <div style={styles.courseTitleSection}>
                  <h2 style={styles.courseTitle}>{course}</h2>
                  <div style={{...styles.courseIndicator, backgroundColor: getCourseColor(course)}}></div>
                </div>
                <span style={styles.itemCount}>
                  {groupedItems[course].length} {groupedItems[course].length === 1 ? 'item' : 'items'}
                </span>
              </div>
              <div style={styles.list}>
                {groupedItems[course].map((item, index) => (
                  <div 
                    key={index} 
                    style={styles.card}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-5px)";
                      e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.15)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.1)";
                    }}
                  >
                    <div style={styles.cardContent}>
                      <div style={styles.cardHeader}>
                        <h3 style={styles.name}>{item.name}</h3>
                        <span style={styles.price}>R{item.price.toFixed(2)}</span>
                      </div>
                      <p style={styles.description}>{item.description}</p>
                    </div>
                    <div style={styles.cardFooter}>
                      <span 
                        style={{
                          ...styles.courseBadge,
                          backgroundColor: getCourseColor(item.course)
                        }}
                      >
                        {item.course}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0a0a2a 0%, #1a1a4a 50%, #2d2d6b 100%)",
    padding: "30px",
    color: "white",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "40px",
    flexWrap: "wrap" as const,
    gap: "20px",
  },
  titleSection: {
    flex: 1,
  },
  title: {
    fontSize: "2.5rem",
    fontWeight: "700",
    color: "#fff",
    margin: "0 0 10px 0",
  },
  subtitle: {
    fontSize: "1.2rem",
    fontWeight: "300",
    color: "rgba(255, 255, 255, 0.8)",
    margin: 0,
  },
  content: {
    maxWidth: "1200px",
    margin: "0 auto",
  },
  emptyState: {
    textAlign: "center",
    padding: "80px 20px",
  },
  emptyIcon: {
    fontSize: "3rem",
    marginBottom: "20px",
  },
  emptyText: {
    fontSize: "1.5rem",
    fontWeight: "600",
    color: "#fff",
    marginBottom: "30px",
  },
  courseSection: {
    marginBottom: "50px",
  },
  courseHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "25px",
    paddingBottom: "15px",
    borderBottom: "2px solid rgba(11, 94, 215, 0.3)",
  },
  courseTitleSection: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
  },
  courseTitle: {
    fontSize: "2rem",
    fontWeight: "600",
    color: "#fff",
    margin: "0 0 8px 0",
  },
  courseIndicator: {
    height: "4px",
    width: "60px",
    borderRadius: "2px",
  },
  itemCount: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    color: "#fff",
    padding: "8px 16px",
    borderRadius: "20px",
    fontSize: "0.9rem",
    fontWeight: "600",
  },
  list: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
    gap: "20px",
  },
  card: {
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    transition: "all 0.3s ease",
    border: "1px solid rgba(255, 255, 255, 0.2)",
  },
  cardContent: {
    marginBottom: "15px",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "12px",
    gap: "15px",
  },
  name: {
    fontSize: "1.3rem",
    fontWeight: "700",
    color: "#08306b",
    flex: 1,
    margin: 0,
  },
  price: {
    fontSize: "1.3rem",
    fontWeight: "700",
    color: "#0b5ed7",
    whiteSpace: "nowrap",
  },
  description: {
    fontSize: "1rem",
    color: "#555",
    margin: 0,
    lineHeight: "1.5",
  },
  cardFooter: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  courseBadge: {
    color: "white",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "0.8rem",
    fontWeight: "600",
  },
  backBtn: {
    padding: "12px 24px",
    fontSize: "1rem",
    fontWeight: "600",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#0b5ed7",
    color: "#fff",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
};

export default MenuItemsPage;