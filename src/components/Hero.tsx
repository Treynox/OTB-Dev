"use client";

import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import {
  Box,
  Button,
  Container,
  IconButton,
  Link,
  Typography
} from "@mui/material";
import Image from "next/image";

// Temporary Holder for navigation items, can be replaced with dynamic data in the future
const navItems = ["Destinations", "Hotels", "Flights", "Bookings"];

export default function Hero() {
  return (
    <Box component="section" sx={{ minHeight: "100dvh", position: "relative", overflow: "hidden" }}>
      <Container maxWidth="xl" sx={{ px: { xs: 3, sm: 4, md: 5 }, py: { xs: 3, md: 4 } }}>
        <Box
          component="nav"
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: { xs: 5, md: 8 },
            gap: 2,
            flexWrap: "wrap"
          }}
          aria-label="Main navigation"
        >
          <Link href="#" aria-label="Jadoo homepage" sx={{ display: "inline-flex" }}>
            <Image src="/images/logo.svg" alt="Jadoo" width={115} height={34} priority />
          </Link>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: { xs: 2, md: 4.5 },
              flexWrap: "wrap"
            }}
          >
            {navItems.map((item) => (
              <Link
                key={item}
                href="#"
                sx={{
                  fontSize: "1.06rem",
                  color: "text.primary",
                  fontWeight: 500,
                  transition: "color 160ms ease",
                  "&:hover": { color: "secondary.main" },
                  "&:focus-visible": {
                    outline: "3px solid rgba(223, 105, 81, 0.35)",
                    outlineOffset: 3,
                    borderRadius: 1
                  }
                }}
              >
                {item}
              </Link>
            ))}

            <Link
              href="#"
              sx={{
                fontSize: "1.06rem",
                fontWeight: 600,
                color: "text.primary",
                "&:hover": { color: "secondary.main" }
              }}
            >
              Login
            </Link>

            <Button
              variant="outlined"
              href="#"
              sx={{
                borderColor: "#3e4554",
                color: "#3e4554",
                px: 2.8,
                py: 0.95,
                borderRadius: "8px",
                "&:hover": { borderColor: "#000", backgroundColor: "rgba(0,0,0,0.03)" },
                "&:focus-visible": { outline: "3px solid rgba(62, 69, 84, 0.28)" }
              }}
            >
              Sign up
            </Button>

            <Button
              href="#"
              endIcon={<KeyboardArrowDownRoundedIcon />}
              sx={{ color: "text.primary", minWidth: "unset", px: 0.5, fontSize: "1.06rem" }}
            >
              EN
            </Button>
          </Box>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "1.02fr 0.98fr" },
            alignItems: { xs: "start", lg: "center" },
            gap: { xs: 4, lg: 2 },
            position: "relative"
          }}
        >
          <Box sx={{ pr: { xs: 0, lg: 5 }, pt: { xs: 1, md: 2 }, position: "relative", zIndex: 2 }}>
            <Typography
              sx={{
                color: "secondary.main",
                fontWeight: 800,
                letterSpacing: ".02em",
                fontSize: { xs: "0.95rem", md: "1.46rem" },
                mb: { xs: 1.5, md: 2 },
                textTransform: "uppercase"
              }}
            >
              Best destinations around the world
            </Typography>

            <Box sx={{ position: "relative", maxWidth: "12ch", mb: { xs: 2, md: 3 } }}>
              <Typography
                component="h1"
                variant="h1"
                sx={{
                  fontSize: { xs: "3rem", sm: "4.2rem", md: "5.25rem" },
                  position: "relative",
                  zIndex: 2
                }}
              >
                Travel, enjoy and live a new and full life
              </Typography>
              <Box
                aria-hidden="true"
                sx={{
                  position: "absolute",
                  left: { xs: "37%", md: "45%" },
                  bottom: { xs: "59%", md: "57%" },
                  width: { xs: 170, md: 255 },
                  height: { xs: 11, md: 14 },
                  borderRadius: 999,
                  background: "linear-gradient(90deg, #df6951 0%, #f37b5c 100%)",
                  opacity: 0.95,
                  zIndex: 1
                }}
              />
            </Box>

            <Typography
              sx={{
                color: "text.secondary",
                maxWidth: "43ch",
                fontSize: { xs: "1.02rem", md: "1.22rem" },
                lineHeight: 1.8,
                mb: 4
              }}
            >
              Built Wicket longer admire do barton vanity itself do in it. Preferred to sportsmen it engrossed
              listening. Park gate sell they west hard for the.
            </Typography>

            <Box sx={{ display: "flex", alignItems: "center", gap: 2, flexWrap: "wrap" }}>
              <Button
                variant="contained"
                href="#"
                sx={{
                  backgroundColor: "primary.main",
                  color: "#fff",
                  px: 4.2,
                  py: 1.65,
                  borderRadius: "11px",
                  fontSize: "1.16rem",
                  boxShadow: "0 14px 26px rgba(241,165,1,0.35)",
                  "&:hover": { backgroundColor: "#dc9700" },
                  "&:active": { transform: "translateY(1px)" }
                }}
              >
                Find out more
              </Button>

              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <IconButton
                  aria-label="Play demo"
                  sx={{
                    width: 56,
                    height: 56,
                    backgroundColor: "secondary.main",
                    color: "#fff",
                    boxShadow: "0 14px 22px rgba(223,105,81,0.32)",
                    "&::before": {
                      content: '""',
                      borderStyle: "solid",
                      borderWidth: "8px 0 8px 12px",
                      borderColor: "transparent transparent transparent #fff",
                      marginLeft: "4px"
                    },
                    "&:hover": { backgroundColor: "#c65540" },
                    "&:active": { transform: "scale(0.98)" }
                  }}
                />
                <Typography sx={{ color: "text.secondary", fontWeight: 500, fontSize: "1.17rem", ml: 1 }}>
                  Play Demo
                </Typography>
              </Box>
            </Box>
          </Box>

          <Box
            sx={{
              position: "relative",
              minHeight: { xs: 440, sm: 520, md: 620, lg: 760 },
              mt: { xs: 1, lg: -2 },
              zIndex: 1
            }}
          >
            <Box
              aria-hidden="true"
              sx={{
                position: "absolute",
                top: { xs: -90, md: -150 },
                right: { xs: -130, md: -185 },
                width: { xs: 400, md: 704 },
                height: { xs: 412, md: 724 },
                backgroundImage: "url('/images/decore.png')",
                backgroundRepeat: "no-repeat",
                backgroundSize: "contain",
                zIndex: -1
              }}
            />
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: { xs: "center", lg: "flex-start" },
                justifyContent: { xs: "center", lg: "flex-end" }
              }}
            >
              <Image
                src="/images/traveler.png"
                alt="Traveler with luggage"
                width={846}
                height={764}
                priority
                sizes="(max-width: 600px) 95vw, (max-width: 1200px) 52vw, 846px"
                style={{
                  width: "clamp(320px, 55vw, 846px)",
                  height: "auto",
                  transform: "translateX(2%)"
                }}
              />
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
