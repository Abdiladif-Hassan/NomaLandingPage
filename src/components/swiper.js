import React, { useEffect } from "react";
import SwiperCore, { EffectCoverflow, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { Image as Img, Text, Heading } from "theme-ui";
SwiperCore.use([EffectCoverflow, Pagination]);
import Mockups from "assets/mockups.png";


import Mac from "assets/mac.png";

import DashW from "assets/bannerImgs/dashW.png"
import DashD from "assets/bannerImgs/dashD.png"

import ProducTableW from "assets/bannerImgs/ProductTableW.png"
import ProducTableD from "assets/bannerImgs/ProductTD.png"

import DetailedTrW from "assets/bannerImgs/DetailedTrW.png"
import DetailedTrD from "assets/bannerImgs/DetailedTrD.png"

import ProfileW from "assets/bannerImgs/ProfileW.png"
import ProfileD from "assets/bannerImgs/ProfileD.png"

import SettingW from "assets/bannerImgs/settingW.png"
import SettingD from "assets/bannerImgs/settingD.png"


import SalesW from "assets/bannerImgs/salesW.png";
import SalesD from "assets/bannerImgs/salesD.png";

import ProductAW from "assets/bannerImgs/ProductAW.png";
import ProductAD from "assets/bannerImgs/ProductAD.png";

import StaffW from "assets/bannerImgs/staffW.png"
import StaffD from "assets/bannerImgs/staffD.png"

const App = () => {
  const ImgData = [
    {
      src: SettingD,
      heading: "Heading 8",
      bgColor: "#31333E",
    },
    {
      src: ProfileD,
      heading: "Heading 7",
      bgColor: "#0E3F80",
    },
    {
      src: StaffD,
      heading: "Heading 6",
      bgColor: "#31333E",
    },
    {
      src: ProductAD,
      heading: "Heading 5",
      bgColor: "#7b809a",
    },
    {
      src: SalesD,
      heading: "Heading 4",
      bgColor: "#0A2E5D",
    },
    {
      src: DetailedTrD,
      heading: "Heading 3",
      bgColor: "#7b809a",
    },
    {
      src: ProducTableD,
      heading: "Heading 2",
      bgColor: "#1A73E8",
    },
    {
      src: DashD,
      heading: "Heading 1",
      bgColor: "#2F405D",
    },
    // ##############
    {
      src: DashW,
      heading: "Heading 1",
      bgColor: "#2F405D",
    },
    {
      src: ProducTableW,
      heading: "Heading 2",
      bgColor: "#1A73E8",
    },
    {
      src: DetailedTrW,
      heading: "Heading 3",
      bgColor: "#7b809a",
    },
    {
      src: SalesW,
      heading: "Heading 4",
      bgColor: "#0A2E5D",
    },
    {
      src: ProductAW,
      heading: "Heading 5",
      bgColor: "#7b809a",
    },
    {
      src: StaffW,
      heading: "Heading 6",
      bgColor: "#31333E",
    },
    {
      src: ProfileW,
      heading: "Heading 7",
      bgColor: "#0E3F80",
    },
    {
      src: SettingW,
      heading: "Heading 8",
      bgColor: "#31333E",
    },
  ];

  return (
    <div style={styles.imageBox}>
      <Swiper
        effect={"coverflow"}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={"auto"}
        coverflowEffect={{
          rotate: 50,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: false,
        }}
        initialSlide={8}
        pagination={true}
        className="mySwiper"
      >
        {ImgData.map((img, i) => (
          <SwiperSlide key={i}>
            {/* <div
              style={{
                padding: "10px",
                borderRadius: "18px",
                background: img.bgColor,
                boxShadow:
                  "'35px' '35px' '70px' '#666666' '35px' '-35px' '70px' '#ffffff'",
              }}
            > */}
              <Img src={img.src} alt="1" style={{ borderRadius: "18px" }} />
              {/* <Heading color="white">{img.heading}</Heading>
            </div> */}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default App;

const styles = {
  imageBox: {
    //backgroundColor: "red",
    justifyContent: "center",
    textAlign: "center",
    display: "inline-flex",
    mb: [0, null, 0, null, null, "0px", null, 0],
    img: {
      position: "relative",
      height: ["auto", "auto"],
    },
  },
};
