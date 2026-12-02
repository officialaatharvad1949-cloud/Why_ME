
function WhyMe() {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#09090b",
        color: "white",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: "20px",
      }}
    >
      <h1 style={{ fontSize: "50px", color: "#a855f7" }}>
        WHY ME?
      </h1>

      <p style={{ fontSize: "24px" }}>
        React is rendering successfully!
      </p>

      <img
        src="/gifs/ryan-gosling-funny.gif"
        alt="Ryan Gosling"
        style={{ width: "300px" }}
      />
    </div>
  );
}

export default WhyMe;
