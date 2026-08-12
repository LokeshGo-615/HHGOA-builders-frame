"use client"
export default function Loading() {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#151b13",
        color: "#a7ef9e",
        fontFamily: "monospace",
      }}
    >
      <div
        style={{
          fontSize: "50px",
          marginBottom: "15px",
          animation: "spin 2s linear infinite",
        }}
      >
        🎟
      </div>
      <div style={{ letterSpacing: "4px", fontWeight: "bold" }}>LOADING...</div>

      <style jsx>{`
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}