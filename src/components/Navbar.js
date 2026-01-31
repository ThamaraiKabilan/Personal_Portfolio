import { AppBar, Toolbar, Button, Box } from "@mui/material";
import { useState } from "react";
import resumePDF from "../assets/Thamarai_Kabilan_Resume.pdf"; // ✅ update filename if needed

function Navbar() {
  const [active, setActive] = useState("about");

  const navItem = (id, label) => (
    <Button
      key={id}
      onClick={() => {
        setActive(id);
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }}
      sx={{
        color: "#fff",
        mx: 0.5,
        backgroundColor: active === id ? "#facc15" : "transparent",
        "&:hover": {
          backgroundColor: "#facc15",
          color: "#000"
        }
      }}
    >
      {label}
    </Button>
  );

  return (
    <AppBar position="fixed" sx={{ background: "#000" }}>
      <Toolbar sx={{ justifyContent: "space-between" }}>

        {/* LEFT – AVATAR */}
        <Box
          sx={{
            width: 42,
            height: 42,
            borderRadius: "50%",
            border: "2px solid #facc15",
            color: "#facc15",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: "bold",
            flexShrink: 0
          }}
        >
          TK
        </Box>

        {/* CENTER – TITLE */}
        <Box
          sx={{
            color: "#fff",
            letterSpacing: 2,
            fontWeight: 600,
            display: { xs: "none", md: "block" }
          }}
        >
          PORTFOLIO
        </Box>

        {/* RIGHT – NAV + RESUME */}
        <Box sx={{ display: "flex", alignItems: "center", flexWrap: "wrap" }}>
          {navItem("about", "About")}
          {navItem("skills", "Skills")}
          {navItem("projects", "Projects")}
          {navItem("education", "Education")}
          {navItem("certifications", "Certifications")}

          {/* RESUME BUTTON */}
          <Button
            component="a"
            href={resumePDF}
            target="_blank"
            download
            sx={{
              ml: 1.5,
              backgroundColor: "#facc15",
              color: "#000",
              fontWeight: 600,
              borderRadius: 20,
              px: 2,
              "&:hover": {
                backgroundColor: "#eab308"
              }
            }}
          >
            Resume
          </Button>
        </Box>

      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
