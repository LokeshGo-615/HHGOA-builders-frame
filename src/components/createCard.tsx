"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateCardForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    email: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // API call karein ya local storage mein save karein
      // Example: Save to localStorage
      localStorage.setItem("cardData", JSON.stringify(formData));
      
      // Redirect to card preview
      router.push("/preview");
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "15px",
        width: "400px",
        padding: "30px",
        backgroundColor: "rgba(0,0,0,0.8)",
        border: "2px solid #A7EF9E",
        borderRadius: "10px",
        pointerEvents: "auto",
      }}
    >
      <input
        type="text"
        name="name"
        placeholder="Full Name"
        value={formData.name}
        onChange={handleChange}
        required
        style={{
          padding: "12px",
          backgroundColor: "rgba(167, 239, 158, 0.1)",
          color: "#A7EF9E",
          border: "1px solid #A7EF9E",
          borderRadius: "5px",
          fontFamily: "monospace",
          outline: "none",
        }}
      />

      <input
        type="text"
        name="role"
        placeholder="Role / Title"
        value={formData.role}
        onChange={handleChange}
        required
        style={{
          padding: "12px",
          backgroundColor: "rgba(167, 239, 158, 0.1)",
          color: "#A7EF9E",
          border: "1px solid #A7EF9E",
          borderRadius: "5px",
          fontFamily: "monospace",
          outline: "none",
        }}
      />

     

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
        style={{
          padding: "12px",
          backgroundColor: "rgba(167, 239, 158, 0.1)",
          color: "#A7EF9E",
          border: "1px solid #A7EF9E",
          borderRadius: "5px",
          fontFamily: "monospace",
          outline: "none",
        }}
      />

      <input
        type="tel"
        name="phone"
        placeholder="Phone Number"
        value={formData.phone}
        onChange={handleChange}
        style={{
          padding: "12px",
          backgroundColor: "rgba(167, 239, 158, 0.1)",
          color: "#A7EF9E",
          border: "1px solid #A7EF9E",
          borderRadius: "5px",
          fontFamily: "monospace",
          outline: "none",
        }}
      />

      <button
        type="submit"
        disabled={loading}
        style={{
          padding: "15px",
          backgroundColor: "#A7EF9E",
          color: "#000",
          border: "none",
          borderRadius: "5px",
          fontFamily: "monospace",
          fontWeight: "bold",
          fontSize: "1.1rem",
          cursor: loading ? "not-allowed" : "pointer",
          opacity: loading ? 0.7 : 1,
        }}
      >
        {loading ? "Creating..." : "CREATE CARD"}
      </button>
    </form>
  );
}