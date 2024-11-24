// /** @jsxRuntime classic */
// /** @jsx jsx */

// import { ThemeUIProvider } from "theme-ui";
// import { StickyProvider } from "../contexts/app/app.provider";
// import theme from "theme";
// import SEO from "components/seo";
// import Layout from "components/layout2";

// import { jsx } from "theme-ui";
// import { Container, Heading, Text } from "theme-ui";
// import Head from "next/head";

// const RefundPolicy = () => {
//   const getLi = (title, desc) => (
//     <li>
//       <span
//         style={{
//           color: "#1A73E8",
//           fontWeight: "bold",
//         }}
//       >
//         {title}:{" "}
//       </span>
//       <span>{desc}</span>
//     </li>
//   );

//   return (
//     <ThemeUIProvider theme={theme}>
//       <StickyProvider>
//         <Layout>
//           <Head>
//             <title>NomaPOS Refund Policy</title>
//             <meta name="viewport" content="initial-scale=1.0, width=device-width" />
//             <meta name="description" content="NomaPOS Refund Policy" />
//           </Head>
//           <SEO title="NomaPOS Refund Policy" />
//           <Container
//             sx={{
//               maxWidth: "800px",
//               pt: "80px",
//             }}
//           >
//             <Heading
//               as="h1"
//               variant="heroPrimary"
//               sx={{ color: "#1A73E8", mb: 4 }}
//             >
//               Refund Policy
//             </Heading>
//             <Text>
//               Thank you for choosing NomaPOS! This Refund Policy outlines the terms under which
//               refunds are processed for our subscription-based POS services. Our goal is to ensure transparency and fairness for all our valued customers.
//             </Text>

//             <ul>
//               {getLi("Eligibility for Refunds", "Conditions and timeline for requesting refunds.")}
//               {getLi("Processing Refund Requests", "How refund requests are reviewed and handled.")}
//               {getLi("Non-Refundable Cases", "Situations where refunds may not be applicable.")}
//               {getLi("How to Request a Refund", "Steps to follow for submitting a refund request.")}
//               {getLi("Contact Us", "How to reach out for refund-related questions or concerns.")}
//             </ul>

//             <section id="section1">
//               <Heading
//                 as="h2"
//                 sx={{
//                   fontSize: [
//                     "24px",
//                     null,
//                     "28px",
//                     "30px",
//                     "36px",
//                     "42px",
//                     null,
//                     "48px",
//                   ],
//                   color: "heading_secondary",
//                   lineHeight: [1.3, null, null, null, 1.2],
//                   fontWeight: "700",
//                   letterSpacing: "-.5px",
//                   mb: 5,
//                   mt: 3,
//                 }}
//               >
//                 Eligibility for Refunds
//               </Heading>
//               <Text>
//                 Refunds are available for the following scenarios:
//                 <ul>
//                   {getLi(
//                     "Subscription Issues",
//                     "If you are unable to use your subscription due to technical issues caused by NomaPOS, and the issue is unresolved within 7 business days."
//                   )}
//                   {getLi(
//                     "Accidental Payments",
//                     "Refunds may be considered if you made an accidental or duplicate payment, provided you notify us within 5 days of the transaction."
//                   )}
//                   {getLi(
//                     "Cancellation Within Trial Period",
//                     "If you cancel your subscription during the trial period, you may be eligible for a full or partial refund, as per the trial terms."
//                   )}
//                 </ul>
//               </Text>
//             </section>

//             <section id="section2">
//               <Heading
//                 as="h2"
//                 sx={{
//                   fontSize: [
//                     "24px",
//                     null,
//                     "28px",
//                     "30px",
//                     "36px",
//                     "42px",
//                     null,
//                     "48px",
//                   ],
//                   color: "heading_secondary",
//                   lineHeight: [1.3, null, null, null, 1.2],
//                   fontWeight: "700",
//                   letterSpacing: "-.5px",
//                   mb: 5,
//                   mt: 3,
//                 }}
//               >
//                 Processing Refund Requests
//               </Heading>
//               <Text>
//                 Refund requests will be processed as follows:
//                 <ul>
//                   {getLi(
//                     "Review",
//                     "Once we receive your refund request, we will review the details and verify the transaction."
//                   )}
//                   {getLi(
//                     "Timeline",
//                     "Refunds are typically processed within 7-10 business days after approval. Delays may occur based on payment provider policies."
//                   )}
//                   {getLi(
//                     "Notification",
//                     "You will receive an email notification confirming the status of your refund request."
//                   )}
//                 </ul>
//               </Text>
//             </section>

