"use client";

import { useState } from "react";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import {
  Box,
  Button,
  Container,
  Drawer,
  Divider,
  IconButton,
  Link,
  List,
  ListItemButton,
  Typography
} from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";
import Image from "next/image";

// Temporary Holder for navigation items, can be replaced with dynamic data in the future
const navItems = ["Destinations", "Hotels", "Flights", "Bookings"];

/**
 * Material UI styling is used in this component.
 */

/* TODO: Mention Decore style issues on larger and smaller screens, should be a blob with image or light animation otherwise scale will be affected.*/

const styles: Record<string, SxProps<Theme>> = {
  section: {
    minHeight: "100dvh",
    position: "relative",
    isolation: "isolate",
    overflow: "hidden"
  },
  // Large decore shape belongs to the section background so it visually starts behind nav.
  sectionDecore: {
    position: "absolute",
    top: { xs: -176, md: -250, lg: -272, xl: -300 },
    right: { xs: -160, md: -84, lg: -42, xl: 6 },
    width: { xs: 470, md: 740, lg: 790, xl: 840 },
    height: { xs: 500, md: 780, lg: 830, xl: 880 },
    backgroundImage: "url('/images/decore.png')",
    backgroundRepeat: "no-repeat",
    backgroundSize: "contain",
    zIndex: 0,
    pointerEvents: "none"
  },
  container: {
    px: { xs: 3, sm: 4, md: 5 },
    py: { xs: 3, md: 4 },
    position: "relative",
    zIndex: 2
  },
  nav: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    mb: { xs: 5, md: 8 },
    gap: 2,
    flexWrap: "wrap",
    position: "relative",
    zIndex: 3
  },
  navDesktopLinks: {
    display: { xs: "none", md: "flex" },
    alignItems: "center",
    gap: { md: 4.5, lg: 5.25 },
    flexWrap: "wrap"
  },
  navMobileBar: {
    display: { xs: "flex", md: "none" },
    alignItems: "center",
    gap: 1.25
  },
  navMobileMenuButton: {
    border: "1px solid rgba(24, 30, 75, 0.22)",
    color: "text.primary",
    width: 42,
    height: 42,
    borderRadius: 2
  },
  navDrawerPaper: {
    width: "min(86vw, 340px)",
    p: 2,
    pt: 2.5
  },
  navDrawerList: {
    display: "grid",
    gap: 0.5,
    mt: 1
  },
  navDrawerLinkButton: {
    borderRadius: 2,
    py: 1.1,
    px: 1.25,
    color: "text.primary",
    fontWeight: 600,
    fontSize: "1rem"
  },
  navDrawerActions: {
    display: "flex",
    alignItems: "center",
    gap: 1,
    mt: 2,
    flexWrap: "wrap"
  },
  navLinks: {
    display: "flex",
    alignItems: "center",
    gap: { xs: 2, md: 4.5 },
    flexWrap: "wrap"
  },
  navLinkItem: {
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
  },
  navLoginLink: {
    fontSize: "1.06rem",
    fontWeight: 600,
    color: "text.primary",
    "&:hover": { color: "secondary.main" }
  },
  navSignUpButton: {
    borderColor: "#3e4554",
    color: "#3e4554",
    px: 2.8,
    py: 0.95,
    borderRadius: "8px",
    "&:hover": { borderColor: "#000", backgroundColor: "rgba(0,0,0,0.03)" },
    "&:focus-visible": { outline: "3px solid rgba(62, 69, 84, 0.28)" }
  },
  navLanguageButton: {
    color: "text.primary",
    minWidth: "unset",
    px: 0.5,
    fontSize: "1.06rem"
  },
  heroGrid: {
    display: "grid",
    gridTemplateColumns: { xs: "1fr", lg: "0.92fr 1.08fr" },
    alignItems: { xs: "start", lg: "center" },
    gap: { xs: 4, lg: 1 },
    position: "relative",
    zIndex: 2
  },
  leftColumn: {
    order: { xs: 2, lg: 1 },
    pr: { xs: 0, lg: 4 },
    pt: { xs: 1, md: 2 },
    position: "relative",
    zIndex: 2
  },
  eyebrow: {
    fontFamily: "var(--font-body), sans-serif",
    color: "secondary.main",
    fontWeight: 700,
    letterSpacing: 0,
    fontSize: { xs: "0.95rem", sm: "1.06rem", md: "1.125rem", lg: "1.25rem" },
    lineHeight: 1,
    mb: { xs: 1.5, md: 2 },
    textTransform: "uppercase"
  },
  headingWrap: {
    position: "relative",
    maxWidth: { xs: "100%", sm: "11.2ch", md: "11.8ch", lg: 560 },
    mb: { xs: 2, md: 3 }
  },
  heading: {
    fontFamily: "var(--font-display), serif",
    fontWeight: 700,
    color: "#181E4B",
    letterSpacing: "-0.04em",
    fontSize: { xs: "3rem", sm: "4rem", md: "4.35rem", lg: "5.25rem" },
    lineHeight: { xs: 1.05, sm: 1.05, md: "76px", lg: "89px" },
    position: "relative",
    zIndex: 2
  },
  headingLine: {
    display: "block",
    whiteSpace: { xs: "normal", sm: "nowrap" }
  },
  enjoyWord: {
    display: "inline-block",
    position: "relative",
    zIndex: 2
  },
  // PNG underline aligns under the "enjoy" word, matching the design asset.
  enjoyUnderline: {
    position: "absolute",
    left: { xs: "-4%", sm: "-8%", md: "-10%" },
    bottom: { xs: "4%", sm: "3%", md: "5%" },
    width: { xs: 128, sm: 176, md: 260, lg: 385 },
    zIndex: -1,
    pointerEvents: "none",
    userSelect: "none"
  },
  bodyText: {
    fontFamily: "var(--font-body), sans-serif",
    color: "text.secondary",
    maxWidth: { xs: "40ch", md: "45ch", lg: "45ch", xl: "45ch" },
    fontSize: { xs: "0.98rem", md: "1rem" },
    fontWeight: 400,
    lineHeight: { xs: "1.8", md: "30px" },
    letterSpacing: 0,
    mb: 4
  },
  ctaRow: {
    display: "flex",
    alignItems: "center",
    gap: { xs: 2, md: 5 },
    flexWrap: "wrap"
  },
  primaryCtaButton: {
    fontFamily: "Google Sans, Product Sans, var(--font-body), sans-serif",
    fontWeight: 500,
    lineHeight: 1,
    letterSpacing: 0,
    textAlign: "center",
    backgroundColor: "primary.main",
    color: "#fff",
    minWidth: { xs: 154, md: 170 },
    minHeight: { xs: 52, md: 60 },
    px: { xs: 3.2, md: 3.8 },
    py: { xs: 1.2, md: 1.65 },
    borderRadius: "11px",
    fontSize: { xs: "1.02rem", md: "1.125rem" },
    boxShadow: "0 14px 26px rgba(241,165,1,0.35)",
    "&:hover": { backgroundColor: "#dc9700" },
    "&:active": { transform: "translateY(1px)" }
  },
  playDemoGroup: {
    display: "flex",
    alignItems: "center",
    gap: { xs: 1, md: 1.5 }
  },
  playDemoButton: {
    width: 56,
    height: 56,
    backgroundColor: "secondary.main",
    color: "#fff",
    boxShadow: "0 14px 22px rgba(223,105,81,0.32)",
    "&::before": {
      content: '\"\"',
      borderStyle: "solid",
      borderWidth: "8px 0 8px 12px",
      borderColor: "transparent transparent transparent #fff",
      marginLeft: "4px"
    },
    "&:hover": { backgroundColor: "#c65540" },
    "&:active": { transform: "scale(0.98)" }
  },
  playDemoLabel: {
    color: "text.secondary",
    fontWeight: 500,
    fontSize: "1.17rem",
    ml: 1
  },
  rightColumn: {
    order: { xs: 1, lg: 2 },
    position: "relative",
    minHeight: { xs: "unset", lg: 760, xl: 820 },
    mt: { xs: 1, lg: -8, xl: -10 },
    ml: { xs: 0, lg: -10, xl: -14 },
    overflow: { xs: "hidden", lg: "visible" },
    zIndex: 1
  },
  travelerWrap: {
    position: { xs: "relative", lg: "absolute" },
    inset: { lg: 0 },
    display: "flex",
    alignItems: { xs: "center", lg: "flex-end" },
    justifyContent: { xs: "center", lg: "flex-end" }
  },
  // Desktop design requires the hero traveler to sit at 845.9px height.
  travelerImageFrame: {
    position: "relative",
    width: { xs: "min(78vw, 360px)", sm: "min(74vw, 430px)", md: "min(68vw, 520px)", lg: 775, xl: 820 },
    height: { xs: "min(84vw, 360px)", sm: 430, md: 520, lg: "845.9px", xl: "845.9px" }
  }
};

