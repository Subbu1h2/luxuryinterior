import React from "react";
import { Box, Typography } from "@mui/material";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import DesignServicesOutlinedIcon from "@mui/icons-material/DesignServicesOutlined";
import HomeWorkOutlinedIcon from "@mui/icons-material/HomeWorkOutlined";
import VpnKeyOutlinedIcon from "@mui/icons-material/VpnKeyOutlined";

const steps = [
  {
    id: "01.",
    title: "BRIEFING",
    description:
      "We begin with an exhaustive questionnaire to fully understand the client’s needs and expectations. The most important of all steps.",
    Icon: DescriptionOutlinedIcon,
  },
  {
    id: "02.",
    title: "DESIGN",
    description:
      "Translating the brief into the blueprint of what is to come. From moodboards to models, we design every last detail.",
    Icon: DesignServicesOutlinedIcon,
  },
  {
    id: "03.",
    title: "EXECUTION",
    description:
      "Bringing our designs to life by building it from the ground up. As we only take on end-to-end projects, everything from structural design to decor is executed in this phase.",
    Icon: HomeWorkOutlinedIcon,
  },
  {
    id: "04.",
    title: "HANDOVER",
    description:
      "The most anticipated moment, where we hand our clients the keys to their new space, all ready to move in.",
    Icon: VpnKeyOutlinedIcon,
  },
];

const OurProcess = () => {
  return (
    <Box
      sx={{
        py: { xs: 8, md: 12 },
        px: { xs: 2, md: 8 },
        bgcolor: "#ffffff",
        textAlign: "center",
      }}
    >
      {/* Top big heading */}
      {/* <Typography
        variant="h3"
        sx={{
          fontFamily: "serif",
          fontWeight: 500,
          color: "#c2a76b",
          mb: 4,
          fontSize: { xs: "1.9rem", md: "2.6rem" },
        }}
      >
        Over 200,000 sq ft of premium commercial and
        <br />
        residential spaces in execution globally
      </Typography> */}

      {/* Subheading */}
      <Typography
        variant="h4"
        sx={{
          fontFamily: "serif",
          fontWeight: 500,
          color: "#c2a76b",
          mb: { xs: 6, md: 8 },
          fontSize: { xs: "1.7rem", md: "2.1rem" },
        }}
      >
        Our Process
      </Typography>

      {/* Icons row */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: { xs: 4, md: 10 },
          mb: { xs: 4, md: 6 },
          flexWrap: "wrap",
        }}
      >
        {steps.map(({ id, Icon }) => (
          <Icon
            key={id}
            sx={{
              fontSize: { xs: 48, md: 64 },
              color: "#c2a76b",
            }}
          />
        ))}
      </Box>

      {/* Steps row with borders */}
      <Box
        sx={{
          mt: { xs: 2, md: 4 },
          borderTop: "1px solid #e1d5b5",
          borderBottom: "1px solid #e1d5b5",
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(4, 1fr)" },
        }}
      >
        {steps.map((step, index) => (
          <Box
            key={step.id}
            sx={{
              textAlign: "left",
              px: { xs: 2, md: 4 },
              py: { xs: 4, md: 5 },
              borderRight:
                index !== steps.length - 1
                  ? { xs: "none", md: "1px solid #e1d5b5" }
                  : "none",
            }}
          >
            {/* Number in circle */}
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                border: "1px solid #c2a76b",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.8rem",
                color: "#c2a76b",
                mb: 2,
                fontFamily: "serif",
              }}
            >
              {step.id}
            </Box>

            {/* Title */}
            <Typography
              variant="subtitle1"
              sx={{
                fontFamily: "serif",
                fontWeight: 600,
                letterSpacing: 2,
                color: "#c2a76b",
                textTransform: "uppercase",
                mb: 1,
              }}
            >
              {step.title}
            </Typography>

            {/* Description */}
            <Typography
              variant="body2"
              sx={{
                color: "#555",
                lineHeight: 1.6,
                maxWidth: 260,
              }}
            >
              {step.description}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default OurProcess;