//             <section id="section3">
//               <Heading
//                 as="h2"
//                 sx={{
//                   fontSize: [
//                     "24px",
//                     null,
//                     "28px",
//                     "30px",
//                     "36px",
//                     "42px",
//                     null,
//                     "48px",
//                   ],
//                   color: "heading_secondary",
//                   lineHeight: [1.3, null, null, null, 1.2],
//                   fontWeight: "700",
//                   letterSpacing: "-.5px",
//                   mb: 5,
//                   mt: 3,
//                 }}
//               >
//                 Non-Refundable Cases
//               </Heading>
//               <Text>
//                 Refunds will not be issued in the following scenarios:
//                 <ul>
//                   {getLi(
//                     "Change of Mind",
//                     "Refunds cannot be processed if you decide to cancel your subscription without a valid reason or after the trial period."
//                   )}
//                   {getLi(
//                     "Third-Party Issues",
//                     "We are not responsible for issues caused by third-party integrations or hardware malfunctions."
//                   )}
//                   {getLi(
//                     "Violation of Terms",
//                     "Refunds are not applicable if you breach the terms of service or use the software in an unauthorized manner."
//                   )}
//                 </ul>
//               </Text>
//             </section>

//             <section id="section4">
//               <Heading
//                 as="h2"
//                 sx={{
//                   fontSize: [
//                     "24px",
//                     null,
//                     "28px",
//                     "30px",
//                     "36px",
//                     "42px",
//                     null,
//                     "48px",
//                   ],
//                   color: "heading_secondary",
//                   lineHeight: [1.3, null, null, null, 1.2],
//                   fontWeight: "700",
//                   letterSpacing: "-.5px",
//                   mb: 5,
//                   mt: 3,
//                 }}
//               >
//                 How to Request a Refund
//               </Heading>
//               <Text>
//                 To request a refund, follow these steps:
//                 <ul>
//                   {getLi(
//                     "Contact Support",
//                     "Email our support team at refunds@nomapos.com or call +254725151165 to initiate your request."
//                   )}
//                   {getLi(
//                     "Provide Details",
//                     "Include your subscription details, payment proof, and a brief explanation of the reason for your refund request."
//                   )}
//                   {getLi(
//                     "Wait for Confirmation",
//                     "Our team will review your request and notify you about the decision."
//                   )}
//                 </ul>
//               </Text>
//             </section>

//             <section id="section5">
//               <Heading
//                 as="h2"
//                 sx={{
//                   fontSize: [
//                     "24px",
//                     null,
//                     "28px",
//                     "30px",
//                     "36px",
//                     "42px",
//                     null,
//                     "48px",
//                   ],
//                   color: "heading_secondary",
//                   lineHeight: [1.3, null, null, null, 1.2],
//                   fontWeight: "700",
//                   letterSpacing: "-.5px",
//                   mb: 5,
//                   mt: 3,
//                 }}
//               >
//                 Contact Us
//               </Heading>
//               <Text>
//                 If you have any questions or concerns about this Refund Policy,
//                 please reach out to us:
//                 <ul>
//                   {getLi("Email", "refunds@nomapos.com")}
//                   {getLi("Phone", "+254725151165")}
//                 </ul>
//               </Text>
//             </section>
//           </Container>
//         </Layout>
//       </StickyProvider>
//     </ThemeUIProvider>
//   );
// };

// export default RefundPolicy;

/** @jsxRuntime classic */
/** @jsx jsx */

import { ThemeUIProvider } from "theme-ui";
import { StickyProvider } from "../contexts/app/app.provider";
import theme from "theme";
import SEO from "components/seo";
import Layout from "components/layout2";
import { Link } from "react-scroll";

import { jsx } from "theme-ui";
import { Container, Heading, Text } from "theme-ui";
import Head from "next/head";

