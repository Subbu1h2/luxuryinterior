// src/pages/about.jsx
import React from "react";
import { Box, Typography, IconButton, Grid, Divider } from "@mui/material";
import { Instagram, LinkedIn, Email } from "@mui/icons-material";

const About = () => {
  return (
    <Box
      sx={{
        px: { xs: 4, md: 20 }, // horizontal padding
        py: { xs: 8, md: 10 }, // vertical padding
        bgcolor: "#fff",
      }}
    >
      {/* Top Section */}
      <Grid container spacing={6} alignItems="flex-start">
        {/* Left side - heading */}
        <Grid item xs={12} md={4}>
          <Typography
            variant="h3"
            sx={{
              fontFamily: "Playfair Display, serif",
              color: "#b89b6c",
              fontWeight: 600,
              fontSize: { xs: "2rem", md: "2.8rem" },
              lineHeight: 1.3,
            }}
          >
            About ARC Studioz
          </Typography>
        </Grid>

        {/* Right side - content */}
        <Grid item xs={12} md={8}>
          <Typography
            variant="body1"
            sx={{
              fontFamily: "Montserrat, sans-serif",
              color: "#333",
              lineHeight: 1.9,
              fontSize: "1rem",
              mb: 3,
            }}
          >
            At ARC Studioz, we don’t just design spaces— we engineer
            experiences, craft environments that inspire, and build foundations
            that endure.
          </Typography>

          <Typography
            variant="body1"
            sx={{
              fontFamily: "Montserrat, sans-serif",
              color: "#333",
              lineHeight: 1.9,
              fontSize: "1rem",
            }}
          >
            At ARC Studioz, every project begins with a story one shaped by
            thoughtful design, precise engineering, and a commitment to
            craftsmanship that defines who we are. As a contemporary
            design-and-build firm, we offer a cohesive spectrum of services
            across Architecture, Interior Design and Contracting. Ensuring that
            every space we create is a seamless integration of form and
            function.
           
          </Typography>
           <br />
          <Typography
            variant="body1"
            sx={{
              fontFamily: "Montserrat, sans-serif",
              color: "#333",
              lineHeight: 1.9,
              fontSize: "1rem",
            }}
          >
            Our unified approach is our biggest strength. By bringing design and
            execution under one roof, we eliminate the disconnect that often
            exists between planning and construction. This allows us to preserve
            design intent, maintain transparency, and deliver spaces that are
            completed on time, on budget, and without compromise. From spatial
            analysis to the final finish, our attention to detail ensures that
            each project whether a bespoke residence or a dynamic commercial
            environment carries the unmistakable ARC Studioz signature.
            <br />
          </Typography>
           <br />
          <Typography
            variant="body1"
            sx={{
              fontFamily: "Montserrat, sans-serif",
              color: "#333",
              lineHeight: 1.9,
              fontSize: "1rem",
            }}
          >
            We are a true one-stop solution for all interior and architectural
            needs, including electrical, Lighting, Plumbing, HVAC & CCTV. Every
            element is managed with precision, allowing our clients to
            experience a smooth, cohesive journey from concept to completion.
          </Typography>
        </Grid>
      </Grid>

        
      <Grid
        container
        spacing={8}
        sx={{
          mt: { xs: 8, md: 12 },
        }}
      >
        {/* 10 years */}
        <Grid item xs={12} md={3}>
          <Typography
            sx={{
              fontFamily: "Playfair Display, serif",
              fontSize: "1.9rem",
              color: "#b89b6c",
              fontWeight: 600,
              lineHeight: 1.3,
            }}
          >
            10 years <br /> experience
          </Typography>
          <Typography
            sx={{
              fontFamily: "Montserrat, sans-serif",
              color: "#444",
              mt: 1,
              fontSize: "0.95rem",
            }}
          >
            Estd. in 2014
          </Typography>
          <Divider sx={{ mt: 3, borderColor: "#d6c3a3" }} />
        </Grid>

        {/* 350000 sqft */}
        <Grid item xs={12} md={3}>
          <Typography
            sx={{
              fontFamily: "Playfair Display, serif",
              fontSize: "1.9rem",
              color: "#b89b6c",
              fontWeight: 600,
              lineHeight: 1.3,
            }}
          >
            350,000 <br /> sqft
          </Typography>
          <Typography
            sx={{
              fontFamily: "Montserrat, sans-serif",
              color: "#444",
              mt: 1,
              fontSize: "0.95rem",
            }}
          >
            currently under construction
          </Typography>
          <Divider sx={{ mt: 3, borderColor: "#d6c3a3" }} />
        </Grid>

        {/* 35 team members */}
        <Grid item xs={12} md={3}>
          <Typography
            sx={{
              fontFamily: "Playfair Display, serif",
              fontSize: "1.9rem",
              color: "#b89b6c",
              fontWeight: 600,
              lineHeight: 1.3,
            }}
          >
            35 team <br /> members
          </Typography>
          <Typography
            sx={{
              fontFamily: "Montserrat, sans-serif",
              color: "#444",
              mt: 1,
              fontSize: "0.95rem",
            }}
          >
            and growing
          </Typography>
          <Divider sx={{ mt: 3, borderColor: "#d6c3a3" }} />
        </Grid>

        {/* 100 projects */}
        <Grid item xs={12} md={3}>
          <Typography
            sx={{
              fontFamily: "Playfair Display, serif",
              fontSize: "1.9rem",
              color: "#b89b6c",
              fontWeight: 600,
              lineHeight: 1.3,
            }}
          >
            100 <br /> projects
          </Typography>
          <Typography
            sx={{
              fontFamily: "Montserrat, sans-serif",
              color: "#444",
              mt: 1,
              fontSize: "0.95rem",
            }}
          >
            completed successfully
          </Typography>
          <Divider sx={{ mt: 3, borderColor: "#d6c3a3" }} />
        </Grid>
      </Grid>

     

      <Box sx={{ mt: 12 }}>
        <Grid
          container
          spacing={6}
          alignItems="flex-start"
          justifyContent="center"
        >
          {/* ==== LEFT SIDE: Name + Role + Icons ==== */}
          <Grid
            item
            xs={12}
            md={4}
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-start",
              alignItems: { xs: "center", md: "flex-start" },
              textAlign: { xs: "center", md: "left" },
            }}
          >
            <Typography
              variant="h3"
              sx={{
                fontFamily: "serif",
                fontWeight: "bold",
                color: "#b19774",
              }}
            >
              Sarah Sham
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{ mt: 1, mb: 3, letterSpacing: 1 }}
            >
              PRINCIPAL DESIGNER
            </Typography>

            {/* Social Icons */}
            <Box sx={{ display: "flex", gap: 2 }}>
              <IconButton>
                <Instagram sx={{ color: "#b19774" }} />
              </IconButton>
              <IconButton>
                <LinkedIn sx={{ color: "#b19774" }} />
              </IconButton>
              <IconButton>
                <Email sx={{ color: "#b19774" }} />
              </IconButton>
            </Box>
          </Grid>

          {/* ==== RIGHT SIDE: Image + Description ==== */}
          <Grid item xs={12} md={8}>
            <Box
              component="img"
              src="https://www.essajeesatelier.com/wp-content/uploads/2023/04/Sarah-Sham.jpg" // Replace with actual image path
              alt="Sarah Sham"
              sx={{
                width: "100%",
                borderRadius: "12px",
                mb: 4,
                objectFit: "cover",
              }}
            />

            <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
              Sarah Sham is the Principal Designer of the Mumbai-based interior
              design firm Essajees Atelier.
              <br />
              <br />
              Sarah founded Essajees Atelier in 2014 as an extension of her
              family’s 130-year-old antique and furniture dealership in the
              city’s heritage district of Colaba. Essajees Atelier is Sarah’s
              endeavour to bring this legacy into the 21st century in a manner
              that marries the functional with the beautiful.
              <br />
              <br />
              In doing so, she has been careful not to develop a "signature
              style". This means that every project is a blank canvas, waiting
              for new ideas to populate it! In the 11 years since it was
              launched, Essajees Atelier has managed over 450,000 sq. ft. of
              construction across 18 cities, with 130+ projects and a team of 55
              design experts.
              <br />
              <br />
              In 2020, Sarah also mobilised the Essajees Atelier social media
              handle to create an online community for interior designers across
              India — connecting hundreds of professionals for resources,
              advice, and shared learning.
            </Typography>
          </Grid>
        </Grid>
      </Box>
      
    </Box>
  );
};

export default About;
