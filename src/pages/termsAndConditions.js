/** @jsxRuntime classic */
/** @jsx jsx */

import { Container, Heading, Text } from "theme-ui";

import { ThemeUIProvider } from "theme-ui";
import { StickyProvider } from "../contexts/app/app.provider";
import theme from "theme";
import SEO from "components/seo";
import Head from "next/head";
import Layout from "components/layout2";
import { Link } from "react-scroll";

import { jsx } from "theme-ui";

const TermsAndConditions = () => {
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
          <Head>
            <title>NomaPOS Terms and Conditions</title>
            <meta
              name="viewport"
              content="initial-scale=1.0, width=device-width"
            />
            <meta name="description" content="NomaPOS Privacy Policy" />
          </Head>
          <SEO title="NomaPOS Privacy Policy" />
          <Container sx={{ maxWidth: "800px", pt: "80px" }}>
            <Heading
              as="h1"
              variant="heroPrimary"
              sx={{ color: "#1A73E8", mb: 4 }}
            >
              Terms and Conditions
            </Heading>

            <Text>
              Welcome to NomaPOS's cloud-powered AI POS system. These Terms and
              Conditions govern your use of our services. By accessing or using
              our system, you agree to abide by these terms and conditions.
              These terms create a legal agreement between you and NomaPOS, so
              it's essential to understand them fully.
            </Text>
            <ul>
              <Link to="section1" sx={{ cursor: "pointer" }}>
                {getLi("1. Acceptance of Terms")}
              </Link>
              <Link to="section2" sx={{ cursor: "pointer" }}>
                {getLi("2. Use of Our Services")}
              </Link>
              <Link to="section3" sx={{ cursor: "pointer" }}>
                {getLi("3. User Accounts")}
              </Link>
              <Link to="section4" sx={{ cursor: "pointer" }}>
                {getLi("4. Privacy Policy")}
              </Link>
              <Link to="section5" sx={{ cursor: "pointer" }}>
                {getLi("5. Intellectual Property")}
              </Link>
              <Link to="section6" sx={{ cursor: "pointer" }}>
                {getLi("6. Termination")}
              </Link>
              <Link to="section7" sx={{ cursor: "pointer" }}>
                {getLi("7. Changes to Terms")}
              </Link>
              <Link to="section8" sx={{ cursor: "pointer" }}>
                {getLi("8. Contact Us")}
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
                1. Acceptance of Terms
              </Heading>
              <Text>
                Welcome to NomaPOS's cloud-powered AI POS system. These Terms
                and Conditions govern your use of our services. By accessing or
                using our system, you agree to abide by these terms and
                conditions. If you do not agree with these terms, please do not
                use our services. These terms create a legal agreement between
                you and NomaPOS, so it's essential to understand them fully.
              </Text>
              <Text>
                Please note that these Terms and Conditions may be updated from
                time to time, and it is your responsibility to review them
                periodically. Your continued use of our services after any
                changes constitute your acceptance of the updated terms.
              </Text>
              <Text>
                If you have any questions or concerns regarding these terms,
                please contact us at [Contact Email].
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
                2. Use of Our Services
              </Heading>
              <Text>
                By using our cloud-powered AI POS system, you agree to use our
                services only for lawful purposes and in compliance with all
                applicable laws and regulations. You are responsible for
                ensuring that your use of our services does not violate any
                third-party rights or infringe upon intellectual property
                rights.
              </Text>
              <Text>
                You agree not to engage in any unauthorized or unlawful
                activities while using our services, including but not limited
                to:
                <ul>
                  <li>
                    Attempting to gain unauthorized access to our system or any
                    other user's account.
                  </li>
                  <li>
                    Disrupting or interfering with the operation of our
                    services.
                  </li>
                  <li>
                    Using our services for any illegal, harmful, or fraudulent
                    activities.
                  </li>
                </ul>
              </Text>
              <Text>
                We reserve the right to terminate or suspend your account and
                access to our services if we believe that you have violated
                these Terms and Conditions or engaged in any activities that are
                detrimental to our system or other users.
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
                3. User Accounts
              </Heading>
              <Text>
                When you create an account with us, you are responsible for
                maintaining the confidentiality of your account information,
                including your username and password. You are also responsible
                for all activities that occur under your account.
              </Text>
              <Text>
                You agree to:
                <ul>
                  <li>
                    Provide accurate and up-to-date information when creating
                    your account.
                  </li>
                  <li>
                    Keep your account information secure and not share it with
                    others.
                  </li>
                  <li>
                    Notify us immediately of any unauthorized use of your
                    account or any other security breach.
                  </li>
                </ul>
              </Text>
              <Text>
                We reserve the right to suspend or terminate your account if we
                suspect any unauthorized or fraudulent activities associated
                with it.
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
                4. Privacy Policy
              </Heading>
              <Text>
                Our commitment to your privacy is of paramount importance to us.
                By using our cloud-powered AI POS system, you acknowledge and
                agree that your data will be collected, stored, and processed in
                accordance with our Privacy Policy. We take your privacy
                seriously and have implemented robust measures to safeguard your
                data. Our Privacy Policy outlines the types of information we
                collect, how we use it, and the steps we take to ensure its
                security. Rest assured that your personal information,
                transaction data, and usage information are handled with the
                utmost care.
              </Text>
              <Heading my={2}></Heading>
              <Text>
                We believe in transparency and accountability when it comes to
                your data, and we encourage you to review our Privacy Policy for
                a detailed understanding of our practices. If you have any
                questions or concerns regarding your privacy, please don't
                hesitate to reach out to us.
              </Text>
              <Heading my={2}></Heading>
              <Text>
                By using our services, you consent to the practices outlined in
                our Privacy Policy. If you have any questions or concerns
                regarding your data or privacy, please contact us.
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
                5. Intellectual Property
              </Heading>
              <Text>
                All content and intellectual property on our platform, including
                but not limited to software, logos, trademarks, and text, is
                protected by copyright and other applicable intellectual
                property laws. You may not reproduce, distribute, modify, or
                create derivative works from our content without our express
                written consent.
              </Text>
              <Heading my={2}></Heading>
              <Text>
                You may use our services for their intended purposes, but any
                unauthorized use of our intellectual property is strictly
                prohibited.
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
                6. Termination
              </Heading>
              <Text>
                We reserve the right to terminate or suspend your account and
                access to our cloud-powered AI POS system at our sole
                discretion, with cause, and with prior notice. Termination may
                occur if we believe you have violated these Terms and Conditions
                or engaged in activities that pose a risk to the security or
                functionality of our services. In such cases, you will lose
                access to your account and any associated data. We take such
                actions to protect our system and ensure a safe and secure
                environment for all users. If you believe your account has been
                terminated in error or have questions regarding the termination
                process, please contact our support team for assistance.
              </Text>
            </section>

            <section id="section7">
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
                7. Changes to Terms
              </Heading>
              <Text>
                These Terms and Conditions are subject to periodic updates and
                modifications to reflect changes in our practices, services, or
                legal requirements. We will notify you of significant changes
                via email or by prominently posting a notice on our platform. It
                is your responsibility to review these terms periodically to
                stay informed of any updates. Your continued use of our
                cloud-powered AI POS system following changes to these terms
                signifies your acceptance of the modified terms. We understand
                the importance of clear communication, and we aim to keep you
                informed and engaged throughout your experience with us. If you
                have any questions or concerns regarding these terms or the
                updates, please reach out to us for clarification.
              </Text>
            </section>

            <section id="section8">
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
                8. Contact Us
              </Heading>
              <Text>
                Your feedback, questions, and concerns are invaluable to us. If
                you have any inquiries regarding these Terms and Conditions, our
                Privacy Policy, or any other matter related to our cloud-powered
                AI POS system, please do not hesitate to reach out to us. We are
                here to assist you and ensure that your experience with NomaPOS
                is as smooth and enjoyable as possible.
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

export default TermsAndConditions;
