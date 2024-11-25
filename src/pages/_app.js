import { useEffect } from "react";
import Router from "next/router";
// import { initGA, logPageView } from 'analytics';
import Analytics from "analytics";
import googleAnalyticsPlugin from "@analytics/google-analytics";
import "react-multi-carousel/lib/styles.css";
import "react-modal-video/css/modal-video.min.css";
import "rc-drawer/assets/index.css";
import "typeface-dm-sans";
import "./globals.css"



export default function CustomApp({ Component, pageProps }) {
  // useEffect(() => {
  //   initGA();
  //   logPageView();
  //   Router.events.on("routeChangeComplete", logPageView);
  // }, []);

  useEffect(() => {
    // Initialize analytics with Google Analytics plugin
    const analytics = Analytics({
      app: "Nomapos Landing Page",
      plugins: [
        googleAnalyticsPlugin({
          measurementIds: "G-NJBE67ZNEN", // Replace with your actual tracking ID
        }),
      ],
    });

    // Track a pageview event
    analytics.page();

    return () => {
      analytics.cleanup();
    };
  }, []);
  return <Component {...pageProps} />;
}
