const fs = require("node:fs");
const path = require("node:path");
const nodemailer = require("nodemailer");
const dotenv = require("dotenv");

dotenv.config();

const hrEmails = require("./config/hrEmails.json");
// const hrEmails = [
//   "qamar.abbas@vaival.tech",
// ]

function parseBoolean(value, fallback = false) {
  if (value === undefined) return fallback;
  return String(value).toLowerCase() === "true";
}

function getTemplateType(value) {
  const normalized = String(value || "possible_openings")
    .trim()
    .toLowerCase();

  if (normalized === "exact_position" || normalized === "possible_openings") {
    return normalized;
  }
  return "possible_openings";
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main() {
  const dryRun = parseBoolean(process.env.DRY_RUN, true);
  const mailUser =
    process.env.SMTP_USER?.trim() || "dry-run@example.com";
  const mailPass = process.env.SMTP_PASS?.trim() || "";
  const fromName = process.env.FROM_NAME?.trim() || "Qamar Abbas";
  const roleTitle =
    process.env.ROLE_TITLE?.trim() || "Full Stack / Backend Engineer";
  const templateType = getTemplateType(process.env.TEMPLATE_TYPE);
  const hrName = process.env.HR_NAME?.trim() || "Hiring Team";
  const companyName = process.env.COMPANY_NAME?.trim() || "your company";
  const contactEmail =
    process.env.CONTACT_EMAIL?.trim() || "reply.qamar@gmail.com";
  const linkedInUrl =
    process.env.LINKEDIN_URL?.trim() || "linkedin.com/in/dev-qamarabbas";
  const resumePath =
    process.env.RESUME_PATH?.trim() ||
    "/home/qamar.abbas@vaival.tech/Downloads/QamarAbbas_SoftwareEngineer.pdf";
  const sendDelayMs = Number(process.env.SEND_DELAY_MS || "2000");

  if (!fs.existsSync(resumePath)) {
    throw new Error(`Resume not found at: ${resumePath}`);
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || 587),
    secure: parseBoolean(process.env.SMTP_SECURE, false),
    auth: {
      user: mailUser,
      pass: mailPass,
    },
  });

  if (!dryRun) {
    if (!process.env.SMTP_USER?.trim() || !process.env.SMTP_PASS?.trim()) {
      throw new Error("SMTP_USER and SMTP_PASS are required for live sending.");
    }
    await transporter.verify();
    console.log("SMTP connection verified.");
  }

  const templates = {
    exact_position: {
      subject: `Application for ${roleTitle} - Full Stack / Backend Engineer`,
      textBody: `Hi ${hrName},

I hope you are doing well.

I came across the ${roleTitle} opening at ${companyName} and would love to apply for the position. With over 5 years of experience as a Backend-focused Full-Stack Engineer, I specialize in building scalable web platforms, high-performance APIs, and production-grade SaaS applications.

In my current role, I lead development initiatives involving Node.js/NestJS backends, React/Next.js frontends, cloud deployments (AWS & GCP), and complex third-party integrations including payment gateways and fintech services. I have also built and scaled multiple Shopify public apps serving 100,000+ merchants, handling authentication, billing, webhooks, and real-time storefront integrations.

I believe my experience aligns well with your requirements, particularly in:
- Scalable backend architecture & microservices
- MERN stack & modern frontend frameworks
- Cloud infrastructure and DevOps practices
- Payment, fintech, and API integrations

I would appreciate the opportunity to discuss how my experience can contribute to your team.

Please find my resume attached for your review.

Looking forward to hearing from you.

Best regards,
${fromName}
Software Engineer
Email: ${contactEmail}
LinkedIn: ${linkedInUrl}`,
      htmlBody: `
    <p>Hi ${hrName},</p>
    <p>I hope you are doing well.</p>
    <p>
      I came across the <strong>${roleTitle}</strong> opening at <strong>${companyName}</strong>
      and would love to apply for the position. With over <strong>5 years of experience as a
      Backend-focused Full-Stack Engineer</strong>, I specialize in building scalable web platforms,
      high-performance APIs, and production-grade SaaS applications.
    </p>
    <p>
      In my current role, I lead development initiatives involving
      <strong>Node.js/NestJS backends, React/Next.js frontends, cloud deployments (AWS &amp; GCP),
      and complex third-party integrations including payment gateways and fintech services</strong>.
      I have also built and scaled multiple <strong>Shopify public apps serving 100,000+ merchants</strong>,
      handling authentication, billing, webhooks, and real-time storefront integrations.
    </p>
    <p>I believe my experience aligns well with your requirements, particularly in:</p>
    <ul>
      <li>Scalable backend architecture &amp; microservices</li>
      <li>MERN stack &amp; modern frontend frameworks</li>
      <li>Cloud infrastructure and DevOps practices</li>
      <li>Payment, fintech, and API integrations</li>
    </ul>
    <p>I would appreciate the opportunity to discuss how my experience can contribute to your team.</p>
    <p>Please find my resume attached for your review.</p>
    <p>Looking forward to hearing from you.</p>
    <p>
      Best regards,<br />
      ${fromName}<br />
      Software Engineer<br />
      Email: ${contactEmail}<br />
      LinkedIn: ${linkedInUrl}
    </p>
  `,
    },
    possible_openings: {
      subject: "Exploring Backend / Full Stack Engineering Opportunities",
      textBody: `Hi Hiring Team,

I hope you are doing great.

I am reaching out to explore potential Backend or Full-Stack Engineering opportunities at your company that align with my skill set.

I am a Software Engineer with 5+ years of experience building scalable SaaS platforms, fintech systems, and high-traffic e-commerce applications. Recently, I have been leading development of cloud-native platforms using Node.js, NestJS, React/Next.js, AWS, and Google Cloud, along with extensive work in Shopify app development and payment integrations.

Some highlights of my experience include:
- Leading a team delivering secure fintech platforms handling real-time transactions
- Building Shopify apps used by thousands of merchants worldwide
- Designing scalable APIs and microservices architectures
- Deploying production systems with Docker, CI/CD, and cloud infrastructure

I would love to connect and learn about any current or upcoming roles where my background could add value to your engineering team.

Thank you for your time, and I look forward to connecting.

Best regards,
${fromName}
Software Engineer
Email: ${contactEmail}
LinkedIn: ${linkedInUrl}`,
      htmlBody: `
    <p>Hi Hiring Team,</p>
    <p>I hope you are doing great.</p>
    <p>
      I am reaching out to explore potential <strong>Backend or Full-Stack Engineering opportunities</strong>
      at <strong>your company</strong> that align with my skill set.
    </p>
    <p>
      I am a Software Engineer with <strong>5+ years of experience</strong> building scalable SaaS
      platforms, fintech systems, and high-traffic e-commerce applications. Recently, I have been
      leading development of cloud-native platforms using <strong>Node.js, NestJS, React/Next.js,
      AWS, and Google Cloud</strong>, along with extensive work in
      <strong>Shopify app development and payment integrations</strong>.
    </p>
    <p>Some highlights of my experience include:</p>
    <ul>
      <li>Leading a team delivering secure fintech platforms handling real-time transactions</li>
      <li>Building Shopify apps used by thousands of merchants worldwide</li>
      <li>Designing scalable APIs and microservices architectures</li>
      <li>Deploying production systems with Docker, CI/CD, and cloud infrastructure</li>
    </ul>
    <p>
      I would love to connect and learn about any current or upcoming roles where my background
      could add value to your engineering team.
    </p>
    <p>Thank you for your time, and I look forward to connecting.</p>
    <p>
      Best regards,<br />
      ${fromName}<br />
      Software Engineer<br />
      Email: ${contactEmail}<br />
      LinkedIn: ${linkedInUrl}
    </p>
  `,
    },
  };

  const selectedTemplate = templates[templateType];
  const { subject, textBody, htmlBody } = selectedTemplate;

  const uniqueRecipients = [...new Set(hrEmails.map((e) => e.trim().toLowerCase()))];

  console.log(`Recipients loaded: ${uniqueRecipients.length}`);
  console.log(`Mode: ${dryRun ? "DRY RUN (no email sent)" : "LIVE SEND"}`);
  console.log(`Template: ${templateType}`);

  let success = 0;
  let failed = 0;

  for (const to of uniqueRecipients) {
    const mailOptions = {
      from: `"${fromName}" <${mailUser}>`,
      to,
      subject,
      text: textBody,
      html: htmlBody,
      attachments: [
        {
          filename: path.basename(resumePath),
          path: resumePath,
        },
      ],
    };

    try {
      if (dryRun) {
        console.log(`[DRY RUN] Would send to ${to}`);
      } else {
        await transporter.sendMail(mailOptions);
        console.log(`[SENT] ${to}`);
      }
      success += 1;
    } catch (error) {
      failed += 1;
      console.error(`[FAILED] ${to}: ${error.message}`);
    }

    if (sendDelayMs > 0) {
      await delay(sendDelayMs);
    }
  }

  console.log("\nDone.");
  console.log(`Successful: ${success}`);
  console.log(`Failed: ${failed}`);
}

main().catch((error) => {
  console.error(`Error: ${error.message}`);
  process.exit(1);
});
