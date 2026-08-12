"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";

export default function CreatePage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    role: "",
  });
  const [photo, setPhoto] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Prevent scrolling
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("File size should be less than 5MB");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.role.trim()) {
      alert("Please fill in all required fields");
      return;
    }

    setIsLoading(true);

    const cardData = {
      ...formData,
      photo: photo,
    };
    localStorage.setItem("cardData", JSON.stringify(cardData));

    setTimeout(() => {
      setIsLoading(false);
      router.push("/preview");
    }, 500);
  };

  return (
    <>
      {/* Global style to hide scrollbar */}
      <style jsx global>{`
        *::-webkit-scrollbar {
          display: none;
        }
        * {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
      `}</style>

      <div
        style={{
          width: "100vw",
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px",
          position: "fixed",
          top: 0,
          left: 0,
          overflow: "hidden",
          backgroundColor: "#0a0a0a",
        }}
      >
        {/* Background Image */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundImage: "url('/assets/card_background.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            zIndex: 0,
          }}
        />
        
        {/* Dark Overlay */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0, 0, 0, 0.75)",
            zIndex: 1,
          }}
        />

        {/* Back Button */}
        <button
          onClick={() => router.back()}
          style={{
            position: "absolute",
            top: 20,
            left: 20,
            zIndex: 3,
            padding: "10px 20px",
            backgroundColor: "rgba(167, 239, 158, 0.1)",
            color: "#A7EF9E",
            border: "1px solid #A7EF9E",
            borderRadius: "8px",
            cursor: "pointer",
            fontFamily: "monospace",
            backdropFilter: "blur(10px)",
            transition: "all 0.3s",
            fontSize: "0.9rem",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "rgba(167, 239, 158, 0.2)";
            e.currentTarget.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "rgba(167, 239, 158, 0.1)";
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          ← Back
        </button>

        {/* Form Container - No scrollbar */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            backgroundColor: "rgba(26, 26, 26, 0.95)",
            padding: "40px 35px",
            borderRadius: "16px",
            border: "1px solid rgba(167, 239, 158, 0.3)",
            maxWidth: "450px",
            width: "100%",
            boxShadow: "0 0 50px rgba(167, 239, 158, 0.08), inset 0 0 50px rgba(167, 239, 158, 0.03)",
            backdropFilter: "blur(20px)",
            maxHeight: "85vh",
            overflowY: "auto",
            // Hide scrollbar
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
          className="hide-scrollbar"
        >
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: "25px" }}>
            <div style={{ fontSize: "2.5rem", marginBottom: "5px" }}>🪪</div>
            <h1
              style={{
                color: "#A7EF9E",
                fontFamily: "monospace",
                fontSize: "1.6rem",
                letterSpacing: "3px",
                margin: 0,
                fontWeight: "bold",
              }}
            >
              Create ID Card
            </h1>
            <p
              style={{
                color: "rgba(167, 239, 158, 0.5)",
                fontFamily: "monospace",
                fontSize: "0.75rem",
                marginTop: "5px",
                letterSpacing: "1px",
              }}
            >
              Fill in your details below
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Photo Upload */}
            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  color: "#A7EF9E",
                  fontFamily: "monospace",
                  fontSize: "0.85rem",
                  display: "block",
                  marginBottom: "8px",
                  letterSpacing: "1px",
                }}
              >
                📸 Profile Photo
              </label>
              <div
                style={{
                  border: `2px dashed ${photo ? "#A7EF9E" : "#333"}`,
                  borderRadius: "12px",
                  padding: photo ? "15px" : "25px",
                  textAlign: "center",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  backgroundColor: photo ? "rgba(167, 239, 158, 0.05)" : "rgba(10, 10, 10, 0.8)",
                  position: "relative",
                }}
                onClick={() => fileInputRef.current?.click()}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#A7EF9E";
                  e.currentTarget.style.backgroundColor = "rgba(167, 239, 158, 0.08)";
                }}
                onMouseLeave={(e) => {
                  if (!photo) {
                    e.currentTarget.style.borderColor = "#333";
                    e.currentTarget.style.backgroundColor = "rgba(10, 10, 10, 0.8)";
                  } else {
                    e.currentTarget.style.borderColor = "#A7EF9E";
                    e.currentTarget.style.backgroundColor = "rgba(167, 239, 158, 0.05)";
                  }
                }}
              >
                {photo ? (
                  <div>
                    <img
                      src={photo}
                      alt="Uploaded"
                      style={{
                        width: "120px",
                        height: "120px",
                        borderRadius: "50%",
                        objectFit: "cover",
                        margin: "0 auto",
                        border: "3px solid #A7EF9E",
                        boxShadow: "0 0 30px rgba(167, 239, 158, 0.2)",
                      }}
                    />
                    <p
                      style={{
                        color: "#666",
                        fontSize: "0.75rem",
                        marginTop: "10px",
                        fontFamily: "monospace",
                      }}
                    >
                      Click to change photo
                    </p>
                  </div>
                ) : (
                  <div>
                    <div style={{ fontSize: "3rem", marginBottom: "10px" }}>📸</div>
                    <p
                      style={{
                        color: "#888",
                        fontFamily: "monospace",
                        fontSize: "0.9rem",
                        margin: 0,
                      }}
                    >
                      Click to upload photo
                    </p>
                    <p
                      style={{
                        color: "#555",
                        fontFamily: "monospace",
                        fontSize: "0.65rem",
                        marginTop: "5px",
                      }}
                    >
                      JPG, PNG (Max 5MB)
                    </p>
                  </div>
                )}
              </div>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handlePhotoUpload}
                accept="image/*"
                style={{ display: "none" }}
              />
            </div>

            {/* Name Input */}
            <div style={{ marginBottom: "18px" }}>
              <label
                style={{
                  color: "#A7EF9E",
                  fontFamily: "monospace",
                  fontSize: "0.85rem",
                  display: "block",
                  marginBottom: "8px",
                  letterSpacing: "1px",
                }}
              >
                👤 Full Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                style={{
                  width: "100%",
                  padding: "13px 15px",
                  backgroundColor: "rgba(10, 10, 10, 0.9)",
                  color: "#A7EF9E",
                  border: "1px solid #333",
                  borderRadius: "8px",
                  fontFamily: "monospace",
                  fontSize: "1rem",
                  outline: "none",
                  transition: "all 0.3s",
                  boxShadow: "inset 0 2px 4px rgba(0,0,0,0.3)",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "#A7EF9E";
                  e.currentTarget.style.boxShadow = "0 0 20px rgba(167, 239, 158, 0.1), inset 0 2px 4px rgba(0,0,0,0.3)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "#333";
                  e.currentTarget.style.boxShadow = "inset 0 2px 4px rgba(0,0,0,0.3)";
                }}
              />
            </div>

            {/* Role Input */}
            <div style={{ marginBottom: "25px" }}>
              <label
                style={{
                  color: "#A7EF9E",
                  fontFamily: "monospace",
                  fontSize: "0.85rem",
                  display: "block",
                  marginBottom: "8px",
                  letterSpacing: "1px",
                }}
              >
                💼 Role / Title *
              </label>
              <input
                type="text"
                name="role"
                value={formData.role}
                onChange={handleChange}
                placeholder="e.g., Developer, Designer, Hacker"
                required
                style={{
                  width: "100%",
                  padding: "13px 15px",
                  backgroundColor: "rgba(10, 10, 10, 0.9)",
                  color: "#A7EF9E",
                  border: "1px solid #333",
                  borderRadius: "8px",
                  fontFamily: "monospace",
                  fontSize: "1rem",
                  outline: "none",
                  transition: "all 0.3s",
                  boxShadow: "inset 0 2px 4px rgba(0,0,0,0.3)",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "#A7EF9E";
                  e.currentTarget.style.boxShadow = "0 0 20px rgba(167, 239, 158, 0.1), inset 0 2px 4px rgba(0,0,0,0.3)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "#333";
                  e.currentTarget.style.boxShadow = "inset 0 2px 4px rgba(0,0,0,0.3)";
                }}
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              style={{
                width: "100%",
                padding: "16px",
                backgroundColor: isLoading ? "#555" : "#A7EF9E",
                color: isLoading ? "#888" : "#0a0a0a",
                border: "none",
                borderRadius: "8px",
                fontFamily: "monospace",
                fontSize: "1.1rem",
                fontWeight: "bold",
                cursor: isLoading ? "not-allowed" : "pointer",
                opacity: isLoading ? 0.6 : 1,
                transition: "all 0.3s ease",
                letterSpacing: "2px",
                boxShadow: isLoading ? "none" : "0 0 30px rgba(167, 239, 158, 0.2)",
                position: "relative",
              }}
              onMouseEnter={(e) => {
                if (!isLoading) {
                  e.currentTarget.style.transform = "scale(1.02)";
                  e.currentTarget.style.boxShadow = "0 0 50px rgba(167, 239, 158, 0.4)";
                }
              }}
              onMouseLeave={(e) => {
                if (!isLoading) {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "0 0 30px rgba(167, 239, 158, 0.2)";
                }
              }}
            >
              {isLoading ? (
                <>
                  <span style={{ marginRight: "10px" }}>⏳</span>
                  Creating...
                </>
              ) : (
                <>
                  🚀 Generate Card
                </>
              )}
            </button>

            <p
              style={{
                color: "rgba(167, 239, 158, 0.3)",
                fontFamily: "monospace",
                fontSize: "0.6rem",
                textAlign: "center",
                marginTop: "15px",
                letterSpacing: "1px",
              }}
            >
              Your card will be generated instantly
            </p>
          </form>
        </div>
      </div>

      {/* Additional style to hide scrollbar on all elements */}
      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
      `}</style>
    </>
  );
}