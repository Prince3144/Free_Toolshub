import Layout from "@/components/Layout";

const Privacy = () => (
  <Layout title="Privacy Policy" description="Privacy policy for ToolsHub — how we handle your data.">
    <div className="container py-12 max-w-3xl prose prose-sm">
      <h1 className="font-display">Privacy Policy</h1>
      <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>

      <h2>Overview</h2>
      <p>ToolsHub is committed to protecting your privacy. All our tools run entirely in your browser — no files are uploaded to any server, and we do not collect, store, or share any personal data or files you process.</p>

      <h2>Data Collection</h2>
      <p>We do not collect any personal information. We may use anonymous analytics (such as page views) to improve our service, but no personally identifiable information is tracked.</p>

      <h2>Cookies</h2>
      <p>We may use essential cookies for site functionality and analytics cookies (such as Google Analytics) to understand traffic patterns. You can disable cookies in your browser settings.</p>

      <h2>Third-Party Services</h2>
      <p>We may display advertisements through Google AdSense or similar networks. These services may use cookies to serve relevant ads. Please refer to their respective privacy policies.</p>

      <h2>File Processing</h2>
      <p>All file conversions, image processing, and text transformations happen locally in your browser. Your files never leave your device.</p>

      <h2>Changes</h2>
      <p>We may update this policy from time to time. Changes will be posted on this page.</p>

      <h2>Contact</h2>
      <p>If you have questions about this policy, please visit our <a href="/contact" className="text-primary">Contact page</a>.</p>
    </div>
  </Layout>
);

export default Privacy;
