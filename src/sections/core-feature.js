/** @jsxRuntime classic */
/** @jsx jsx */
import { jsx, Container, Box } from "theme-ui";
import TextFeature from "components/text-feature";
import Image from "components/image";

import AllDevices from "assets/allDevicesNo.png";
import bg2 from "assets/bg2.png";

const data = {
  subTitle: "Core features",
  title: "Seamless Cross-Platform POS with Real-time Sync",
  description:
    "Empower your business with a versatile POS system offering cross-platform compatibility for flawless performance on any device. Stay connected with real-time sync, enabling online and offline access to critical data. Gain immediate insights with dynamic graphs and tables, empowering data-driven decisions for lasting success.",
  btnName: "Get Started",
  btnURL: "https://app.nomapos.com/",
};

export default function CoreFeature() {
  return (
    <section sx={{ variant: "section.coreFeature" }}>
      <Container sx={styles.containerBox}>
        <Box sx={styles.contentBox}>
          <TextFeature
            subTitle={data.subTitle}
            title={data.title}
            description={data.description}
            btnName={data.btnName}
            btnURL={data.btnURL}
          />
        </Box>
        {/* <Box sx={styles.thumbnail}>
          <Image src={AllDevices} alt="Thumbnail" />
        </Box> */}
        <Box> 
          <Image
            src={bg2}
            alt="Banner Image"
            sizes="100px"
            width={100}
            height={100}
            style={{ objectFit: "contain", width: "100%" }}
            priority
            //fill
            unoptimized
          />
        </Box>
      </Container>
    </section>
  );
}

const styles = {
  containerBox: {
    px: ["5px", "5px", "5px", "50px"],
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: ["wrap", null, null, "nowrap"],
    //pb: [0, 7, 0, null, 7],
  },
  contentBox: {
    flexShrink: 0,
    px: [0, null, "30px", 0],
    textAlign: ["center", null, null, "left"],
    width: ["100%", "80%", null, 340, 400, 430, null, 485],
    pb: ["50px", "60px", null, 0],
    mx: ["auto", null, null, 0],
    ".description": {
      pr: [0, null, 6, 7, 6],
    },
  },
  thumbnail: {
    // backgroundColor: "red",
    display: "inline-flex",
    position: "relative",
    mr: "auto",
    ml: ["auto", null, null, null, 7],
    "> img": {
      position: "relative",
      zIndex: 1,
      height: [400, "auto"],
    },
  },
  shapeBox: {
    position: "absolute",
    bottom: -65,
    right: -165,
    zIndex: -1,
    display: ["none", "inline-block", "none", null, "inline-block"],
  },
};
