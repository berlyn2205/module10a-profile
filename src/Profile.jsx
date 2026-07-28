import { useState } from "react";

function Profile(props) {

  // Props are information passed from App.jsx
  const { name, occupation, funFact } = props;

  // State controls whether the extra detail is visible
  const [showDetail, setShowDetail] = useState(false);

  // Changes the state when button is clicked
  const toggleDetail = () => {
    setShowDetail(!showDetail);
  };

  return (
    <div
      style={{
        maxWidth: "350px",
        margin: "40px auto",
        padding: "20px",
        textAlign: "center",
        borderRadius: "12px",
        backgroundColor: "#f5f5f5",
        boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
        fontFamily: "Arial"
      }}
    >

      <h1 style={{ color: "#2c3e50" }}>{name}</h1>

      <h3 style={{ color: "#007BFF" }}>{occupation}</h3>

      <p style={{ color: "#555" }}>{funFact}</p>

      <button
        onClick={toggleDetail}
        style={{
          padding: "10px 15px",
          borderRadius: "6px",
          border: "none",
          backgroundColor: "#007BFF",
          color: "white",
          cursor: "pointer"
        }}
      >
        {showDetail ? "Hide Quote" : "Show Quote"}
      </button>

      {showDetail && (
        <p style={{marginTop: "15px"}}>
          "Success comes from dedication and hard work."
        </p>
      )}

    </div>
  );
}

export default Profile;