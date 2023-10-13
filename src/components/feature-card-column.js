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
      {icons && icons}

      <Box sx={styles.wrapper}>
        <Heading
          sx={{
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
    //alignItems: ["center", "center"],
    alignItems: "flex-start",
    flexDirection: "column",
    mb: -1,
    textAlign: ["center", "center", "center"],
    //backgroundColor: "red",
  },

  wrapper: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    justifyContent: "flex-start",
    title: {
      fontSize: 2,
      color: "heading_secondary",
      lineHeight: 1.4,
      fontWeight: 700,
      mb: [2, null, 3],
      textAlign: "left"
    },
    subTitle: {
      fontSize: 1,
      fontWeight: 400,
      lineHeight: "1.9",
      textAlign: "left"
    },
  },
};
