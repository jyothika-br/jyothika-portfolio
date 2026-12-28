// Centralized portfolio data for easy editing by Jyothika BR.
// Simply update the values below (for example: LinkedIn URL, profile photo path,
// resume PDF path, project screenshots, certificate images, or contact form endpoint).

export const PERSONAL_INFO = {
  name: 'Jyothika BR',
  initials: 'JB',
  professionalTitle: 'MCA Graduate | Aspiring Cloud & DevOps Engineer',
  heroGreeting: "Hi, I'm Jyothika BR",
  heroSubtitle: 'Cloud & DevOps Enthusiast',
  heroIntro:
    "I'm an MCA graduate interested in Cloud Computing, DevOps and Networking. I enjoy learning new technologies and building practical projects using AWS, Linux and Terraform.",
  statusBadge: 'Fresher · Open to Entry-Level Opportunities',
  location: 'Davangere, Karnataka, India',
  email: 'jyothikabr2002@gmail.com',
  github: 'https://github.com/jyothika-br',
  // Leave empty until ready, then paste your full LinkedIn URL, e.g.:
  // linkedin: 'https://www.linkedin.com/in/your-handle'
  linkedin: 'https://www.linkedin.com/in/jyothika-br-0031573ab/',
  // Place your photo inside /public/profile.jpg and update this to '/profile.jpg'
  profileImage: '',
  // Place your resume inside /public/Jyothika_resume.pdf and update this to '/Jyothika_resume.pdf'
  resumeUrl: '/Jyothika_resume.pdf',
  // Optional: Add a real Formspree (or similar) endpoint to enable direct form submission.
  // While empty, the form validates input and provides honest email/copy actions instead of faking success.
  contactFormEndpoint: '',
};

export const ABOUT_PARAGRAPHS = [
  'I am an MCA graduate with an interest in Cloud Computing and DevOps. I have learned AWS services, Linux, Terraform and networking fundamentals through training and practical exercises.',
  'I have worked on a Machine Learning-based Fertilizer Recommendation System and an AWS Cloud Security Monitoring and Alerting project.',
  'I am currently improving my technical skills and looking for opportunities to start my career in Cloud Support, IT Support or Junior DevOps.',
];

export const TARGET_ROLES = [
  'Cloud Support',
  'IT Support',
  'Junior DevOps',
];

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Networking', href: '#networking' },
  { label: 'Contact', href: '#contact' },
];

