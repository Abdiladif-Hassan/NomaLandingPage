/** @jsxRuntime classic */
/** @jsx jsx */
import { jsx } from "theme-ui";
import { Container, Box, Heading, Text, Image, Button } from "theme-ui";
// import BannerImg from "assets/banner-thumb.png";
// import Mac from "assets/mac.png";
import ShapeLeft from "assets/shape-left.png";
import ShapeRight from "assets/shape-right.png";
// import Mockups from "assets/mockups.png"
import Swiper from "components/swiper";
import bg from "assets/bg.png";
import pos from "assets/pos.png";
// import Spline from "assets/spline.png";

export default function Banner() {
  return (
    <section sx={styles.banner} id="home">
      <Container sx={styles.banner.container}>
        <Box>
          <Box sx={styles.banner.contentBox}>
            <Heading as="h1" variant="heroPrimary">
              <span>The Ultimate </span>
              <span
                style={{
                  color: "#1A73E8",
                  // whiteSpace: "pre-wrap",
                }}
              >
                POS System
              </span>
              <span> For Your Business.</span>
            </Heading>
            <Text as="p" variant="heroSecondary">
              Our powerful POS system streamlines operations, from sales
              management and inventory optimization to staff performance
              monitoring. Gain valuable insights and enhance customer
              satisfaction with our feature-rich solution.
            </Text>
            <Button variant="primary">Get Started</Button>
          </Box>
          {/* banner bg */}
          <Box
            sx={{
              //position: "absolute",
              //top: "100px",
              //right: "0px",
              paddingTop: "0px",
              //width: "100vw",
              //height: "100vh",
            }}
          >
            <Image src={bg} alt="logo" />
          </Box>
        </Box>
        {/* <Swiper /> */}
      </Container>
      {/* <Box
        display={{ xs: "none", md: "block" }}
        sx={{
          position: "absolute",
          top: "30vh",
          right: "-50px",
          display: { xs: "none", md: "block" }["md"],
        }}
      >
        <Image src={pos} alt="pos" />
      </Box> */}
    </section>
  );
}

const styles = {
  banner: {
    //backgroundColor: "blue",
    pt: ["140px", "145px", "155px", "170px", null, null, "180px", "215px"],
    pb: [2, null, 0, null, 2, 0, null, 5],
    position: "relative",
    zIndex: 2,
    "&::before": {
      position: "absolute",
      content: '""',
      bottom: 6,
      left: 0,
      height: "100%",
      width: "100%",
      zIndex: -1,
      backgroundImage: `url(${ShapeLeft})`,
      backgroundRepeat: `no-repeat`,
      backgroundPosition: "bottom left",
      backgroundSize: "36%",
    },
    "&::after": {
      position: "absolute",
      content: '""',
      bottom: "40px",
      right: 0,
      height: "100%",
      width: "100%",
      zIndex: -1,
      backgroundImage: `url(${ShapeRight})`,
      backgroundRepeat: `no-repeat`,
      backgroundPosition: "bottom right",
      backgroundSize: "32%",
    },
    container: {
      minHeight: "inherit",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
    },
    contentBox: {
      //backgroundColor: "red",
      //marginLeft: "-80px",
      //marginTop: "-80px",
      width: ["100%", "90%", "535px", null, "57%", "60%", "68%", "60%"],
      mx: "auto",
      textAlign: "center",
      mb: ["40px", null, null, null, null, 7],
      zIndex: "1",
      paddingBottom: "5px",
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
