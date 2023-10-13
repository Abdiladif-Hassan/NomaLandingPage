/** @jsxRuntime classic */
/** @jsx jsx */
import { jsx, Container, Box, Flex } from "theme-ui";
import { keyframes } from "@emotion/core";
import React, { useState } from "react";
import Carousel from "react-multi-carousel";
import PriceCard from "components/price-card";
import ButtonGroup from "components/button-group";
import SectionHeader from "components/section-header";
import { IoIosCheckmarkCircle, IoIosCloseCircle } from "react-icons/io";

const packages = {
  monthly: [
    // month basic
    {
      id: 1,
      header: "Suggested",
      name: "Basic Plan",
      description: "For Retail and Small Businesses",
      buttonText: "Get Started",
      anotherOption: "Over 35% Off. From $29.99",
      priceWithUnit: "$19.99",
      points: [
        {
          id: 1,
          icon: <IoIosCheckmarkCircle />,
          text: "One store",
          isAvailable: true,
        },
        {
          id: 2,
          icon: <IoIosCheckmarkCircle />,
          text: "Up to 3 user accounts",
          isAvailable: true,
        },
        {
          //Product Management
          id: 3,
          icon: <IoIosCheckmarkCircle />,
          text: "Add Unlimited Products",
          isAvailable: true,
        },
        {
          id: 4,
          icon: <IoIosCheckmarkCircle />,
          text: "Product Performance Tracking ",
          isAvailable: true,
        },
        {
          id: 5,
          icon: <IoIosCheckmarkCircle />,
          text: "Data Export into Excel or PDF ",
          isAvailable: true,
        },
        {
          id: 6,
          icon: <IoIosCheckmarkCircle />,
          text: "Detailed Transaction Insights ",
          isAvailable: true,
        },
        {
          id: 7,
          icon: <IoIosCheckmarkCircle />,
          text: "Multiple Device Synchronization ",
          isAvailable: true,
        },
        {
          id: 8,
          icon: <IoIosCheckmarkCircle />,
          text: "Online and Offline Data Synchronization ",
          isAvailable: true,
        },
        {
          id: 9,
          icon: <IoIosCheckmarkCircle />,
          text: "Advanced Data Visualization, Analytics and Reportings ",
          isAvailable: true,
        },
        {
          id: 10,
          icon: <IoIosCheckmarkCircle />,
          text: "Advanced Data Visualization, Analytics and Reportings ",
          isAvailable: true,
        },
      ],
    },
    // month pro
    {
      id: 1,
      name: "Pro Plan",
      description: "For Whole Sale Businesses",
      buttonText: "Get Started",
      anotherOption: "Over 60% Off. From $49.99",
      priceWithUnit: "$39.99",
      points: [
        {
          id: 1,
          icon: <IoIosCheckmarkCircle />,
          text: "Three stores",
          isAvailable: true,
        },
        {
          id: 2,
          icon: <IoIosCheckmarkCircle />,
          text: "Up to 5 users accounts Per Store",
          isAvailable: true,
        },
        {
          //Product Management
          id: 3,
          icon: <IoIosCheckmarkCircle />,
          text: "Add Unlimited Products",
          isAvailable: true,
        },
        {
          id: 4,
          icon: <IoIosCheckmarkCircle />,
          text: "Product Performance Tracking ",
          isAvailable: true,
        },
        {
          id: 5,
          icon: <IoIosCheckmarkCircle />,
          text: "Data Export into Excel or PDF ",
          isAvailable: true,
        },
        {
          id: 6,
          icon: <IoIosCheckmarkCircle />,
          text: "Detailed Transaction Insights ",
          isAvailable: true,
        },
        {
          id: 7,
          icon: <IoIosCheckmarkCircle />,
          text: "Multiple Device Synchronization ",
          isAvailable: true,
        },
        {
          id: 8,
          icon: <IoIosCheckmarkCircle />,
          text: "Online and Offline Data Synchronization ",
          isAvailable: true,
        },
        {
          id: 9,
          icon: <IoIosCheckmarkCircle />,
          text: "Advanced Data Visualization, Analytics and Reportings ",
          isAvailable: true,
        },
        {
          id: 10,
          icon: <IoIosCheckmarkCircle />,
          text: "Advanced Data Visualization, Analytics and Reportings ",
          isAvailable: true,
        },
      ],
    },
    // month premimum
    {
      id: 1,
      name: "Premium Plan",
      description: "For Whole Sale and Enterprise Level Businesses",
      buttonText: "Get Started",
      anotherOption: "Over 60% Off. From $79.99",
      priceWithUnit: "$59.99",
      points: [
        {
          id: 1,
          icon: <IoIosCheckmarkCircle />,
          text: "7 stores",
          isAvailable: true,
        },
        {
          id: 2,
          icon: <IoIosCheckmarkCircle />,
          text: "Up to 10 user accounts Per Store",
          isAvailable: true,
        },
        {
          //Product Management
          id: 3,
          icon: <IoIosCheckmarkCircle />,
          text: "Add Unlimited Products",
          isAvailable: true,
        },
        {
          id: 4,
          icon: <IoIosCheckmarkCircle />,
          text: "Product Performance Tracking ",
          isAvailable: true,
        },
        {
          id: 5,
          icon: <IoIosCheckmarkCircle />,
          text: "Data Export into Excel or PDF ",
          isAvailable: true,
        },
        {
          id: 6,
          icon: <IoIosCheckmarkCircle />,
          text: "Detailed Transaction Insights ",
          isAvailable: true,
        },
        {
          id: 7,
          icon: <IoIosCheckmarkCircle />,
          text: "Multiple Device Synchronization ",
          isAvailable: true,
        },
        {
          id: 8,
          icon: <IoIosCheckmarkCircle />,
          text: "Online and Offline Data Synchronization ",
          isAvailable: true,
        },
        {
          id: 9,
          icon: <IoIosCheckmarkCircle />,
          text: "Advanced Data Visualization, Analytics and Reportings ",
          isAvailable: true,
        },
        {
          id: 10,
          icon: <IoIosCheckmarkCircle />,
          text: "Advanced Data Visualization, Analytics and Reportings ",
          isAvailable: true,
        },
      ],
    },
  ],
  annual: [
    // anual basic
    {
      id: 1,
      header: "Suggested",
      name: "Basic Plan",
      description: "For Retail and Small Businesses",
      buttonText: "Get Started",
      anotherOption: "Over 65% Off. From $299",
      priceWithUnit: "$199.99",
      points: [
        {
          id: 1,
          icon: <IoIosCheckmarkCircle />,
          text: "One store",
          isAvailable: true,
        },
        {
          id: 2,
          icon: <IoIosCheckmarkCircle />,
          text: "Up to 3 user accounts",
          isAvailable: true,
        },
        {
          //Product Management
          id: 3,
          icon: <IoIosCheckmarkCircle />,
          text: "Add Unlimited Products",
          isAvailable: true,
        },
        {
          id: 4,
          icon: <IoIosCheckmarkCircle />,
          text: "Product Performance Tracking ",
          isAvailable: true,
        },
        {
          id: 5,
          icon: <IoIosCheckmarkCircle />,
          text: "Data Export into Excel or PDF ",
          isAvailable: true,
        },
        {
          id: 6,
          icon: <IoIosCheckmarkCircle />,
          text: "Detailed Transaction Insights ",
          isAvailable: true,
        },
        {
          id: 7,
          icon: <IoIosCheckmarkCircle />,
          text: "Multiple Device Synchronization ",
          isAvailable: true,
        },
        {
          id: 8,
          icon: <IoIosCheckmarkCircle />,
          text: "Online and Offline Data Synchronization ",
          isAvailable: true,
        },
        {
          id: 9,
          icon: <IoIosCheckmarkCircle />,
          text: "Advanced Data Visualization, Analytics and Reportings ",
          isAvailable: true,
        },
        {
          id: 10,
          icon: <IoIosCheckmarkCircle />,
          text: "Advanced Data Visualization, Analytics and Reportings ",
          isAvailable: true,
        },
      ],
    },
    // anual pro
    {
      id: 1,
      name: "Pro Plan",
      description: "For Whole Sale Businesses",
      buttonText: "Get Started",
      anotherOption: "Over 60% Off. From $499",
      priceWithUnit: "$399.99",
      points: [
        {
          id: 1,
          icon: <IoIosCheckmarkCircle />,
          text: "Three stores",
          isAvailable: true,
        },
        {
          id: 2,
          icon: <IoIosCheckmarkCircle />,
          text: "Up to 5 users accounts Per Store",
          isAvailable: true,
        },
        {
          id: 3,
          icon: <IoIosCheckmarkCircle />,
          text: "Add Unlimited Products",
          isAvailable: true,
        },
        {
          id: 4,
          icon: <IoIosCheckmarkCircle />,
          text: "Product Performance Tracking ",
          isAvailable: true,
        },
        {
          id: 5,
          icon: <IoIosCheckmarkCircle />,
          text: "Data Export into Excel or PDF ",
          isAvailable: true,
        },
        {
          id: 6,
          icon: <IoIosCheckmarkCircle />,
          text: "Detailed Transaction Insights ",
          isAvailable: true,
        },
        {
          id: 7,
          icon: <IoIosCheckmarkCircle />,
          text: "Multiple Device Synchronization ",
          isAvailable: true,
        },
        {
          id: 8,
          icon: <IoIosCheckmarkCircle />,
          text: "Online and Offline Data Synchronization ",
          isAvailable: true,
        },
        {
          id: 9,
          icon: <IoIosCheckmarkCircle />,
          text: "Advanced Data Visualization, Analytics and Reportings ",
          isAvailable: true,
        },
        {
          id: 10,
          icon: <IoIosCheckmarkCircle />,
          text: "Advanced Data Visualization, Analytics and Reportings ",
          isAvailable: true,
        },
      ],
    },
    // Anual premimum
    {
      id: 1,
      name: "Premium Plan",
      description: "For Whole Sale and Enterprise Level Businesses",
      buttonText: "Get Started",
      anotherOption: "Over 60% Off. From $799",
      priceWithUnit: "$599.99",
      points: [
        {
          id: 1,
          icon: <IoIosCheckmarkCircle />,
          text: "7 stores",
          isAvailable: true,
        },
        {
          id: 2,
          icon: <IoIosCheckmarkCircle />,
          text: "Up to 10 user accounts Per Store",
          isAvailable: true,
        },
        {
          //Product Management
          id: 3,
          icon: <IoIosCheckmarkCircle />,
          text: "Add Unlimited Products",
          isAvailable: true,
        },
        {
          id: 4,
          icon: <IoIosCheckmarkCircle />,
          text: "Product Performance Tracking ",
          isAvailable: true,
        },
        {
          id: 5,
          icon: <IoIosCheckmarkCircle />,
          text: "Data Export into Excel or PDF ",
          isAvailable: true,
        },
        {
          id: 6,
          icon: <IoIosCheckmarkCircle />,
          text: "Detailed Transaction Insights ",
          isAvailable: true,
        },
        {
          id: 7,
          icon: <IoIosCheckmarkCircle />,
          text: "Multiple Device Synchronization ",
          isAvailable: true,
        },
        {
          id: 8,
          icon: <IoIosCheckmarkCircle />,
          text: "Online and Offline Data Synchronization ",
          isAvailable: true,
        },
        {
          id: 9,
          icon: <IoIosCheckmarkCircle />,
          text: "Advanced Data Visualization, Analytics and Reportings ",
          isAvailable: true,
        },
        {
          id: 10,
          icon: <IoIosCheckmarkCircle />,
          text: "Advanced Data Visualization, Analytics and Reportings ",
          isAvailable: true,
        },
      ],
    },
  ],
};

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 3,
    draggable: false,
  },
  tablet: {
    breakpoint: { max: 1023, min: 640 },
    items: 2,
    draggable: true,
  },
  mobile: {
    breakpoint: { max: 639, min: 0 },
    items: 1,
    draggable: true,
  },
};

