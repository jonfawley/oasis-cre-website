import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Oasis Investment Sales uses information submitted through this website.",
};

export default function PrivacyPage() {
  return (
    <section className="section">
      <div className="wrap" style={{ maxWidth: 760 }}>
        <p className="eyebrow">Privacy</p>
        <h1>How form submissions are used.</h1>
        <p>
          When you submit a form on this site, Oasis Investment Sales stores the details you provide,
          including your name, email, phone, and message, so the team can respond.
        </p>
        <p>
          Submissions are kept for Oasis to review buyer, seller, and listing inquiries. They are not sold.
          If email delivery is configured, a copy of the submission is also sent to jfawley@oasis-cre.com.
        </p>
        <p>
          To ask about a submission, contact Jon Fawley at jfawley@oasis-cre.com or (937) 602-5193.
        </p>
      </div>
    </section>
  );
}
