import React from "react";
import SwiperCore, { EffectCoverflow, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { Image as Img } from "theme-ui";
SwiperCore.use([EffectCoverflow, Pagination]);

import Mac from "assets/mac.png";
import Mockups from "assets/mockups.png";
import SalesW from "assets/bannerImgs/salesW.png"
import SalesD from "assets/bannerImgs/salesD.png"
import ProductAW from "assets/bannerImgs/ProductAW.png"
import ProductAD from "assets/bannerImgs/ProductAD.png"

const App = () => {
  return (
    <div style={{marginLeft: "-50px", marginRight: "-50px"}}>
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
        initialSlide={1}
        pagination={true}
        className="mySwiper"
      >
        <SwiperSlide>
          <Img
            src={ProductAD}
            alt="1"
          />
        </SwiperSlide>
        <SwiperSlide>
          <Img
            src={Mac}
            alt="2"
          />
        </SwiperSlide>
        <SwiperSlide>
          <Img src={ProductAW} alt="3" />
        </SwiperSlide>
        <SwiperSlide>
          <Img src={SalesD} alt="4" />
        </SwiperSlide>
        <SwiperSlide>
          <Img src={SalesW} alt="5" />
        </SwiperSlide>
        <SwiperSlide>
        <Img src={SalesD} alt="6" />
        </SwiperSlide>
        <SwiperSlide>
        <Img src={Mac} alt="7" />
        </SwiperSlide>
        <SwiperSlide>
        <Img src={ProductAD} alt="8" />
        </SwiperSlide>
        <SwiperSlide>
        <Img src={SalesW} alt="9" />
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default App;
