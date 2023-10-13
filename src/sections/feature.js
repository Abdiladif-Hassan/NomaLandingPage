/** @jsxRuntime classic */
/** @jsx jsx */
import { jsx } from "theme-ui";
import { Container, Grid } from "theme-ui";
import SectionHeader from "components/section-header";
import FeatureCard from "components/feature-card.js";
import Sales from "assets/key-feature/sales.svg";
import Pro from "assets/services/pro.svg";
import Subscription from "assets/key-feature/subscription.svg";
import Support from "assets/services/support.svg";

import { AiOutlineTransaction, AiOutlineCloudSync } from "react-icons/ai";
import { MdLocalGroceryStore } from "react-icons/md";
import { RiWifiOffLine } from "react-icons/ri";
import { SiGnuprivacyguard } from "react-icons/si";

const data = [
  {
    id: 1,
    imgSrc: Sales,
    icons: (
      <AiOutlineCloudSync
        sx={{
          fontSize: "50px",
          backgroundColor: "#1A73E8",
          color: "#ffffff",
          borderRadius: "50%",
          padding: "5px",
        }}
      />
    ),
    altText: "Fast Performance",
    title: "Multiple Device Synchronization",
    text: "Experience seamless and real time synchronization across multiple devices, eliminating the need for manual reloading.",
  },
  {
    id: 2,
    imgSrc: Pro,
    icons: (
      <RiWifiOffLine
        sx={{
          fontSize: "50px",
          backgroundColor: "#1A73E8",
          color: "#ffffff",
          borderRadius: "100%",
          padding: "5px",
        }}
      />
    ),
    altText: "Pro Subscription",
    title: "Online and Offline Data Synchronization",
    text: "Our cloud-based technology ensures continuous synchronization, even in offline mode, ensuring uninterrupted service.",
  },
  {
    id: 3,
    imgSrc: Subscription,
    icons: (
      <SiGnuprivacyguard
        sx={{
          fontSize: "50px",
          backgroundColor: "#1A73E8",
          color: "#ffffff",
          borderRadius: "50%",
          padding: "5px",
        }}
      />
    ),
    altText: "Partnership deal",
    title: "Reliable and Secure",
    text: "Our POS system is built with high-quality standards, ensuring reliability, data security, and optimal performance.",
  },
  {
    id: 4,
    imgSrc: Support,
    icons: (
      <MdLocalGroceryStore
        sx={{
          fontSize: "50px",
          backgroundColor: "#1A73E8",
          color: "#ffffff",
          borderRadius: "50%",
          padding: "5px",
        }}
      />
    ),
    altText: "Customer Support",
    title: "Store Customization",
    text: "Customize and configure your store settings to align with your business needs, granting flexibility and control.",
  },
];

export default function Feature() {
  return (
    <section
      sx={{ variant: "section.feature", px: ["5px", "5px", "5px", "50px"] }}
    >
      <Container>
        <SectionHeader
          slogan="Quality features"
          title="Amazing useful features"
        />

        <Grid sx={styles.grid}>
          {data.map((item) => (
            <FeatureCard
              key={item.id}
              src={item.imgSrc}
              alt={item.altText}
              title={item.title}
              text={item.text}
              icons={item.icons}
            />
          ))}
        </Grid>
      </Container>
    </section>
  );
}

const styles = {
  grid: {
    pt: [0, null, null, null, null, null, 2],
    px: [5, 6, 0, null, 7, 8, 7],
    gridGap: [
      "40px 0",
      null,
      "45px 30px",
      null,
      "60px 50px",
      "70px 50px",
      null,
      "80px 90px",
    ],
    gridTemplateColumns: ["repeat(1,1fr)", null, "repeat(2,1fr)"],
  },
};
