/** @jsxRuntime classic */
/** @jsx jsx */
import { jsx, Image, Box, Heading, Text } from "theme-ui";
import { analytics } from "react-icons/md";
import { FaBeer } from "react-icons/fa";
import { BsGraphUp } from "react-icons/bs";

export default function FeatureCardColumn({
  src,
  altText = "default alt text",
  title,
  text,
  icons,
}) {
  return (
    <Box sx={styles.card}>
      {/* <FaBeer
        sx={{ fontSize: "50px", backgroundColor: "#1A73E8", color: "#ffffff" }}
      /> */}
      {/* <BsGraphUp
        sx={{ fontSize: "50px", backgroundColor: "red", color: "white" }}
      /> */}
      {icons && icons}
      {/* <Image src={src} alt={altText} sx={styles.img} /> */}
      <Box sx={styles.wrapper}>
        <Heading
          //as="h6"
          //sx={styles.wrapper.title}
          sx={{
            //variant: "sectionHeader.title",
            fontSize: "20px",
            fontWeight: "bold",
          }}
        >
          {title}
        </Heading>
        <Text sx={styles.wrapper.subTitle}>{text}</Text>
      </Box>
    </Box>
  );
}

const styles = {
  card: {
    display: "flex",
    alignItems: ["center", "flex-start"],
    flexDirection: "column",
    mb: -1,
    textAlign: ["center", null, "left"],
    px: [4, null, 0],
  },
  img: {
    mx: ["auto", null, 0],
    ml: ["auto", null, "-13px"],
    mb: -2,
    width: ["80px", null, null, "90px", null, "auto"],
  },
  wrapper: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    title: {
      fontSize: 3,
      color: "heading_secondary",
      lineHeight: 1.4,
      fontWeight: 700,
      mb: [2, null, 3],
    },
    subTitle: {
      fontSize: 1,
      fontWeight: 400,
      lineHeight: "1.9",
    },
  },
};
