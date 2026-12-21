import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6 text-white">
        Privacy Policy
      </h1>

      <p className="mb-4">Effective Date: 28 March 2026</p>

      <p className="mb-4">
        Welcome to IndoTask (https://www.indotask.com). This Privacy Policy
        explains how we collect, use, and protect your information when you use
        our task management platform.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2 text-white">
        1. Information We Collect
      </h2>
      <ul className="list-disc ml-6 space-y-2">
        <li>Name, email address, and contact details</li>
        <li>Organization and account-related information</li>
        <li>Task data, activity logs, and usage details</li>
        <li>Login credentials and authentication data</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2 text-white">
        2. Payment Information
      </h2>
      <p>
        We use Razorpay for payment processing. IndoTask does not store your card
        details or banking information. All payment data is securely processed by
        Razorpay in compliance with industry standards.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2 text-white">
        3. How We Use Your Information
      </h2>
      <ul className="list-disc ml-6 space-y-2">
        <li>To provide and maintain our services</li>
        <li>To manage user accounts and authentication</li>
        <li>To process payments and subscriptions</li>
        <li>To improve features and user experience</li>
        <li>To send notifications, updates, and support messages</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2 text-white">
        4. Sharing of Information
      </h2>
      <p>
        We do not sell your personal data. We may share your data with:
      </p>
      <ul className="list-disc ml-6 space-y-2">
        <li>Razorpay for payment processing</li>
        <li>Service providers for hosting and analytics</li>
        <li>Legal authorities when required by law</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2 text-white">
        5. Data Security
      </h2>
      <p>
        We implement appropriate security measures to protect your data.
        However, no system is completely secure, and we cannot guarantee
        absolute security.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2 text-white">
        6. Data Retention
      </h2>
      <p>
        We retain your data only as long as necessary to provide services and
        comply with legal obligations.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2 text-white">
        7. Your Rights
      </h2>
      <ul className="list-disc ml-6 space-y-2">
        <li>Access and update your personal data</li>
        <li>Request deletion of your account</li>
        <li>Opt-out of non-essential communications</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2 text-white">
        8. Third-Party Services
      </h2>
      <p>
        Our platform may include links to third-party services. We are not
        responsible for their privacy practices.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2 text-white">
        9. Changes to This Policy
      </h2>
      <p>
        We may update this Privacy Policy from time to time. Changes will be
        posted on this page with an updated effective date.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2 text-white">
        10. Contact Us
      </h2>
      <p>
        If you have any questions, contact us at:
        <br />
        Email: support@indotask.com
        <br />
        Website: https://www.indotask.com
      </p>
    </div>
  );
};

export default PrivacyPolicy;