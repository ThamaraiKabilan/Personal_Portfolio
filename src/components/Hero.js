import { Container } from "react-bootstrap";
import { Typography } from "@mui/material";
import { useState } from "react";

function Hero() {
  const [hover, setHover] = useState(false);      // name hover
  const [btnHover, setBtnHover] = useState(false); // button hover

  const TextContent = ({ color }) => (
    <div style={{ maxWidth: 620, textAlign: "center" }}>
      <Typography sx={{ letterSpacing: 2, mb: 1, color }}>
        HELLO, WELCOME
      </Typography>

      <Typography
        variant="h3"
        fontWeight="bold"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        sx={{
          mb: 2,
          color,
          cursor: "pointer",
          transition: "all 0.3s ease",
          letterSpacing: hover ? "2px" : "0",
          transform: hover ? "scale(1.04)" : "scale(1)"
        }}
      >
        I'm Thamarai Kabilan T
      </Typography>

      <Typography sx={{ mb: 4, color }}>
        Front-end Developer & UI Designer focused on building clean,
        modern and user-friendly web applications.
      </Typography>
    </div>
  );

  return (
    <section
      id="home"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}
    >
      {/* SPLIT BACKGROUND */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          zIndex: 0
        }}
      >
        <div style={{ flex: 1, background: "#fff" }} />
        <div style={{ flex: 1, background: "#000" }} />
      </div>

      {/* CONTENT */}
      <div style={{ position: "relative", width: "100%", zIndex: 1 }}>
        {/* LEFT TEXT */}
        <Container
          className="d-flex justify-content-center"
          style={{
            position: "absolute",
            inset: 0,
            clipPath: "inset(0 50% 0 0)"
          }}
        >
          <TextContent color="#000" />
        </Container>

        {/* RIGHT TEXT */}
        <Container
          className="d-flex justify-content-center"
          style={{
            position: "absolute",
            inset: 0,
            clipPath: "inset(0 0 0 50%)"
          }}
        >
          <TextContent color="#fff" />
        </Container>

        {/* SPLIT EXPLORE BUTTON */}
        <div
          style={{
            marginTop: 260,
            display: "flex",
            justifyContent: "center"
          }}
        >
          <a
            href="#about"
            onMouseEnter={() => setBtnHover(true)}
            onMouseLeave={() => setBtnHover(false)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "14px 36px",
              borderRadius: 14,
              fontWeight: 500,
              fontSize: 16,
              textDecoration: "none",

              /* LEFT: black bg + white text | RIGHT: white bg + black text */
              background: "linear-gradient(to right, #000 50%, #fff 50%)",
              backgroundSize: "200% 100%",
              backgroundPosition: btnHover ? "100% 0" : "0 0",

              color: btnHover ? "#000" : "#fff",
              border: "1px solid #000",

              transition: "all 0.35s ease",
              transform: btnHover ? "scale(1.08)" : "scale(1)"
            }}
          >
            Explore
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
