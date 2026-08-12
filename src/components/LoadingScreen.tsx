export default function LoadingScreen() {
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
      <div style={{ fontSize: "50px", marginBottom: "15px" }}>🎟</div>
      <div style={{ letterSpacing: "4px", fontWeight: "bold" }}>LOADING...</div>
    </div>
  );
}