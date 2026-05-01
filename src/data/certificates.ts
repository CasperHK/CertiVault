export interface Certificate {
  id: string;
  title: string;
  description: string;
  issuer: string;
  recipient: string;
  issuedAt: string;
  category: string;
  /** Hex colour accent for this certificate */
  accentColor: string;
  /** Emoji or short symbol representing the category */
  icon: string;
  /** Pre-generated SHA-256 fingerprint (populated by Rust) */
  fingerprint?: string;
}

export const SAMPLE_CERTIFICATES: Certificate[] = [
  {
    id: 'cert-001',
    title: 'Web Development Excellence',
    description:
      'This certificate is awarded in recognition of outstanding achievement in full-stack web development, demonstrating mastery of modern frameworks, API design, and deployment practices. The recipient has successfully completed a rigorous programme covering React, Node.js, TypeScript, and cloud infrastructure on AWS.',
    issuer: 'TechAcademy International',
    recipient: 'Alex Chen',
    issuedAt: '2024-11-15',
    category: 'Technology',
    accentColor: '#6366f1',
    icon: '💻',
  },
  {
    id: 'cert-002',
    title: 'Blockchain Fundamentals',
    description:
      'Awarded to recognise deep understanding of distributed ledger technology, smart contract development on the Ethereum network, and hands-on experience building decentralised applications (dApps) with Solidity and ethers.js.',
    issuer: 'Web3 Foundation',
    recipient: 'Alex Chen',
    issuedAt: '2025-01-20',
    category: 'Blockchain',
    accentColor: '#f59e0b',
    icon: '⛓️',
  },
  {
    id: 'cert-003',
    title: 'Advanced Rust Systems Programming',
    description:
      'This certificate honours the completion of an advanced curriculum in Rust systems programming. Topics include memory safety, concurrency without data races, async programming with Tokio, and high-performance network service design.',
    issuer: 'Rust Foundation',
    recipient: 'Alex Chen',
    issuedAt: '2025-03-08',
    category: 'Systems',
    accentColor: '#ef4444',
    icon: '🦀',
  },
  {
    id: 'cert-004',
    title: 'Machine Learning Practitioner',
    description:
      'Recognises demonstrated competence in supervised and unsupervised learning algorithms, neural network architecture design, model training, evaluation, and deployment using PyTorch and scikit-learn.',
    issuer: 'DeepLearn Institute',
    recipient: 'Alex Chen',
    issuedAt: '2025-02-14',
    category: 'AI / ML',
    accentColor: '#10b981',
    icon: '🤖',
  },
  {
    id: 'cert-005',
    title: 'UI / UX Design Mastery',
    description:
      'Awarded for exceptional skill in crafting accessible, user-centred digital experiences. The recipient demonstrated expertise in design systems, motion design, Figma prototyping, and usability testing methodologies.',
    issuer: 'Design Council',
    recipient: 'Alex Chen',
    issuedAt: '2024-09-30',
    category: 'Design',
    accentColor: '#ec4899',
    icon: '🎨',
  },
  {
    id: 'cert-006',
    title: 'Cloud Architecture Professional',
    description:
      'This professional certificate validates expertise in designing resilient, cost-effective, and secure cloud solutions on multi-cloud environments (AWS, GCP, Azure). Covers IaC with Terraform, Kubernetes orchestration, and observability best practices.',
    issuer: 'Cloud Professionals Guild',
    recipient: 'Alex Chen',
    issuedAt: '2025-04-01',
    category: 'Cloud',
    accentColor: '#0ea5e9',
    icon: '☁️',
  },
];
