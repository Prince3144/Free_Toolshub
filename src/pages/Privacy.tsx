import Layout from "@/components/Layout";
import { Link } from "react-router-dom";

const privacyJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Privacy Policy — ToolsHub",
  "description": "ToolsHub privacy policy: learn how we protect your data, handle cookies, and ensure GDPR-compliant user privacy.",
  "url": "https://toolshub.app/privacy",
  "breadcrumb": {
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://toolshub.app/" },
      { "@type": "ListItem", "position": 2, "name": "Privacy Policy", "item": "https://toolshub.app/privacy" }
    ]
  }
};

const Privacy = () => (
  <Layout
    title="Privacy Policy — Data Protection & User Privacy"
    description="ToolsHub privacy policy explains how we handle your data, cookies, and user privacy. GDPR compliant, no data collection, 100% browser-based processing."
    jsonLd={privacyJsonLd}
  >
    <article className="container py-12 max-w-3xl prose prose-sm">
      <h1 className="font-display">Privacy Policy</h1>
      <p className="text-muted-foreground">Last updated: February 2026</p>

      <h2>Overview — Your Privacy Matters</h2>
      <p>
        At ToolsHub, we are committed to <strong>protecting your privacy</strong> and ensuring <strong>data protection</strong> at every level. All our free online tools run entirely in your browser — no files are uploaded to any server, and we do not collect, store, or share any personal data or files you process. Our approach is <strong>GDPR compliant</strong> and designed with user privacy as the top priority.
      </p>

      <h2>Data Collection & Personal Information</h2>
      <p>
        We do <strong>not collect any personal information</strong>, including names, email addresses, or browsing history, when you use our tools. ToolsHub operates on a zero-knowledge model: your files, text, and data are processed entirely client-side using JavaScript and modern Web APIs. Nothing is transmitted to our servers.
      </p>
      <p>
        We may use anonymous, privacy-respecting analytics (such as page view counts) to improve our service, but <strong>no personally identifiable information (PII)</strong> is tracked or stored.
      </p>

      <h2>Cookies & Tracking Technologies</h2>
      <p>
        We may use the following types of cookies:
      </p>
      <ul>
        <li><strong>Essential cookies:</strong> Required for basic site functionality (e.g., remembering theme preferences).</li>
        <li><strong>Analytics cookies:</strong> We may use Google Analytics or similar privacy-respecting services to understand traffic patterns. These cookies collect anonymized data only.</li>
        <li><strong>Advertising cookies:</strong> If ads are displayed via Google AdSense or similar networks, these services may use cookies to serve relevant advertisements.</li>
      </ul>
      <p>
        You can manage or disable cookies in your browser settings at any time. Disabling cookies will not affect the functionality of our tools.
      </p>

      <h2>Third-Party Services & Advertising</h2>
      <p>
        We may display advertisements through Google AdSense or similar ad networks to support our free service. These third-party services may use cookies and tracking technologies to serve ads based on your browsing activity. We encourage you to review their respective privacy policies:
      </p>
      <ul>
        <li><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-primary">Google Privacy Policy</a></li>
        <li><a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" className="text-primary">Google Ads Policy</a></li>
      </ul>

      <h2>File Processing & Data Security</h2>
      <p>
        All file conversions, image processing, text transformations, PDF operations, and other computations happen <strong>locally in your browser</strong>. Your files <strong>never leave your device</strong>. We use secure, modern Web APIs including the Canvas API, Web Crypto API, File API, and Blob API to ensure fast and private processing.
      </p>

      <h2>Your Rights Under GDPR & Data Protection Laws</h2>
      <p>
        Since we do not collect or store personal data, most data subject rights (access, rectification, erasure, portability) do not apply. However, if you believe any data has been inadvertently collected, you have the right to:
      </p>
      <ul>
        <li>Request information about what data (if any) we hold</li>
        <li>Request deletion of any data associated with you</li>
        <li>Opt out of analytics tracking by disabling cookies</li>
        <li>File a complaint with your local data protection authority</li>
      </ul>

      <h2>Data Retention</h2>
      <p>
        We do not retain any user data. Analytics data, if collected, is anonymized and aggregated. No personal data is stored on our servers at any time.
      </p>

      <h2>Children's Privacy</h2>
      <p>
        ToolsHub does not knowingly collect information from children under 13 years of age. Our tools are designed for general audiences and do not require any personal information to use.
      </p>

      <h2>Changes to This Privacy Policy</h2>
      <p>
        We may update this privacy policy from time to time to reflect changes in our practices or for legal compliance. Changes will be posted on this page with an updated revision date.
      </p>

      <h2>Contact Us</h2>
      <p>
        If you have questions about this privacy policy, data protection, or your user rights, please visit our <Link to="/contact" className="text-primary">Contact page</Link>. You can also review our <Link to="/terms" className="text-primary">Terms & Conditions</Link>.
      </p>
    </article>
  </Layout>
);

export default Privacy;
