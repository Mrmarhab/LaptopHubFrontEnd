import React from 'react';
import { PolicyContent } from '../components/PolicyContent';
import { STORE_ADDRESS, SUPPORT_EMAIL, SUPPORT_PHONE } from '@/shared/config/constants';

export const AboutPage: React.FC = () => (
  <PolicyContent
    title="About LapTopHub Sri Lanka"
    subtitle="Genuine serial-tracked computing hardware delivered across all 25 districts."
    sections={[
      {
        heading: 'Our Mission',
        body: 'LapTopHub equips Sri Lankan developers, university students, creators, and enterprises with authentic manufacturer-warrantied laptops at transparent tax-inclusive LKR prices.',
      },
      {
        heading: 'Verified Hardware & COD Integrity',
        body: 'Every unit dispatched from our Colombo warehouse is sealed, logged by individual serial number before shipment, and settled via Cash on Delivery.',
      },
    ]}
  />
);

export const ContactPage: React.FC = () => (
  <PolicyContent
    title="Contact Customer Support"
    subtitle="Colombo showroom & islandwide dispatch support."
    sections={[
      { heading: 'Showroom Address', body: STORE_ADDRESS },
      { heading: 'Telephone & WhatsApp Support', body: `${SUPPORT_PHONE} (Monday–Saturday, 9:00 AM – 6:30 PM)` },
      { heading: 'Email Desk', body: SUPPORT_EMAIL },
    ]}
  />
);

export const WarrantyPage: React.FC = () => (
  <PolicyContent
    title="Hardware Warranty Information"
    subtitle="Authorized Sri Lanka manufacturer coverage."
    sections={[
      {
        heading: 'Serial-Tracked Coverage',
        body: 'Every laptop order records its hardware serial number on your invoice and account order history for streamlined warranty claims.',
      },
      {
        heading: 'Coverage Duration',
        body: 'Warranty length ranges from 1 to 3 years depending on brand and model, as printed on each product specification sheet.',
      },
    ]}
  />
);

export const DeliveryPolicyPage: React.FC = () => (
  <PolicyContent
    title="Islandwide Delivery Policy"
    subtitle="District-based courier pricing and Cash on Delivery rules."
    sections={[
      {
        heading: 'District Delivery Fees',
        body: 'Delivery charges are calculated transparently at checkout by Sri Lankan district (from Rs. 750 in Colombo).',
      },
      {
        heading: 'Three-Attempt Courier Protocol',
        body: 'Couriers make up to three delivery attempts. If all three attempts fail, the shipment is automatically returned to our Colombo store for inspection.',
      },
    ]}
  />
);

export const ReturnPolicyPage: React.FC = () => (
  <PolicyContent
    title="Return & Refund Policy"
    subtitle="Fair 7-day inspection and eligible partial/full return guidelines."
    sections={[
      {
        heading: '7-Day Return Window',
        body: 'Unopened boxes or hardware exhibiting manufacturing defects upon unboxing may be requested for return within 7 days of delivery.',
      },
      {
        heading: 'Delivery Fee Refundability',
        body: 'Original district delivery charges are refunded on verified full seller-fault returns following warehouse technical inspection.',
      },
    ]}
  />
);

export const PrivacyPage: React.FC = () => (
  <PolicyContent
    title="Privacy Policy"
    subtitle="How LapTopHub handles Sri Lankan customer verification and delivery records."
    sections={[
      {
        heading: 'Order & Verification Data',
        body: 'Mobile numbers and delivery addresses are used strictly for SMS COD verification, courier dispatch, and warranty serial attribution.',
      },
    ]}
  />
);

export const TermsPage: React.FC = () => (
  <PolicyContent
    title="Terms & Conditions"
    subtitle="Storefront terms governing COD orders and stock reservations."
    sections={[
      {
        heading: 'Stock Reservation & COD Settlement',
        body: 'Confirmed orders reserve warehouse units until dispatch. Full invoice payment in LKR cash is due upon delivery confirmation.',
      },
    ]}
  />
);
