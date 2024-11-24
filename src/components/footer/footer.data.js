import Chat from 'assets/widget/chat.svg';
import Community from 'assets/widget/community.svg';
import Support from 'assets/widget/support.svg';

export default {
  widgets: [
    {
      id: 1,
      iconSrc: Chat,
      altText: 'Community',
      title: 'Join the Community',
      description:
        "Become part of our thriving community and achieve retail and whole sale success with our powerful POS system. ",
    },
    {
      id: 2,
      iconSrc: Community,
      altText: 'Follow Us on Social Media',
      title: 'Follow Us on Social Media',
      description:
        "Engage with us on social media. Get exclusive content and connect with our community. Join us on Facebook, Instagram, Twitter, and LinkedIn.",
    },
    {
      id: 3,
      iconSrc: Support,
      altText: 'Contact Us',
      title: 'Contact Us',
      description:
        "Have questions or feedback? Reach out to our dedicated support team. We're here to assist you promptly and ensure a seamless experience.",
    },
  ],
  menuItem: [
    {
      path: '/',
      label: 'Home',
    },
    {
      path: '/privacyPolicy',
      label: 'Privacy Policy',
    },
    {
      path: '/refundPolicy',
      label: 'Refund Policy',
    },
    {
      path: '/termsAndConditions',
      label: 'Terms And Conditions',
    },
    {
      path: '/',
      label: 'Get Started',
    },
    {
      path: '/',
      label: 'Contact',
    },
  ],
};
