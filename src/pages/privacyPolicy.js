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

const PrivacyPolicy = () => {
  const getLi = (title, desc) => (
    <li>
      <span
        style={{
          color: "#1A73E8",
          fontWeight: "bold",
          // whiteSpace: "pre-wrap",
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
        <SEO title="NomaPOS | Noma Point Of Sale System | Noma POS | NomaPOS Privacy Policy" />
          {/* <Head>
            <title>NomaPOS Privacy Policy</title>
            <meta
              name="viewport"
              content="initial-scale=1.0, width=device-width"
            />
            <meta name="description" content="NomaPOS Privacy Policy" />
          </Head>
          <SEO title="NomaPOS Privacy Policy" /> */}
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
              Privacy Policy
            </Heading>
            <Text>
              Welcome to NomaPOS! At NomaPOS, we are committed to protecting
              your privacy. This Privacy Policy outlines how we collect, use,
              and protect your information when you use our cloud-powered AI POS
              system. We want you to understand how your data is handled and to
              make informed choices when using our services
            </Text>

            <ul>
              <Link to="section1" sx={{ cursor: "pointer" }}>
                {getLi("Information We Collect")}
              </Link>
              <Link to="section2" sx={{ cursor: "pointer" }}>
                {getLi("How We Use Your Information")}
              </Link>
              <Link to="section3" sx={{ cursor: "pointer" }}>
                {getLi("Data Security")}
              </Link>
              <Link to="section4" sx={{ cursor: "pointer" }}>
                {getLi("Your Choices and Rights")}
              </Link>
              <Link to="section5" sx={{ cursor: "pointer" }}>
                {getLi("Changes to This Privacy Policy")}
              </Link>
              <Link to="section6" sx={{ cursor: "pointer" }}>
                {getLi("Contact Us")}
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
                Section 1: Information We Collect
              </Heading>
              <Text>
                We may collect various types of information, including but not
                limited to:
                <ul>
                  {getLi(
                    "Personal Information",
                    "This includes your name, email address, phone number, and billing information. We need this information to create and manage your account. It helps us identify you and ensures that your transactions are securely processed."
                  )}
                  {getLi(
                    "Transaction Data",
                    "When you make purchases or place orders through our POS system, we collect transaction details, such as product/service information and payment history. This data helps us fulfill your orders accurately and efficiently."
                  )}
                  {getLi(
                    "Usage Information",
                    "To improve our services, we gather usage data, such as IP addresses, device information, and browser type. This information allows us to analyze user behavior, identify trends, and enhance your experience by tailoring our services to your needs."
                  )}
                </ul>
                We collect this information to provide and improve our services,
                customize user experiences, and comply with legal obligations.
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
                Section 2: How We Use Your Information
              </Heading>
              <Text>
                We use the collected information for various purposes, including
                but not limited to:
                <ul>
                  {getLi(
                    "Processing Orders",
                    "Your personal and transaction data is used to complete transactions and deliver products or services to you in a seamless manner. This ensures that you receive the products and services you've requested."
                  )}
                  {getLi(
                    "Service Improvement",
                    "We analyze usage information to identify areas where we can enhance our POS system's functionality and user experience. This analysis helps us make data-driven improvements to benefit our users."
                  )}
                  {getLi(
                    "Customer Support",
                    "If you contact our support team, we may access your data to assist with inquiries, requests, and issue resolution. This ensures that we can provide you with timely and effective customer support."
                  )}
                  {getLi(
                    "Marketing",
                    "With your consent, we use your data to provide you with relevant offers, promotions, and updates tailored to your preferences. This personalized marketing helps you discover products and services that may interest you."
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
                Section 3: Data Security
              </Heading>
              <Text>
                We implement rigorous security measures to protect your data
                from unauthorized access, disclosure, or alteration. These
                measures include:
              </Text>
              <ul>
                {getLi(
                  "Encryption",
                  "We use advanced encryption techniques to protect your data during transmission. This means that your information remains confidential and secure when it is sent over the internet."
                )}
                {getLi(
                  "Access Controls",
                  "Only authorized personnel have access to your information, and they are required to maintain strict confidentiality. This ensures that your data is only accessed by individuals who need it to perform their job duties."
                )}
                {getLi(
                  "Regular Audits",
                  "We conduct frequent security assessments and audits to identify and address potential vulnerabilities. This proactive approach helps us stay ahead of security threats and maintain a robust data protection system."
                )}
              </ul>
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
                Section 4: Your Choices and Rights
              </Heading>
              <Text>
                You have rights regarding your personal information, including
                the right to:
                <ul>
                  {getLi(
                    "Access",
                    "You have the right to request access to the data we hold about you. We will provide you with a copy of this information upon request. This allows you to review and verify the accuracy of your data."
                  )}
                  {getLi(
                    "Correction",
                    "You can update or correct your personal information at any time by accessing your account settings. This ensures that your data is always up to date and accurate."
                  )}
                  {getLi(
                    "Withdraw Consent",
                    "If you no longer wish to receive marketing communications from us, you can opt out at any time. We respect your preferences and will honor your choice."
                  )}
                  {getLi(
                    "Data Deletion",
                    "In compliance with applicable laws, you can request the deletion of your data from our systems, subject to certain legal requirements. This allows you to have your data removed from our records if you no longer want us to hold it."
                  )}
                </ul>
                To exercise these rights or ask questions about your data,
                please contact us at the provided contact information below.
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
                Section 5: Changes to This Privacy Policy
              </Heading>
              <Text>
                We may update this Privacy Policy to reflect changes in our
                practices or legal requirements. You will be notified of
                significant changes via email or through our platform. We
                encourage you to review this policy periodically for updates.
              </Text>
            </section>

            <section id="section6">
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
                Section 6: Contact Us
              </Heading>
              <Text>
                If you have any questions, concerns, or requests regarding this
                privacy policy or your data, please contact us at:
              </Text>
              <ul>
                {getLi("Email", "abdiladifhassan115@gmail.com")}
                {getLi("Phone", "+254725151165")}
              </ul>
            </section>
          </Container>
        </Layout>
      </StickyProvider>
    </ThemeUIProvider>
  );
};

export default PrivacyPolicy;
