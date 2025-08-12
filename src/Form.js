import React, { useState } from "react";

function Form({}) {
  const [name, setName] = useState();
  const [email, setEmail] = useState();
  const [msg, setMsg] = useState();
  const [enableSubmit, setEnableSubmit] = useState(false);
  const [error, setError] = useState("");
  const [validEmail, setValidEmail] = useState(false);

  const isValidEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  function handleBtnClick() {
    alert("Form submitted successfully!");
    setEmail("");
    setName("");
    setMsg("");
    setValidEmail(false);
    setEnableSubmit(false);
  }
  function handleEmailChange(value) {
    setEmail(value);
    if (!isValidEmail(value)) {
      setError("Invalid email format");
      setValidEmail(false);
    } else {
      setValidEmail(true);
      setError("");
      setEnableSubmit(true);
    }
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: "20px",
      }}
    >
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
        required
        style={{ width: "200px", padding: "0.5rem", marginBottom: "5px" }}
      />
      <input
        type="email"
        value={email}
        onChange={(e) => handleEmailChange(e.target.value)}
        placeholder="email"
        required
        style={{ width: "200px", padding: "0.5rem", marginBottom: "5px" }}
      />
      <input
        type="text"
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
        placeholder="Type your msg here"
        style={{ width: "200px", padding: "0.5rem", marginBottom: "5px" }}
      />

      <button
        onClick={handleBtnClick}
        style={{ marginTop: "10px" }}
        disabled={!enableSubmit}
      >
        Submit
      </button>

      {error && (
        <p
          style={{
            color: "red",
            marginTop: "10px",
            textAlign: "center",
            width: "250px",
          }}
        >
          {error}
        </p>
      )}
    </div>
  );
}

export default Form;