const RefundPolicy = () => {
  const getLi = (title, desc) => (
    <li>
      <span
        style={{
          color: "#1A73E8",
          fontWeight: "bold",
        }}
      >
        {title}:{" "}
      </span>
      <span>{desc} </span>
    </li>
  );

  return (
    <ThemeUIProvider theme={theme}>
      <StickyProvider>
        <Layout>
          <Head>
            <title>NomaPOS Refund Policy</title>
            <meta
              name="viewport"
              content="initial-scale=1.0, width=device-width"
            />
            <meta name="description" content="NomaPOS Refund Policy" />
          </Head>
          <SEO title="NomaPOS Refund Policy" />
          <Container
            sx={{
              maxWidth: "800px",
              pt: "80px",
            }}
          >
            <Heading
              as="h1"
              variant="heroPrimary"
              sx={{ color: "#1A73E8", mb: 4 }}
            >
              Refund Policy
            </Heading>
            <Text>
              Welcome to NomaPOS! We strive to ensure complete satisfaction with our subscription-based POS system. This Refund Policy outlines the terms and conditions for refunds and cancellations of our services. Please read this policy carefully to understand your rights and options regarding refunds.
            </Text>

            <ul>
              <Link to="section1" sx={{ cursor: "pointer" }}>
                {getLi("Subscription Refunds")}
              </Link>
              <Link to="section2" sx={{ cursor: "pointer" }}>
                {getLi("Cancellation Process")}
              </Link>
              <Link to="section3" sx={{ cursor: "pointer" }}>
                {getLi("Non-Refundable Items")}
              </Link>
              <Link to="section4" sx={{ cursor: "pointer" }}>
                {getLi("Refund Processing")}
              </Link>
              <Link to="section5" sx={{ cursor: "pointer" }}>
                {getLi("Contact Information")}
              </Link>
            </ul>

            <section id="section1">
              <Heading
                as="h2"
                sx={{
                  fontSize: [
                    "24px",
                    null,
                    "28px",
                    "30px",
                    "36px",
                    "42px",
                    null,
                    "48px",
                  ],
                  color: "heading_secondary",
                  lineHeight: [1.3, null, null, null, 1.2],
                  fontWeight: "700",
                  letterSpacing: "-.5px",
                  mb: 5,
                  mt: 3,
                }}
              >
                Section 1: Subscription Refunds
              </Heading>
              <Text>
                Our refund policy for subscription services includes:
                <ul>
                  {getLi(
                    "7-Day Money-Back Guarantee",
                    "New subscribers are eligible for a full refund within the first 7 days of their initial subscription purchase. This allows you to try our POS system risk-free and ensure it meets your business needs."
                  )}
                  {getLi(
                    "Monthly Subscriptions",
                    "For monthly subscription plans, refunds are calculated based on the unused portion of your current billing period if cancelled after the 7-day period."
                  )}
                  {getLi(
                    "Annual Subscriptions",
                    "Annual subscription plans cancelled after  14-day period may be eligible for a partial refund, calculated based on the unused months."
                  )}
                </ul>
              </Text>
            </section>

            <section id="section2">
              <Heading
                as="h2"
                sx={{
                  fontSize: [
                    "24px",
                    null,
                    "28px",
                    "30px",
                    "36px",
                    "42px",
                    null,
                    "48px",
                  ],
                  color: "heading_secondary",
                  lineHeight: [1.3, null, null, null, 1.2],
                  fontWeight: "700",
                  letterSpacing: "-.5px",
                  mb: 5,
                  mt: 3,
                }}
              >
                Section 2: Cancellation Process
              </Heading>
              <Text>
                To cancel your subscription and request a refund:
                <ul>
                  {getLi(
                    "Account Dashboard",
                    "Log into your NomaPOS account and navigate to the billing settings and click manage billing account to initiate cancellation."
                  )}
                  {getLi(
                    "Customer Support",
                    "Contact our support team if you need assistance with the cancellation process or have special circumstances."
                  )}
                  {getLi(
                    "Data Export",
                    "Before cancellation, ensure you've exported any necessary business data as access will be restricted after subscription termination."
                  )}
                  {getLi(
                    "Confirmation",
                    "You will receive an email confirmation of your cancellation and any applicable refund details."
                  )}
                </ul>
              </Text>
            </section>

            <section id="section3">
              <Heading
                as="h2"
                sx={{
                  fontSize: [
                    "24px",
                    null,
                    "28px",
                    "30px",
                    "36px",
                    "42px",
                    null,
                    "48px",
                  ],
                  color: "heading_secondary",
                  lineHeight: [1.3, null, null, null, 1.2],
                  fontWeight: "700",
                  letterSpacing: "-.5px",
                  mb: 5,
                  mt: 3,
                }}
              >
                Section 3: Non-Refundable Items
              </Heading>
              <Text>
                The following items are not eligible for refund:
                <ul>
                  {getLi(
                    "Used Services",
                    "Any portion of the subscription period during which you actively used the POS system."
                  )}
                </ul>
              </Text>
            </section>

            <section id="section4">
              <Heading
                as="h2"
                sx={{
                  fontSize: [
                    "24px",
                    null,
                    "28px",
                    "30px",
                    "36px",
                    "42px",
                    null,
                    "48px",
                  ],
                  color: "heading_secondary",
                  lineHeight: [1.3, null, null, null, 1.2],
                  fontWeight: "700",
                  letterSpacing: "-.5px",
                  mb: 5,
                  mt: 3,
                }}
              >
                Section 4: Refund Processing
              </Heading>
              <Text>
                <ul>
                  {getLi(
                    "Processing Time",
                    "Approved refunds are typically processed within 3-5 business days."
                  )}
                  {getLi(
                    "Refund Method",
                    "Refunds will be issued to the original payment method used for the purchase."
                  )}
                  {getLi(
                    "Currency",
                    "Refunds will be processed in the same currency as the original payment."
                  )}
                  {getLi(
                    "Notification",
                    "You will receive an email confirmation once your refund has been processed."
                  )}
                </ul>
              </Text>
            </section>

            <section id="section5">
              <Heading
                as="h2"
                sx={{
                  fontSize: [
                    "24px",
                    null,
                    "28px",
                    "30px",
                    "36px",
                    "42px",
                    null,
                    "48px",
                  ],
                  color: "heading_secondary",
                  lineHeight: [1.3, null, null, null, 1.2],
                  fontWeight: "700",
                  letterSpacing: "-.5px",
                  mb: 5,
                  mt: 3,
                }}
              >
                Section 5: Contact Information
              </Heading>
              <Text>
                For any questions or concerns about our refund policy, please contact us at:
              </Text>
              <ul>
                {getLi("Email", "abdiladifhassan115@gmail.com")}
                {getLi("Phone", "+254725151165")}
                {getLi("Response Time", "We aim to respond to all refund-related inquiries within 24-48 business hours.")}
              </ul>
            </section>
          </Container>
        </Layout>
      </StickyProvider>
    </ThemeUIProvider>
  );
};

export default RefundPolicy;