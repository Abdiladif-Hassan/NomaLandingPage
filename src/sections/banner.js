/** @jsxRuntime classic */
/** @jsx jsx */
import { jsx } from "theme-ui";
import { Container, Box, Heading, Text, Button } from "theme-ui";
// import Mockups from "assets/mockups.png"
import Swiper from "components/swiper";
import bg2 from "assets/bg2.png";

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
                  "-webkit-linear-gradient(rgb(216, 27, 96), rgb(26, 115, 232))",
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
            <Button variant="primary">Get Started</Button>
          </Box>
          {/* banner bg */}
          <Box sx={styles.banner.topImg}>
            <Image
              src={bg2}
              alt="Banner Image"
              sizes="100%"
              width={100}
              height={100}
              style={{ objectFit: "contain", width: "100%", height: "100%" }}
              priority
              //fill
            />
          </Box>
        </Box>
        <Swiper />
      </Container>
    </section>
  );
}

const styles = {
  banner: {
    //backgroundColor: "green",
    //pt: ["100px", "105px", "115px", "140px", null, null, "180px", "215px"],
    pt: "100px",
    //pb: [2, null, 0, null, 2, 0, null, 5],
    position: "relative",

    zIndex: 2,
    // "&::before": {
    //   position: "absolute",
    //   content: '""',
    //   bottom: 6,
    //   left: 0,
    //   height: "100%",
    //   width: "100%",
    //   zIndex: -1,
    //   backgroundImage: `url(${ShapeLeft})`,
    //   backgroundRepeat: `no-repeat`,
    //   backgroundPosition: "bottom left",
    //   backgroundSize: "36%",
    // },
    // "&::after": {
    //   position: "absolute",
    //   content: '""',
    //   bottom: "40px",
    //   right: 0,
    //   height: "100%",
    //   width: "100%",
    //   zIndex: -1,
    //   backgroundImage: `url(${ShapeRight})`,
    //   backgroundRepeat: `no-repeat`,
    //   backgroundPosition: "bottom right",
    //   backgroundSize: "32%",
    // },
    container: {
      width: "100%",
      //backgroundColor: "pink",
      minHeight: "inherit",
      display: "flex",
      flexDirection: "column",
      justifyContent: "flex-start",
    },
    top: {
      width: "100%",
      display: "flex",
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-between",
      alignItems: "flex-start",
    },
    contentBox: {
      //width: ["100%", "100%", "40vw", "40vw", null, null, "40vw", "40vw"],
      flex: 1,
      //minWidth: "40vw" /* Initial width for each item */,
      maxWidth: " 100vw",
      "@media (max-width: 900px)": {
        flexBasis: "100vw",
        maxWidth: "none",
      },
      height: "100%",
      zIndex: "1",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      gap: "1",
    },
    topImg: {
      flex: 1,
      //minWidth: "55vw" /* Initial width for each item */,
      maxWidth: " 100vw",
      "@media (max-width: 900px)": {
        flexBasis: "100vw",
        maxWidth: "none",
      },
      //width: ["100%", "100%", "55vw", "55vw", null, null, "55vw", "55vw"],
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
