import Layout from "@/components/Layout";
import { Link } from "react-router-dom";

const termsJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Terms & Conditions — ToolsHub",
  "description": "Terms of service and user agreement for ToolsHub free online tools. Website use policy, liability, and intellectual property.",
  "url": "https://toolshub.app/terms",
  "breadcrumb": {
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://toolshub.app/" },
      { "@type": "ListItem", "position": 2, "name": "Terms & Conditions", "item": "https://toolshub.app/terms" }
    ]
  }
};

const Terms = () => (
  <Layout
    title="Terms & Conditions — User Agreement & Website Use Policy"
    description="Terms of service for ToolsHub. Read our user agreement, website use policy, limitation of liability, and intellectual property terms."
    jsonLd={termsJsonLd}
  >
    <article className="container py-12 max-w-3xl prose prose-sm">
      <h1 className="font-display">Terms & Conditions</h1>
      <p className="text-muted-foreground">Last updated: February 2026</p>

      <h2>Acceptance of Terms of Service</h2>
      <p>
        By accessing and using ToolsHub ("the Service"), you agree to be bound by these <strong>terms of service</strong> and our <Link to="/privacy" className="text-primary">Privacy Policy</Link>. If you do not agree to these terms, please do not use our website or services. These terms constitute a legally binding <strong>user agreement</strong> between you and ToolsHub.
      </p>

      <h2>Service Description</h2>
      <p>
        ToolsHub provides a collection of <strong>free browser-based online tools</strong> for file conversion, image editing, text processing, PDF manipulation, developer utilities, and other tasks. All processing happens locally in your browser using client-side technologies. No files or data are uploaded to our servers.
      </p>

      <h2>Acceptable Use Policy</h2>
      <ul>
        <li>You may use our tools for both personal and commercial purposes at no cost.</li>
        <li>You must not use our service for any <strong>illegal, unauthorized, or harmful purpose</strong>.</li>
        <li>You must not attempt to compromise the security, availability, or integrity of our website.</li>
        <li>You must not use automated scripts to access or scrape content from our website without prior written consent.</li>
        <li>You must not distribute malware or harmful code through our tools.</li>
      </ul>

      <h2>Disclaimer of Warranties</h2>
      <p>
        Our tools are provided <strong>"as is"</strong> and <strong>"as available"</strong> without warranties of any kind, whether express or implied. We do not guarantee the accuracy, completeness, reliability, or suitability of any conversions, calculations, or processing results. You use the tools at your own risk.
      </p>

      <h2>Limitation of Liability</h2>
      <p>
        To the fullest extent permitted by law, ToolsHub shall not be liable for any direct, indirect, incidental, consequential, or punitive damages arising from the use or inability to use our services, including but not limited to data loss, file corruption, or interruption of service.
      </p>

      <h2>Intellectual Property Rights</h2>
      <p>
        The ToolsHub name, logo, website design, and underlying source code are the <strong>intellectual property</strong> of ToolsHub. The tools are provided for your personal and commercial use, but copying, distributing, or modifying the website code without authorization is prohibited.
      </p>

      <h2>User-Generated Content</h2>
      <p>
        Any files, text, or data you process using our tools remain your property. We do not claim ownership of any content you create, convert, or process using ToolsHub.
      </p>

      <h2>Third-Party Links & Services</h2>
      <p>
        Our website may contain links to third-party websites or services. We are not responsible for the content, privacy practices, or terms of any external websites. Visiting third-party links is at your own risk.
      </p>

      <h2>Modifications to Terms</h2>
      <p>
        We reserve the right to modify these <strong>terms of service</strong> at any time. Changes will be effective immediately upon posting. Continued use of the service after changes constitutes acceptance of the updated terms.
      </p>

      <h2>Governing Law</h2>
      <p>
        These terms shall be governed by and construed in accordance with applicable laws. Any disputes arising from the use of our service shall be resolved through appropriate legal channels.
      </p>

      <h2>Contact</h2>
      <p>
        If you have questions about these terms, please visit our <Link to="/contact" className="text-primary">Contact page</Link>. You can also review our <Link to="/privacy" className="text-primary">Privacy Policy</Link> or browse our <Link to="/faq" className="text-primary">FAQ</Link> for common questions.
      </p>
    </article>
  </Layout>
);

export default Terms;
