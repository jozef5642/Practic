import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import styles from "./MySwiper.module.css";
import "swiper/css";
import { useEffect, useState } from "react";
import { Progress } from "radix-ui";

export const MySwiper = () => {
  

  return (
    <div className={styles.wrapper}>
      <Swiper
        spaceBetween={50}
        slidesPerView={1}
        modules={[Autoplay]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop
      >
        <SwiperSlide>
          <h2 className={styles.slide_title_left}>
            ТКАНЬ ДЛЯ
            <br /> ОДЕЖДЫ
          </h2>
          <img
            src="/Hero Image Left.jpg"
            alt="Ткань для одежды"
            className={styles.swiper_img}
          />
        </SwiperSlide>
        <SwiperSlide>
          <h2 className={styles.slide_title_left}>
            ТКАНЬ ДЛЯ
            <br /> ОДЕЖДЫ
          </h2>
          <img
            src="/Hero Image Left.jpg"
            alt="Ткань для одежды"
            className={styles.swiper_img}
          />
        </SwiperSlide>
      </Swiper>


      <Swiper
        spaceBetween={50}
        slidesPerView={1}
        modules={[Autoplay]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop
      >
        <SwiperSlide>
          <h2 className={styles.slide_title_right}>
            ТКАНЬ ДЛЯ
            <br /> ДОМА
          </h2>
          <img
            src="/Hero Image Right.jpg"
            alt="Ткань для одежды"
            className={styles.swiper_img}
          />
        </SwiperSlide>
        <SwiperSlide>
          <h2 className={styles.slide_title_right}>
            ТКАНЬ ДЛЯ
            <br /> ДОМА
          </h2>
          <img
            src="/Hero Image Right.jpg"
            alt="Ткань для одежды"
            className={styles.swiper_img}
          />
        </SwiperSlide>
      </Swiper>
    </div>
  );
};
