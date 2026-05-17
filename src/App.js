import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");
  const [isResetting, setIsResetting] = useState(false);

  const resetAll = () => {
    setCount(0);
    setMessage("");
    setIsResetting(true);

    setTimeout(() => {
      setIsResetting(false);
    }, 400);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>⚡COUNTER APP</h1>

        <div style={styles.counterBox}>
          <h2 style={styles.count}>{count}</h2>
          {count >= 5 && <p style={styles.goal}>🎯 Goal Reached!</p>}
        </div>

        <div style={styles.buttonRow}>
          <button style={styles.button} onClick={() => setCount(count + 1)}>
            +
          </button>

          <button style={styles.button} onClick={() => setCount(count - 1)}>
            -
          </button>

          <button style={{ ...styles.button, ...styles.reset }} onClick={resetAll}>
            Reset All
          </button>
        </div>

        <div style={styles.inputBox}>
          <input
            style={styles.input}
            type="text"
            placeholder="Type a message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <p className={isResetting ? "fade" : ""} style={styles.message}>
            {message}
          </p>
        </div>
      </div>

      {/* Animation */}
      <style>{`
        .fade {
          animation: flash 0.4s ease;
        }

        @keyframes flash {
          0% { opacity: 1; transform: scale(1); }
          50% { opacity: 0; transform: scale(0.9); color: red; }
          100% { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #0f172a, #05157b)",
    fontFamily: "Arial, sans-serif",
  },

  card: {
    background: "#ffffff21",
    padding: "30px",
    borderRadius: "16px",
    width: "320px",
    textAlign: "center",
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.4)",
  },

  title: {
    color: "#ffffff",
    marginBottom: "20px",
  },

  counterBox: {
    color: "#ffffff",
    fontWeight: "bold",
    marginBottom: "15px",
  },

  count: {
    fontSize: "48px",
    margin: "0",
  },

  goal: {
    color: "#ffffff",
    marginTop: "5px",
    fontWeight: "bold",
  },

  buttonRow: {
    display: "flex",
    justifyContent: "space-between",
    gap: "10px",
    marginBottom: "20px",
  },

  button: {
    flex: 1,
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    background: "#dede05",
    color: "white",
    fontWeight: "bold",
    transition: "0.2s",
  },

  reset: {
    background: "#ef4444",
  },

  inputBox: {
    marginTop: "10px",
  },

  input: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #0f7e14",
    outline: "none",
    marginBottom: "10px",
  },

  message: {
    minHeight: "20px",
    fontSize: "14px",
  },
};

export default App;