export default function Package() {
  const { monthly, annual } = packages;
  const [state, setState] = useState({
    active: "monthly",
    pricingPlan: monthly,
  });

  const handlePricingPlan = (plan) => {
    if (plan === "annual") {
      setState({
        ...state,
        active: "annual",
        pricingPlan: annual,
      });
    } else {
      setState({
        ...state,
        active: "monthly",
        pricingPlan: monthly,
      });
    }
  };

  const sliderParams = {
    additionalTransfrom: 0,
    arrows: false,
    autoPlaySpeed: 3000,
    centerMode: false,
    className: "",
    slidesToSlide: 1,
    items: 3,
    containerClass: "carousel-container",
    customButtonGroup: <ButtonGroup />,
    dotListClass: "",
    focusOnSelect: false,
    infinite: false,
    keyBoardControl: false,
    itemClass: "",
    minimumTouchDrag: 80,
    renderButtonGroupOutside: true,
    renderDotsOutside: false,
    responsive: responsive,
    showDots: false,
    sliderClass: "",
  };

  return (
    <section id="pricing" sx={{ variant: "section.pricing",  px: ["5px", "5px", "5px", "50px"], }}>
      <Container>
        <SectionHeader
          slogan="Pricing Plan"
          title="Choose your pricing policy"
        />
        <Flex sx={styles.buttonGroup}>
          <Box sx={styles.buttonGroupInner}>
            <button
              className={state.active === "monthly" ? "active" : ""}
              type="button"
              aria-label="Monthly"
              onClick={() => handlePricingPlan("monthly")}
            >
              Monthly Plan
            </button>
            <button
              className={state.active === "annual" ? "active" : ""}
              type="button"
              aria-label="Annual"
              onClick={() => handlePricingPlan("annual")}
            >
              Annual Plan
            </button>
          </Box>
        </Flex>
        <Box sx={styles.pricingWrapper} className="pricing__wrapper">
          <Carousel {...sliderParams}>
            {state.pricingPlan.map((packageData) => (
              <Box
                sx={styles.pricingItem}
                key={`${state.active}-card--key${packageData.id}`}
              >
                <PriceCard data={packageData} active={state.active} />
              </Box>
            ))}
          </Carousel>
        </Box>
      </Container>
    </section>
  );
}

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;
const fadeIn2 = keyframes`
  from {
    transform: translateY(50%);
    opacity: 0;
  }
  to {
		transform: translateY(0);
    opacity: 1;
  }
`;
const styles = {
  pricingWrapper: {
    mb: "-40px",
    mt: "-40px",
    mx: -3,
    display: "flex",
    flexDirection: "column",
    flexWrap: "wrap",
    "&.pricing__wrapper .package__card": {
      ".package__header": {
        animation: `${fadeIn} 0.8s ease-in`,
      },
      "ul > li": {
        animation: `${fadeIn2} 0.7s ease-in`,
      },
      ".package__price": {
        animation: `${fadeIn2} 0.9s ease-in`,
      },
      button: {
        animation: `${fadeIn2} 1s ease-in`,
      },
    },
    ".carousel-container": {
      width: "100%",
      "> ul > li ": {
        display: "flex",
      },
    },
    ".button__group": {
      display: ["flex", null, null, null, "none"],
      mb: [4, null, null, null, 0],
    },
  },
  pricingItem: {
    mx: 3,
    display: "flex",
    flexShrink: 0,
    flex: "1 1 auto",
  },
  buttonGroup: {
    justifyContent: "center",
    mb: "7",
    mt: ["-15px", "-35px"],
    position: "relative",
    zIndex: 2,
  },
  buttonGroupInner: {
    display: "flex",
    padding: "7px",
    margin: "0 auto",
    borderRadius: "5px",
    backgroundColor: "#F7F8FB",
    button: {
      border: 0,
      padding: ["15px 20px", "15px 27px"],
      borderRadius: "5px",
      color: "text",
      fontSize: [1, 2],
      lineHeight: 1.2,
      fontWeight: 500,
      backgroundColor: "transparent",
      cursor: "pointer",
      fontFamily: "body",
      letterSpacing: "-0.24px",
      transition: "all 0.3s",
      "&.active": {
        color: "#0f2137",
        backgroundColor: "#ffffff",
        boxShadow: "0 3px 4px rgba(38, 78, 118, 0.1)",
      },
      "&:focus": {
        outline: 0,
      },
    },
  },
};
