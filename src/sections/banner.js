/** @jsxRuntime classic */
/** @jsx jsx */
import { jsx } from "theme-ui";
import { Container, Box, Heading, Text, Button } from "theme-ui";

import bg2 from "assets/bg2.png";
import BannerMockup from "assets/BannerMockup.png";

import { TypeAnimation } from "react-type-animation";

import Image from "next/image";

export default function Banner() {
  return (
    <section sx={styles.banner} id="home">
      <Container sx={styles.banner.container}>
        <Box sx={styles.banner.top}>
          {/* HEADING AND TEXTS */}
          <Box sx={styles.banner.contentBox}>
            <Heading as="h1" variant="heroPrimary">
              <span>The Ultimate </span>
              <span
                style={{
                  color: "#1A73E8",
                  // whiteSpace: "pre-wrap",
                }}
              >
                POS System{" "}
              </span>
              <span> For Your Business.</span>
            </Heading>
            <Heading
              //as="h3"
              variant="title"
              sx={{
                marginTop: "-10px",
                fontWeight: "bold",
                color: "#1A73E8",
                //fontSize: "72px",
                backgroundImage:
                  "-webkit-linear-gradient(rgb(26, 115, 232), rgb(26, 115, 232))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              <TypeAnimation
                sequence={[
                  // Same substring at the start will only be typed out once, initially
                  "Powered By Cloud Technology and Ai",
                  1000, // wait 1s before replacing "Mice" with "Hamsters"
                  "Reliable Offline Support",
                  1000,
                  "Real-Time Multi-Device Synchronization",
                  1000,
                  "Effortless Staff & Store Performance Monitoring",
                  1000,
                  "Get Your All-in-One Cloud-Powered AI POS Solution Today",
                  1000,
                ]}
                wrapper="span"
                speed={50}
                //style={{ fontSize: "2em", display: "inline-block" }}
                repeat={Infinity}
              />
            </Heading>
            <Text>
              Our powerful POS system streamlines operations, from sales
              management and inventory optimization to staff and store
              performance monitoring. Gain valuable insights and enhance
              customer satisfaction with our feature-rich solution.
            </Text>
            <a
              href="https://app.nomapos.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="primary">Get Started</Button>
            </a>
          </Box>
          {/* banner bg */}
          <Box sx={styles.banner.topImg}>
            <Image
              src={BannerMockup}
              alt="Banner Image"
              sizes="100px"
              width={100}
              height={100}
              style={{ objectFit: "contain", width: "100%", height: "100%" }}
              priority
              //fill
              unoptimized
            />
          </Box>
        </Box>

        {/* <Box>
          <Image
            src={bg2}
            alt="Banner Image"
            sizes="100px"
            width={100}
            height={100}
            style={{ objectFit: "contain", width: "100%", height: "600px" }}
            priority
            //fill
            unoptimized
          />
        </Box> */}
      </Container>
    </section>
  );
}

const styles = {
  banner: {
    // pt: "100px",
    position: "relative",
    zIndex: 2,
    // background: 'linear-gradient(to bottom right, red 40%, blue 60%)',

    container: {
      width: "100%",
      minHeight: "inherit",
      display: "flex",
      flexDirection: "column",
      justifyContent: "flex-start",
    },
    top: {
      pt: "100px",
      px: ["5px", "5px", "5px", "50px"],
      width: "100%",
      display: "flex",
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-between",
      alignItems: "flex-start",
      background: `
      linear-gradient(to left, rgb(255, 228, 230), rgb(204, 251, 241)) 50% 0,
      linear-gradient(to right, rgb(59, 130, 246), rgb(37, 99, 235)) 50% 0`,
    },
    contentBox: {
      flex: 1,
      maxWidth: " 100vw",
      "@media (max-width: 900px)": {
        flexBasis: "100vw",
        maxWidth: "none",
      },
      zIndex: "1",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      gap: "1",
    },
    topImg: {
      flex: 1,
      position: "relative",
      maxWidth: " 100vw",
      "@media (max-width: 900px)": {
        flexBasis: "100vw",
        maxWidth: "none",
      },
    },
    imageBox: {
      justifyContent: "center",
      textAlign: "center",
      display: "inline-flex",
      mb: [0, null, -6, null, null, "-40px", null, -3],
      img: {
        position: "relative",
        height: [245, "auto"],
      },
    },
  },
};
