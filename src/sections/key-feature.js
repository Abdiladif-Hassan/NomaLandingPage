/** @jsxRuntime classic */
/** @jsx jsx */
import { jsx } from "theme-ui";
import { Container, Grid } from "theme-ui";
import SectionHeader from "../components/section-header";
import FeatureCardColumn from "components/feature-card-column.js";
import Performance from "assets/key-feature/performance.svg";
import Partnership from "assets/key-feature/partnership.svg";
import Subscription from "assets/key-feature/subscription.svg";
import Graph from "assets/key-feature/graph.svg";
import Staff from "assets/key-feature/staff.svg";
import Inventory from "assets/key-feature/inventory.svg";
import Sales from "assets/key-feature/sales.svg";

// ICONS
import { BsGraphUp, BsFillPeopleFill } from "react-icons/bs";
import { GoGraph } from "react-icons/go";
import { AiOutlineFileDone, AiOutlineTransaction } from "react-icons/ai";
import { VscGraph } from "react-icons/vsc";
import { GrTransaction } from "react-icons/gr";

import { CalendarDays } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card
} from "@/components/ui/card"


const data = [
  {
    id: 1,
    imgSrc: Sales,
    icons: (
      <AiOutlineTransaction
        sx={{
          fontSize: "50px",
          backgroundColor: "#1A73E8",
          color: "#ffffff",
          borderRadius: "50%",
          padding: "5px",
        }}
      />
    ),
    altText: "Seamless Sales Management",
    title: "Effortless Transactions",
    text: " Effortlessly process transactions and track sales. Say goodbye to long queues and delight your customers with quick and hassle-free checkout experiences..",
  },
  {
    id: 2,
    imgSrc: Inventory,
    icons: (
      <AiOutlineFileDone
        sx={{
          fontSize: "50px",
          backgroundColor: "#1A73E8",
          color: "#ffffff",
          borderRadius: "50%",
          padding: "5px",
          objectFit: "contain",
        }}
      />
    ),
    altText: "Inventory Optimization",
    title: "Inventory Optimization",
    text: "Take control of your inventory with real-time tracking and automatic alerts for low stock. Optimize your stock levels, reduce wastage, and never miss a sale due to out-of-stock items again.",
  },
  {
    id: 3,
    imgSrc: Staff,
    icons: (
      <BsFillPeopleFill
        sx={{
          fontSize: "50px",
          backgroundColor: "#1A73E8",
          color: "#ffffff",
          borderRadius: "50%",
          padding: "5px",
        }}
      />
    ),
    altText: "Staff Performance Monitoring",
    title: "Users Management",
    text: "Efficiently add or remove users and manage your employees with built-in tools for performance tracking. Keep track of employee productivity and make informed decisions for resource allocation.",
  },
  {
    id: 4,
    imgSrc: Graph,
    icons: (
      <VscGraph
        sx={{
          fontSize: "50px",
          backgroundColor: "#1A73E8",
          color: "#ffffff",
          borderRadius: "50%",
          padding: "5px",
        }}
      />
    ),
    altText: "Data-Driven Insights",
    title: "Data-Driven Insights",
    text: "Gain valuable insights into your business performance with comprehensive reports and analytics. Make data-driven decisions, identify trends, and uncover opportunities for growth and improvement.",
  },
];

export default function KeyFeature() {
  return (
    <section
      sx={{ variant: "section.keyFeature", px: ["5px", "5px", "5px", "50px"] }}
      id="feature"
    >
      <Container>
        <SectionHeader slogan="" title="Meet the features of  our POS System" />

        <Grid sx={styles.grid}>
          {data.map((item) => (
            // <FeatureCardColumn
            //   key={item.id}
            //   src={item.imgSrc}
            //   alt={item.altText}
            //   title={item.title}
            //   text={item.text}
            //   icons={item.icons}
            // />
            <Card className="px-3 pt-2">
              <div className="flex justify-between space-x-4">
                <Avatar className="size-14">
                  <AvatarImage src={item.imgSrc} />
                  <AvatarFallback>NP</AvatarFallback>
                </Avatar>
                <div className="space-y-1">
                  <h4 className="font-bold text-xl">{item.title}</h4>
                  <p className="text-sm">
                   {item.text}
                  </p>
                  <div className="flex items-center pt-2">
                    {/* <CalendarDays className="mr-2 h-4 w-4 opacity-70" />{" "} */}
                    {/* <span className="text-xs text-muted-foreground">
                      Joined December 2021
                    </span> */}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </Grid>

        {/* <div className="w-80">
          <div className="flex justify-between space-x-4">
            <Avatar>
              <AvatarImage src="https://github.com/vercel.png" />
              <AvatarFallback>VC</AvatarFallback>
            </Avatar>
            <div className="space-y-1">
              <h4 className="text-sm font-semibold">@nextjs</h4>
              <p className="text-sm">
                The React Framework – created and maintained by @vercel.
              </p>
              <div className="flex items-center pt-2">
                <CalendarDays className="mr-2 h-4 w-4 opacity-70" />{" "}
                <span className="text-xs text-muted-foreground">
                  Joined December 2021
                </span>
              </div>
            </div>
          </div>
        </div> */}
      </Container>
    </section>
  );
}

const styles = {
  grid: {
    //width: ["100%", "80%", "100%"],
    width: "100%",
    //mx: "auto",
    // gridGap: [
    //   "35px 0",
    //   null,
    //   "40px 40px",
    //   "50px 60px",
    //   "30px",
    //   "50px 40px",
    //   "55px 90px",
    // ],
    gridTemplateColumns: [
      "repeat(1,1fr)",
      null,
      "repeat(2,1fr)",
      null,
      "repeat(4,1fr)",
    ],
  },
};
