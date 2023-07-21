import { useEffect } from 'react';
import Router from 'next/router';
import { initGA, logPageView } from 'analytics';
import 'react-multi-carousel/lib/styles.css';
import 'react-modal-video/css/modal-video.min.css';
import 'rc-drawer/assets/index.css';
import 'typeface-dm-sans';

import "swiper/swiper-bundle.min.css";
import "swiper/swiper.min.css";
import "components/swiper.css"
// 
// import 'swiper/swiper.min.css'
// import 'swiper/modules/pagination.min.css'
// import 'swiper/modules/effect-coverflow.min.css'

// import 'components/swiper.css';


export default function CustomApp({ Component, pageProps }) {
  useEffect(() => {
    initGA();
    logPageView();
    Router.events.on('routeChangeComplete', logPageView);
  }, []);

  return <Component {...pageProps} />;
}
