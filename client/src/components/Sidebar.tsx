export default function Sidebar() {
  return (
    <div
      style={{
        width: "250px",
        backgroundColor: "#202123",
        color: "white",
        padding: "20px",
      }}
    >
      <button
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "20px",
        }}
      >
        + New Chat
      </button>

      <h3>Chats</h3>

      <p>Chat 1</p>
      <p>Chat 2</p>
      <p>Chat 3</p>
    </div>
  );
}