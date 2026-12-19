/**
 * Project cards.
 *
 * Fields:
 *   id          unique key / anchor
 *   title       project name
 *   status      "live" | "deployed" | "lab" (drives the badge style)
 *   statusLabel visible badge text
 *   outcome     one-line outcome / result
 *   description supporting detail
 *   tags        stack tags
 *   liveUrl     "" when there is no public live link
 *   repoUrl     "" when the repository is not public yet
 *
 * PLACEHOLDERS TO FILL:
 *   - add repoUrl / liveUrl for the AWS EC2 project and network-lab-sim when
 *     public links exist
 */
export const PROJECTS = [
  {
    id: "netforge",
    title: "NetForge",
    status: "live",
    statusLabel: "live",
    outcome:
      "A self-paced networking course with 9 modules and 50+ lessons, quizzes, and per-user progress tracking.",
    description:
      "Interactive learning platform for computer networking (IP addressing, subnetting, protocols, routing, OSI model, and more). Features JWT cookie auth with bcrypt hashing, gamification (streaks and badges), a printable certificate, and an admin panel.",
    liveUrl: "https://netforge-web-n3a6.onrender.com",
    repoUrl: "https://github.com/httpad4/netforge.web",
    tags: [
      "Node.js",
      "Express",
      "SQLite",
      "JWT",
      "bcrypt",
      "JavaScript",
      "CSS",
    ],
  },
  {
    id: "aws-ec2-linux-web-server",
    title: "Linux Web Server Deployment on AWS EC2",
    status: "deployed",
    statusLabel: "deployed",
    outcome:
      "A public static site served by Nginx from an Ubuntu EC2 instance, deployed from GitHub over SSH/SCP.",
    description:
      "Provisioned an Ubuntu EC2 instance with a security group for public HTTP access and configured Nginx to serve the site.",
    liveUrl: "",
    repoUrl: "",
    tags: ["EC2", "Nginx", "SSH", "GitHub"],
  },
  {
    id: "network-lab-sim",
    title: "network-lab-sim",
    status: "lab",
    statusLabel: "lab",
    outcome:
      "A simulated multi-subnet topology for practicing routing, switching, and subnetting.",
    description:
      "Built in GNS3 and Cisco Packet Tracer, the lab simulates a multi-subnet network topology for hands-on routing, switching, and subnetting practice.",
    liveUrl: "",
    repoUrl: "",
    tags: ["GNS3", "Packet Tracer", "Networking"],
  },
];
