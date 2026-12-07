/**
 * Visible FAQ content, also emitted as FAQPage JSON-LD. Google requires the
 * answers to be present on the page for the structured data to qualify, so
 * this single source feeds both the rendered section and the schema.
 *
 * Questions are phrased the way the queries are actually typed ("who is",
 * "can I hire", "what technologies"), which is what long-tail and voice
 * search match against.
 */
export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: "Who is Joydip Ghosh?",
    answer:
      "Joydip Ghosh is an AI Full Stack Developer based in Kolkata, West Bengal, India. He builds AI-enabled web applications using React, Next.js, TypeScript, Node.js and MongoDB, covering both the frontend interface and the backend APIs that support it."
  },
  {
    question: "What technologies does Joydip Ghosh work with?",
    answer:
      "His core stack is the MERN stack—MongoDB, Express.js, React, and Node.js—along with Next.js, TypeScript, and Tailwind CSS. He also works with REST APIs, WordPress, PHP, Java, and Python, and handles deployment and performance optimization."
  },
  {
    question: "Can I hire Joydip Ghosh as a freelance web developer?",
    answer:
      "Yes. Joydip Ghosh is available for freelance projects, contract work, and full-time roles. He takes on website development, web application development, and React or Next.js projects for clients in Kolkata, elsewhere in India, and around the world. You can reach him through the contact form on this site."
  },
  {
    question: "Where is Joydip Ghosh located?",
    answer:
      "He is based in Kolkata, West Bengal, India, and works with clients locally as well as remotely with teams in other time zones."
  },
  {
    question: "What kind of projects does Joydip Ghosh build?",
    answer:
      "His portfolio includes e-commerce platforms, management systems, healthcare and sustainability applications, booking platforms, and currency tools. Projects range from responsive frontend experiences to full-stack applications with backend APIs and deployment."
  },
  {
    question: "How can I see Joydip Ghosh's resume?",
    answer:
      "The full resume is available to preview in the browser or download as a PDF from the resume page of this portfolio."
  }
];