// Technical skills intentionally exclude Python, AWS CLI, MySQL, Docker, Kubernetes, and Jenkins.
// No percentage bars are used — skills are presented honestly as categorized cards.
export const SKILL_CATEGORIES = [
  {
    id: 'cloud',
    title: 'Cloud Computing',
    subtitle: 'Core AWS services learned through training and hands-on exercises',
    accent: 'cyan',
    skills: [
      { name: 'AWS EC2', icon: 'Server', note: 'Virtual compute' },
      { name: 'AWS S3', icon: 'HardDrive', note: 'Object storage' },
      { name: 'AWS IAM', icon: 'ShieldCheck', note: 'Access control' },
      { name: 'AWS VPC', icon: 'Network', note: 'Cloud networking' },
      { name: 'AWS Lambda', icon: 'Zap', note: 'Serverless functions' },
      { name: 'AWS SNS', icon: 'BellRing', note: 'Email notifications' },
      { name: 'AWS CloudTrail', icon: 'FileSearch', note: 'API activity logs' },
      { name: 'AWS EventBridge', icon: 'GitBranch', note: 'Event routing' },
      { name: 'AWS CloudWatch', icon: 'Activity', note: 'Monitoring & logs' },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & Tools',
    subtitle: 'Infrastructure as Code and version control fundamentals',
    accent: 'blue',
    skills: [
      { name: 'Terraform', icon: 'Layers', note: 'Infrastructure as Code' },
      { name: 'Git', icon: 'GitCommitHorizontal', note: 'Version control' },
      { name: 'GitHub', icon: 'FolderGit2', note: 'Code hosting' },
    ],
  },
  {
    id: 'os',
    title: 'Operating Systems',
    subtitle: 'Linux environment familiarity for cloud & server tasks',
    accent: 'cyan',
    skills: [
      { name: 'Linux', icon: 'Terminal', note: 'CLI & system basics' },
      { name: 'Ubuntu', icon: 'Cpu', note: 'Linux distribution' },
    ],
  },
  {
    id: 'networking',
    title: 'Networking',
    subtitle: 'Foundational concepts behind cloud and internet connectivity',
    accent: 'blue',
    skills: [
      { name: 'IP Addressing', icon: 'Globe', note: 'Public & private IPs' },
      { name: 'DNS', icon: 'Signpost', note: 'Name resolution' },
      { name: 'Basic Networking Concepts', icon: 'Waypoints', note: 'Connectivity basics' },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'fertilizer-recommendation',
    title: 'Explainable Fertilizer Recommendation System',
    category: 'MCA Academic Project',
    badgeTone: 'blue',
    description:
      'An MCA academic project developed using Machine Learning to recommend suitable fertilizers based on soil and crop information. The system uses XGBoost for prediction, SHAP for model explainability and Semantic Retrieval for supporting recommendations.',
    techLabel: 'Technologies Used',
    technologies: [
      'Python',
      'Flask',
      'XGBoost',
      'SHAP',
      'Semantic Retrieval',
      'MySQL',
    ],
    features: [
      'Fertilizer recommendation',
      'Machine Learning prediction',
      'SHAP-based explainability',
      'User registration and login',
      'Fertilizer store management',
    ],
    githubUrl: 'https://github.com/jyothika-br/explainable-fertilizer-recommendation',
    // Place screenshot inside /public/projects/fertilizer-app.png and set image below:
    image: '',
    imagePlaceholderLabel: 'Application Screenshot Placeholder',
    imagePlaceholderHint: 'Drop your UI screenshot in public/projects/fertilizer-app.png',
    visualType: 'fertilizer',
  },
  {
    id: 'aws-security-monitoring',
    title: 'Real-Time Cloud Security Monitoring and Alerting System Using AWS',
    category: 'Internship Project',
    badgeTone: 'cyan',
    description:
      'An AWS Cloud Security Monitoring project developed during my Cloud Computing internship. It monitors selected AWS activities and sends email notifications when matching security-related events are detected.',
    techLabel: 'AWS Services Used',
    technologies: [
      'AWS CloudTrail',
      'Amazon EventBridge',
      'AWS Lambda',
      'Amazon SNS',
      'Amazon S3',
      'Amazon CloudWatch',
      'AWS IAM',
      'Amazon EC2',
    ],
    features: [
      'AWS activity monitoring',
      'Event detection',
      'Automated Lambda processing',
      'Email notifications through SNS',
      'Security event storage in S3',
      'Monitoring using CloudWatch',
    ],
    githubUrl: '',
    githubNote: 'Internship Project — Source code is not currently published.',
    // Place architecture diagram inside /public/projects/aws-security-arch.png and set image below:
    image: '',
    imagePlaceholderLabel: 'Architecture Diagram Placeholder',
    imagePlaceholderHint: 'Drop your AWS diagram in public/projects/aws-security-arch.png',
    visualType: 'aws-security',
  },
];

export const INTERNSHIP_AND_TRAINING = [
  {
    id: 'cloud-internship',
    role: 'Cloud Computing Internship',
    institution: 'Cloud Institution',
    duration: '23 April 2026 – 27 May 2026',
    type: 'Internship',
    description:
      'Completed a one-month Cloud Computing internship involving AWS Cloud concepts and a Cloud Security Monitoring and Alerting project.',
    highlights: ['AWS Cloud Concepts', 'Cloud Security Monitoring & Alerting Project'],
  },
  {
    id: 'cloud-masters',
    role: 'Cloud Masters Program Training',
    institution: 'Networkers Home, Bangalore',
    duration: '3 October 2023 – 30 April 2024',
    type: 'Training',
    description:
      'Completed structured training focused on cloud computing and networking fundamentals.',
    highlights: ['Cloud Computing', 'Networking Fundamentals'],
  },
];

export const EDUCATION = [
  {
    id: 'mca',
    degree: 'MCA – 2026',
    fullTitle: 'Master of Computer Applications',
    institution: 'GM University, Davangere.',
    year: '2026',
  },
  {
    id: 'bca',
    degree: 'BCA – 2023',
    fullTitle: 'Bachelor of Computer Applications',
    institution: 'Bapuji Institute of Hi-Tech Education, Davangere.',
    year: '2023',
  },
];

// Do NOT invent certificate IDs or verification links.
export const CERTIFICATIONS = [
  {
    id: 'cert-internship',
    title: 'Cloud Computing Internship',
    issuer: 'Cloud Institution',
    period: '23 April 2026 – 27 May 2026',
    // Place certificate image at /public/certificates/cloud-internship.png and update below:
    image: '',
    placeholderHint: 'public/certificates/cloud-internship.png',
  },
  {
    id: 'cert-cloud-masters',
    title: 'Cloud Masters Program Training',
    issuer: 'Networkers Home',
    period: '3 October 2023 – 30 April 2024',
    // Place certificate image at /public/certificates/cloud-masters.png and update below:
    image: '',
    placeholderHint: 'public/certificates/cloud-masters.png',
  },
];

export const NETWORKING_TOPICS = [
  {
    id: 'ip-address',
    title: 'What is an IP address?',
    shortLabel: 'IP Address',
    summary:
      'An IP (Internet Protocol) address is a unique numerical label assigned to a device connected to a network so that data knows where to come from and where to go.',
    keyPoints: [
      'Acts like a postal address for computers, servers, and cloud instances.',
      'IPv4 uses four numbers separated by dots (for example: 192.168.1.10).',
      'Helps route packets accurately across local networks and the internet.',
    ],
    diagram: 'ip',
  },
  {
    id: 'dns',
    title: 'DNS basics',
    shortLabel: 'DNS',
    summary:
      'DNS (Domain Name System) translates human-readable website names like example.com into IP addresses that computers and servers use to communicate.',
    keyPoints: [
      'Often called the phonebook of the internet.',
      'Saves users from memorizing numerical IP addresses.',
      'Checks cache and DNS servers to return the matching IP quickly.',
    ],
    diagram: 'dns',
  },
  {
    id: 'public-private-ip',
    title: 'Public and private IP addresses',
    shortLabel: 'Public vs Private',
    summary:
      'Private IPs are used for internal communication inside a local network (home, office, or AWS VPC). Public IPs are globally unique and allow communication over the internet.',
    keyPoints: [
      'Private IP examples: 10.x.x.x, 172.16.x.x – 172.31.x.x, 192.168.x.x.',
      'Public IPs are reachable from outside your private network.',
      'Keeping servers on private IPs reduces direct exposure to the internet.',
    ],
    diagram: 'public-private',
  },
  {
    id: 'basic-concepts',
    title: 'Basic networking concepts',
    shortLabel: 'Core Concepts',
    summary:
      'Networks rely on a few simple building blocks working together so devices can exchange information reliably and securely.',
    keyPoints: [
      'IP & Subnets group devices into organized network ranges.',
      'Ports identify which application handles incoming traffic (like 22 for SSH, 80 for HTTP, 443 for HTTPS).',
      'Firewalls / Security Groups decide which traffic is allowed or blocked.',
    ],
    diagram: 'basics',
  },
  {
    id: 'aws-vpc-ec2',
    title: 'How networking connects with AWS VPC and EC2',
    shortLabel: 'AWS VPC & EC2',
    summary:
      'In AWS, a VPC (Virtual Private Cloud) is your own isolated virtual network. EC2 instances live inside subnets within that VPC and follow its routing and firewall rules.',
    keyPoints: [
      'VPC defines your private IP address range (CIDR block).',
      'Subnets organize EC2 instances into public or private network segments.',
      'Internet Gateway & Route Tables let public subnets reach the internet, while Security Groups filter traffic to each EC2 instance.',
    ],
    diagram: 'vpc',
  },
];
