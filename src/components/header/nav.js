/** @jsxRuntime classic */
/** @jsx jsx */
import { jsx, Container, Flex, Button } from "theme-ui";
import { keyframes } from "@emotion/core";

import { Link } from "components/link";

import Logo from "components/logo";

import Logoblack from "assets/logo.png";

import { DrawerProvider } from "../../contexts/drawer/drawer.provider";
import MobileDrawer from "./mobile-drawer";

import { useRouter } from "next/navigation";

export default function Header({ className }) {
  const router = useRouter();
  const demoUrl = "https://demo-nomapos.vercel.app";
  return (
    <DrawerProvider>
      <header sx={styles.header} className={className} id="header">
        <Container sx={styles.container}>
          <Logo src={Logoblack} />

          <Flex as="nav" sx={styles.nav}>
            <Link
              activeClass="active"
              path="/"
              spy={true}
              smooth={true}
              offset={-70}
              duration={500}
              style={{
                textDecoration: "none",
              }}
            >
              Home
            </Link>
            <Link
              activeClass="active"
              path="/privacyPolicy"
              spy={true}
              smooth={true}
              offset={-70}
              duration={500}
              style={{
                textDecoration: "none",
              }}
            >
              Privacy Policy
            </Link>
            <Link
              activeClass="active"
              onClick={() => router.push("/refundPolicy", { scroll: false })}
              to=""
              spy={true}
              smooth={true}
              offset={-70}
              duration={500}
              style={{
                textDecoration: "none",
              }}
            >
              Refund Policy
            </Link>
            <Link
              activeClass="active"
              path="/termsAndConditions"
              spy={true}
              smooth={true}
              offset={-70}
              duration={500}
              style={{
                textDecoration: "none",
              }}
            >
              Terms And Conditions
            </Link>
          </Flex>
          <a href={demoUrl} target="_blank" rel="noopener noreferrer">
            <Button
              className="donate__btn"
              variant="primary"
              aria-label="Get Started"
            >
              Try Our Free Demo
            </Button>
          </a>
          <MobileDrawer />
        </Container>
      </header>
    </DrawerProvider>
  );
}

const positionAnim = keyframes`
  from {
    position: fixed;
    opacity: 1;
  }

  to {
    position: absolute;
    opacity: 1;
    transition: all 0.4s ease;
  }
`;

const styles = {
  header: {
    color: "text",
    fontWeight: "body",
    py: 4,
    width: "100%",
    position: "absolute",
    top: 0,
    left: 0,
    backgroundColor: "transparent",
    transition: "all 0.4s ease",
    animation: `${positionAnim} 0.4s ease`,
    ".donate__btn": {
      flexShrink: 0,
      mr: [15, 20, null, null, 0],
      ml: ["auto", null, null, null, 0],
    },
    "&.sticky": {
      position: "fixed",
      backgroundColor: "background",
      color: "#000000",
      boxShadow: "0 1px 2px rgba(0, 0, 0, 0.06)",
      py: 3,
      "nev > a": {
        color: "text",
      },
    },
  },
  container: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    px: ["5px", "5px", "5px", "50px"],
  },
  nav: {
    mx: "auto",
    display: "none",
    "@media screen and (min-width: 1024px)": {
      display: "block",
    },
    a: {
      fontSize: 2,
      fontWeight: "body",
      px: 5,
      cursor: "pointer",
      lineHeight: "1.2",
      transition: "all 0.15s",
      "&:hover": {
        color: "primary",
      },
      "&.active": {
        color: "primary",
      },
    },
  },
};