export default function Hero() {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  const openMobileNav = () => setIsMobileNavOpen(true);
  const closeMobileNav = () => setIsMobileNavOpen(false);

  return (
    <Box component="section" sx={styles.section}>
      <Box aria-hidden="true" sx={styles.sectionDecore} />
      <Container maxWidth="xl" sx={styles.container}>
        <Box component="nav" sx={styles.nav} aria-label="Main navigation">
          <Box sx={styles.navMobileBar}>
            <IconButton aria-label="Open navigation menu" sx={styles.navMobileMenuButton} onClick={openMobileNav}>
              <MenuRoundedIcon />
            </IconButton>
            <Link href="#" aria-label="Jadoo homepage" sx={{ display: "inline-flex" }}>
              <Image src="/images/logo.svg" alt="Jadoo" width={115} height={34} priority />
            </Link>
          </Box>

          <Link href="#" aria-label="Jadoo homepage" sx={{ display: { xs: "none", md: "inline-flex" } }}>
            <Image src="/images/logo.svg" alt="Jadoo" width={115} height={34} priority />
          </Link>

          <Box sx={styles.navDesktopLinks}>
            {navItems.map((item) => (
              <Link key={item} href="#" sx={styles.navLinkItem}>
                {item}
              </Link>
            ))}

            <Link href="#" sx={styles.navLoginLink}>
              Login
            </Link>

            <Button variant="outlined" href="#" sx={styles.navSignUpButton}>
              Sign up
            </Button>

            <Button href="#" endIcon={<KeyboardArrowDownRoundedIcon />} sx={styles.navLanguageButton}>
              EN
            </Button>
          </Box>
        </Box>

        <Drawer
          anchor="right"
          open={isMobileNavOpen}
          onClose={closeMobileNav}
          slotProps={{ paper: { sx: styles.navDrawerPaper } }}
        >
          <Link href="#" aria-label="Jadoo homepage" sx={{ display: "inline-flex", ml: 1 }} onClick={closeMobileNav}>
            <Image src="/images/logo.svg" alt="Jadoo" width={115} height={34} />
          </Link>
          <Divider sx={{ my: 1.5 }} />
          <List sx={styles.navDrawerList}>
            {navItems.map((item) => (
              <ListItemButton key={item} component="a" href="#" sx={styles.navDrawerLinkButton} onClick={closeMobileNav}>
                {item}
              </ListItemButton>
            ))}
            <ListItemButton component="a" href="#" sx={styles.navDrawerLinkButton} onClick={closeMobileNav}>
              Login
            </ListItemButton>
          </List>
          <Box sx={styles.navDrawerActions}>
            <Button variant="outlined" href="#" sx={styles.navSignUpButton} onClick={closeMobileNav}>
              Sign up
            </Button>
            <Button href="#" endIcon={<KeyboardArrowDownRoundedIcon />} sx={styles.navLanguageButton} onClick={closeMobileNav}>
              EN
            </Button>
          </Box>
        </Drawer>

        <Box sx={styles.heroGrid}>
          <Box sx={styles.leftColumn}>
            <Typography sx={styles.eyebrow}>
              Best destinations around the world
            </Typography>

            <Box sx={styles.headingWrap}>
              <Typography component="h1" variant="h1" sx={styles.heading}>
                <Box component="span" sx={styles.headingLine}>
                  Travel,{" "}
                  <Box component="span" sx={styles.enjoyWord}>
                    enjoy
                    <Box component="span" aria-hidden="true" sx={styles.enjoyUnderline}>
                      <Image
                        src="/images/decore-underline.png"
                        alt=""
                        width={385}
                        height={13}
                        sizes="(max-width: 600px) 128px, (max-width: 900px) 176px, (max-width: 1200px) 260px, 385px"
                        style={{ width: "100%", height: "auto", display: "block" }}
                      />
                    </Box>
                  </Box>
                </Box>
                <Box component="span" sx={styles.headingLine}>
                  and live a new
                </Box>
                <Box component="span" sx={styles.headingLine}>
                  and full life
                </Box>
              </Typography>
            </Box>

            <Typography sx={styles.bodyText}>
              Built Wicket longer admire do barton vanity itself do in it. Preferred to sportsmen it engrossed
              listening. Park gate sell they west hard for the.
            </Typography>

            <Box sx={styles.ctaRow}>
              <Button variant="contained" href="#" sx={styles.primaryCtaButton}>
                Find out more
              </Button>

              <Box sx={styles.playDemoGroup}>
                <IconButton aria-label="Play demo" sx={styles.playDemoButton} />
                <Link href="#" sx={styles.playDemoLabel}>
                Play Demo
              </Link>
              </Box>
            </Box>
          </Box>

          <Box sx={styles.rightColumn}>
            <Box sx={styles.travelerWrap}>
              <Box sx={styles.travelerImageFrame}>
                <Image
                  src="/images/traveler.png"
                  alt="Traveler with luggage"
                  width={846}
                  height={764}
                  priority
                  sizes="(max-width: 600px) 94vw, (max-width: 900px) 88vw, (max-width: 1200px) 82vw, (max-width: 1600px) 775px, 820px"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                    transform: "translate(1%, 0.6%)"
                  }}
                />
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
