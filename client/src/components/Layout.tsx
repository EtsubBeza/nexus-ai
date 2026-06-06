import Sidebar from "./Sidebar";

export default function Layout() {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar />

      <div
        style={{
          flex: 1,
          padding: "20px",
          backgroundColor: "#f5f5f5",
        }}
      >
        <h1>Welcome to Nexus AI</h1>
      </div>
    </div>
  );
}
