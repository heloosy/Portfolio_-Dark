import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Alex Chen - AI/ML Engineering Portfolio",
  description: "AI/ML Engineering Student Portfolio - Building intelligent systems that solve real-world problems",
};

export default function Page() {
  return (
    <div>
      <p style={{ textAlign: "center", padding: "40px", fontSize: "18px" }}>
        ✅ Your portfolio has been converted to vanilla HTML, CSS, and JavaScript!
      </p>
      <p style={{ textAlign: "center", padding: "20px", fontSize: "14px", color: "#666" }}>
        Open <code>index.html</code> in your browser to view the portfolio.
      </p>
      <p style={{ textAlign: "center", padding: "20px", fontSize: "14px", color: "#666" }}>
        Files created:
      </p>
      <ul style={{ maxWidth: "600px", margin: "0 auto", fontSize: "14px" }}>
        <li>📄 <code>index.html</code> - Complete HTML structure</li>
        <li>🎨 <code>styles.css</code> - All styling and animations</li>
        <li>⚙️ <code>script.js</code> - Interactive functionality</li>
      </ul>
    </div>
  );
}
