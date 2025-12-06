import React, { useState, useRef } from "react";
import {
  Box,
  Grid,
  Typography,
  Button,
  Container,
  IconButton,
} from "@mui/material";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import CircleIcon from "@mui/icons-material/Circle";
import project1 from '../assets/project-1.1.png';
import project2 from '../assets/project-1.2.png';
import project3 from '../assets/project-2.1.png';
import project4 from '../assets/project-2.2.png';

// we'll reuse these 2 images for EVERY project to test layout
const SHARED_IMAGES = [
  project1,project2
];

const SHARED_IMAGES2 = [
  project3, project4
]
// 12 placeholder projects, all with the SAME 2 images
const projectsData = [
  {
    title: "Apollo Shipping Office",
    location: "Suryabagh, Visakhapatnam",
    description: "Exploring scale and detail in a 6,000 sq. ",
    images: SHARED_IMAGES,
  },
  {
    title: "Apollo Shipping Office",
    location: "Suryabagh, Visakhapatnam",
    description: "Luxury apartment styled with warm veneers and brass accents.",
    images: SHARED_IMAGES,
  },
  {
    title: "Bothra Shipping Head  ",
    location: "Sampath Vinayak Temple Road, Visakhapatnam",
    description: "A breezy, sunlit space overlooking .",
    images: SHARED_IMAGES2,
  },
  // {
  //   title: "The White House",
  //   location: "Delhi",
  //   description: "Minimalist design with warm, understated luxury.",
  //   images: SHARED_IMAGES2,
  // },
];

const ProjectSection = ({ project }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 90%", "end 10%"],
  });

  const smoothProg = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
    mass: 0.25,
  });

  const imgY = useTransform(smoothProg, [0, 1], ["-25px", "25px"]);

  const handleDotClick = (index) => {
    if (index === activeIndex) return;
    setIsFading(true);
    setTimeout(() => {
      setActiveIndex(index);
      setIsFading(false);
    }, 140);
  };

  return (
    <Box
      ref={sectionRef}
      sx={{
        py: { xs: 5, sm: 7, md: 9 },
        px: { xs: 2.5, sm: 5, md: 8, lg: 14 },
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Grid
        container
        spacing={{ xs: 4, sm: 5, md: 7 }}
        alignItems="center"
        justifyContent="center"
        sx={{
          maxWidth: "1200px",
          width: "100%",
          flexDirection: { xs: "column", sm: "column", md: "row" },
        }}
      >
        {/* LEFT TEXT */}
        <Grid item xs={12} md={6}>
          <Box sx={{ textAlign: { xs: "center", md: "left" } }}>
            <Typography
              sx={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 600,
                color: "#b1976b",
                mb: 1,
                fontSize: {
                  xs: "1.7rem",
                  sm: "2rem",
                  md: "2.5rem",
                  lg: "2.8rem",
                },
              }}
            >
              {project.title}
            </Typography>

            <Typography
              sx={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 600,
                mb: 2,
                color: "#000",
                letterSpacing: 1,
                fontSize: { xs: "0.8rem", sm: "0.9rem", md: "1rem" },
              }}
            >
              {project.location?.toUpperCase?.()}
            </Typography>

            <Typography
              sx={{
                fontFamily: "'Poppins', sans-serif",
                color: "#555",
                lineHeight: 1.7,
                mb: 4,
                maxWidth: { xs: "100%", sm: 540, md: 440 },
                mx: { xs: "auto", md: 0 },
                fontSize: { xs: "0.9rem", sm: "1rem" },
              }}
            >
              {project.description}
            </Typography>

            <Button
              variant="outlined"
              sx={{
                borderColor: "#b1976b",
                color: "#b1976b",
                fontFamily: "'Poppins', sans-serif",
                px: { xs: 3, sm: 4 },
                py: { xs: 1, sm: 1.1 },
                borderWidth: "1.5px",
                "&:hover": {
                  backgroundColor: "#b1976b",
                  color: "#fff",
                  borderColor: "#b1976b",
                },
              }}
            >
              EXPLORE PROJECT
            </Button>
          </Box>
        </Grid>

        {/* RIGHT IMAGE + DOTS */}
        <Grid
          item
          xs={12}
          md={6}
          sx={{
            // force a real gap on desktop for EVERY project
            pl: { md: 4, lg: 5 },
            display: "flex",
            justifyContent: { xs: "center", md: "flex-start" },
          }}
        >
          <Box
            sx={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: { xs: "center", md: "flex-start" },
              // important: prevent the image from collapsing if text gets wide
              minWidth: { md: 420, lg: 460 },
              width: { xs: "100%", sm: "92%", md: "auto" },
            }}
          >
            {/* IMAGE FRAME */}
            <Box
              sx={{
                overflow: "hidden",
                position: "relative",
                borderRadius: "12px",
                width: {
                  xs: "100%",
                  sm: "92%",
                  md: 440,
                  lg: 500,
                },
                height: {
                  xs: 230,
                  sm: 300,
                  md: 330,
                  lg: 380,
                },
                boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
                backgroundColor: "#ddd",
              }}
            >
              <motion.img
                src={project.images[activeIndex]}
                alt={project.title}
                style={{
                  y: imgY,
                  width: "100%",
                  height: "150%",
                  objectFit: "cover",
                  opacity: isFading ? 0.4 : 1,
                  transition: "opacity 0.25s ease-out",
                  willChange: "transform, opacity",
                  backfaceVisibility: "hidden",
                }}
              />
            </Box>

            {/* DOTS */}
            <Box
              sx={{
                display: "flex",
                justifyContent: { xs: "center", md: "flex-start" },
                mt: 2,
                gap: 1.5,
                width: {
                  xs: "100%",
                  sm: "92%",
                  md: 440,
                  lg: 500,
                },
              }}
            >
              {project.images.map((_, index) => (
                <IconButton
                  key={index}
                  onClick={() => handleDotClick(index)}
                  size="small"
                  sx={{
                    color:
                      index === activeIndex ? "#b1976b" : "rgba(0,0,0,0.3)",
                    transition: "color 0.3s ease",
                  }}
                >
                  <CircleIcon sx={{ fontSize: 10 }} />
                </IconButton>
              ))}
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

const Projects = () => {
  return (
    <Box sx={{ backgroundColor: "#fff", width: "100%" }}>
      <Container maxWidth="xl" disableGutters>
        {projectsData.map((proj, idx) => (
          <ProjectSection key={idx} project={proj} />
        ))}
      </Container>
    </Box>
  );
};

export default Projects;
