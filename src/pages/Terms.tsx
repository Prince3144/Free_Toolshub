import Layout from "@/components/Layout";

const Terms = () => (
  <Layout title="Terms & Conditions" description="Terms and conditions for using ToolsHub free online tools.">
    <div className="container py-12 max-w-3xl prose prose-sm">
      <h1 className="font-display">Terms & Conditions</h1>
      <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>

      <h2>Acceptance of Terms</h2>
      <p>By accessing and using ToolsHub, you agree to be bound by these terms. If you do not agree, please do not use our services.</p>

      <h2>Service Description</h2>
      <p>ToolsHub provides free browser-based tools for file conversion, image editing, text processing, and other utilities. All processing happens locally in your browser.</p>

      <h2>Use of Service</h2>
      <ul>
        <li>You may use our tools for personal and commercial purposes.</li>
        <li>You must not use our service for any illegal or unauthorized purpose.</li>
        <li>You must not attempt to compromise the security of our website.</li>
      </ul>

      <h2>Disclaimer</h2>
      <p>Our tools are provided "as is" without warranties of any kind. We do not guarantee the accuracy or completeness of any conversions or processing results.</p>

      <h2>Limitation of Liability</h2>
      <p>ToolsHub shall not be liable for any damages arising from the use or inability to use our services, including data loss or corruption.</p>

      <h2>Intellectual Property</h2>
      <p>The ToolsHub name, logo, and website design are our intellectual property. The tools are provided for your use but the underlying code remains our property.</p>

      <h2>Changes</h2>
      <p>We reserve the right to modify these terms at any time. Continued use of the service constitutes acceptance of updated terms.</p>
    </div>
  </Layout>
);

export default Terms;
