/**
 * Credential cards for the static grid.
 *
 * `logo` maps to an icon component in src/pages/Certifications.jsx. Every
 * credential below is certified; a card without a `url` renders no link and
 * no placeholder notice.
 *
 * PLACEHOLDERS TO FILL:
 *   - Oracle: replace the bit.ly shortener with the direct credential URL
 *   - Microsoft Azure Fundamentals + freeCodeCamp Back-End Development and
 *     APIs: add the credential URL once it is available
 */
export const CERTIFICATIONS = [
  {
    id: "oracle-oci-foundations",
    title: "Oracle Cloud Infrastructure Certified Foundations Associate",
    issuer: "Oracle",
    logo: "oracle",
    url: "https://bit.ly/4gbvjVl",
  },
  {
    id: "cisco-python-essentials",
    title: "Python Essentials",
    issuer: "Cisco Networking Academy",
    logo: "cisco",
    url: "https://www.credly.com/earner/earned/badge/18f4620f-a113-473a-8c26-44a51f03c9f3",
  },
  {
    id: "microsoft-azure-fundamentals",
    title: "Microsoft Certified: Azure Fundamentals",
    issuer: "Microsoft (via TESDA)",
    logo: "microsoft",
    url: "",
  },
  {
    id: "freecodecamp-backend-apis",
    title: "Back-End Development and APIs",
    issuer: "freeCodeCamp",
    logo: "freecodecamp",
    url: "",
  },
];
