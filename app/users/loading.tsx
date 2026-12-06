export default function Loading() {
  return (
    <main>
      <h1>Список пользователей</h1>

      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          style={{
            padding: "20px",
            marginBottom: "12px",
            borderRadius: "10px",
            background: "#eeeeee",
          }}
        >
          <div
            style={{
              width: "180px",
              height: "24px",
              background: "#cccccc",
              borderRadius: "6px",
              marginBottom: "12px",
            }}
          />

          <div
            style={{
              width: "250px",
              height: "16px",
              background: "#dddddd",
              borderRadius: "6px",
            }}
          />
        </div>
      ))}
    </main>
  );
}