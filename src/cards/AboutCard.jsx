import React, { useRef } from "react";
import { Box, Typography, Button } from "@mui/material";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import entrance from "../assets/entrance.png"

/**
 * AboutCard — parallax scroll effect inside image bounds
 * The image moves in Y-direction within a fixed container
 * (gives a "window view" parallax feel)
 */
const AboutCard = ({
  img = entrance,
  title = "About Us",
  paragraphs = [
    "Arc Studioz is a global design company offering end-to-end services in the realm of luxury interiors. We pride ourselves on our unmatched aesthetic and attention to detail, which we bring in at every stage – from planning to handovers.",
    "We take on a select number of clients; we see ourselves as your partners right from the beginning and craft all our projects from scratch.",
  ],
  cta = "KNOW MORE",
}) => {
  const sectionRef = useRef(null);

  // Scroll tracking
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "end 10%"], // tune entry/exit
  });

  // Smooth motion
  const prog = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });

  // Only vertical movement for image
  const innerY = useTransform(prog, [0, 1], ["-30%", "30%"]);

  return (
    <Box
      ref={sectionRef}
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        alignItems: "center",
        gap: 6,
        px: { xs: 3, md: 10 },
        py: { xs: 8, md: 12 },
        backgroundColor: "#fff",
      }}
    >
      {/* Image container with overflow hidden */}
      <Box
        sx={{
          width: { xs: "100%", md: "45vw" },
          maxWidth: 820,
          borderRadius: "16px",
          overflow: "hidden", // keeps motion inside outline
          position: "relative",
          boxShadow: "0 24px 50px -28px rgba(0,0,0,.35)",
        }}
      >
        {/* Moving image inside fixed frame */}
        <motion.img
          src={img}
          alt={title}
          style={{
            y: innerY,
            willChange: "transform",
            width: "100%",
            height: "auto",
            objectFit: "cover",
            display: "block",
          }}
        />
      </Box>

      {/* Static text */}
      <Box sx={{ maxWidth: 680 }}>
        <Typography
          variant="h3"
          sx={{
            color: "#b2925a",
            fontWeight: 600,
            fontFamily: "serif",
            mb: 2,
            lineHeight: 1.2,
          }}
        >
          {title}
        </Typography>

        {paragraphs.map((p, i) => (
          <Typography key={i} sx={{ color: "#333", mb: 2 }}>
            {p}
          </Typography>
        ))}

        <Button
          variant="outlined"
          sx={{
            borderColor: "#b2925a",
            color: "#b2925a",
            px: 4,
            py: 1,
            "&:hover": { backgroundColor: "#b2925a", color: "#fff" },
          }}
        >
          {cta}
        </Button>
      </Box>
    </Box>
  );
};

export default AboutCard;
