// pages/terms-and-conditions.js
import React from "react";
import { Container, Heading, Text } from "theme-ui";

import { ThemeUIProvider } from "theme-ui";
import { StickyProvider } from "../contexts/app/app.provider";
import theme from "theme";
import SEO from "components/seo";
import Head from "next/head";
import Layout from "components/layout2";

const TermsAndConditions = () => {
  return (
    <ThemeUIProvider theme={theme}>
      <StickyProvider>
        <Layout>
          <Head>
            <title>NomaPOS Privacy Policy</title>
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

            <section>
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

            <section>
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

            <section>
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

            <section>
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
                Your use of our services is also governed by our Privacy Policy.
                We are committed to protecting your privacy and handling your
                data responsibly. Please review our Privacy Policy to understand
                how we collect, use, and protect your information.
              </Text>
              <Text>
                By using our services, you consent to the practices outlined in
                our Privacy Policy. If you have any questions or concerns
                regarding your data or privacy, please contact us.
              </Text>
            </section>

            <section>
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
              <Text>
                You may use our services for their intended purposes, but any
                unauthorized use of our intellectual property is strictly
                prohibited.
              </Text>
            </section>

            <section>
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
                access to our services if you violate these Terms and
                Conditions.
              </Text>
            </section>

            <section>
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
                We may update these Terms and Conditions. You will be notified
                of significant changes. Your continued use of our services
                constitutes acceptance of the updated terms.
              </Text>
            </section>

            <section>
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
                If you have questions or concerns about these Terms and
                Conditions, please contact us at:
                <br />
                Email: privacy@example.com
                <br />
                Address: 123 Main Street, City, Country
              </Text>
            </section>
          </Container>
        </Layout>
      </StickyProvider>
    </ThemeUIProvider>
  );
};

export default TermsAndConditions;
