/** @jsxRuntime classic */
/** @jsx jsx */
import { jsx } from "theme-ui";
import { Container, Box, Heading, Text } from "theme-ui";

import bg2 from "assets/bg2.png";
import BannerMockup from "assets/BannerMockup.png";

import Image from "next/image";
import { Button } from "../src/components/ui/button";
import BoxReveal from "../src/components/ui/box-reveal";

import { motion } from "framer-motion";

export default function Banner() {
  return (
    <section sx={styles.banner} id="home" className="bg-gradient-to-r from-slate-50 to-blue-100">
        <motion.div
          initial={{ opacity: 0.0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="relative flex flex-col gap-4 items-center justify-center px-4"
        >
          <Container sx={styles.banner.container}>
            <Box sx={styles.banner.top}>
              {/* NEW BANNDER */}
              <Box sx={styles.banner.contentBox}>
                <div className="size-full items-center justify-center overflow-hidden pt-8">
                  <BoxReveal boxColor={"#5046e6"} duration={0.5}>
                    <p className="text-[4.5rem] font-bold">
                      Noma<span className="text-[#5046e6]">POS.</span>
                    </p>
                  </BoxReveal>

                  <BoxReveal boxColor={"#5046e6"} duration={0.5}>
                    <h2 className="mt-[.5rem] text-[1rem]">
                      The Ultimate Cloud-Powered Point Of Sale System{" "}
                      <span className="text-[#5046e6] font-bold">
                        For Your Wholesale and Retail Business
                      </span>
                    </h2>
                  </BoxReveal>

                  <BoxReveal boxColor={"#5046e6"} duration={0.5}>
                    <div className="mt-6">
                      <p>
                        -&gt; Empower your business with a
                        <span className="font-semibold text-[#5046e6]">
                          {" "}
                          lightning-fast POS system
                        </span>{" "}
                        featuring instant response times,
                        <span className="font-semibold text-[#5046e6]">
                          {" "}
                          seamless multi-device synchronization
                        </span>{" "}
                        and
                        <span className="font-semibold text-[#5046e6]">
                          {" "}
                          robust offline support
                        </span>{" "}
                        with automatic sync to the cloud.
                        <br className="mb-5" />
                        -&gt; Cloud-powered, real-time inventory tracking,
                        effortless sales management, automated reporting, staff
                        and store performance monitoring - all in one powerful
                        POS solution. <br />
                      </p>
                    </div>
                  </BoxReveal>

                  <BoxReveal boxColor={"#5046e6"} duration={0.5}>
                    <a
                      href="https://app.nomapos.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button className="mt-[1.6rem] bg-[#5046e6] p-5 px-10">
                        Get Started
                      </Button>
                    </a>
                  </BoxReveal>
                </div>
              </Box>
              {/* banner bg */}
              <Box sx={styles.banner.topImg}>
                <Image
                  src={BannerMockup}
                  alt="Banner Image"
                  sizes="100px"
                  width={100}
                  height={100}
                  style={{ objectFit: "cover", width: "100%", height: "100%" }}
                  priority
                  //fill
                  unoptimized
                />
              </Box>
            </Box>
          </Container>
        </motion.div>
    </section>
  );
}

const styles = {
  banner: {
    // pt: "100px",
    position: "relative",
    zIndex: 2,
    //background: 'bg-gradient-to-br from-sky-50 to-blue-400',

    container: {
      width: "100%",
      minHeight: "inherit",
      display: "flex",
      flexDirection: "column",
      justifyContent: "flex-start",
    },
    top: {
      pt: "100px",
      pl: ["5px", "5px", "5px", "50px"],
      width: "100%",
      display: "flex",
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-between",
      alignItems: "flex-start",

      //backgroundColor: "bg-gradient-to-br from-sky-50 to-blue-400",
      //"linear-gradient(to right bottom, rgb(199, 210, 254), rgb(254, 202, 202), rgb(254, 249, 195) 60%,  rgb(199, 210, 254), rgb(254, 202, 202), rgb(254, 249, 195) 60%)",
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
      //backgroundColor: "red",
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
