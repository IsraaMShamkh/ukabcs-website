export interface MembershipTier {
  id: string;
  name: string;
  price: string;
  billingPeriod: string;
  eligibility: string;
  popular?: boolean;
  shortDescription: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface MembershipStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface MembershipFAQ {
  question: string;
  answer: string;
}

export const membershipConfig = {
  hero: {
    eyebrow: "Global Academic Society",
    title: "UKABCS Academic Membership",
    description: "Connect with leading researchers, discover verified partner offers, use the UKABCS compute cluster and cloud, and save on research subscriptions.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=90&w=2200&auto=format&fit=crop",
  },

  whatItMeans: {
    title: "What UKABCS Membership Means for Your Research",
    subtitle: "Real computing infrastructure and lower subscription costs for computational biology, chemoinformatics and life science researchers.",
    paragraphs: [
      "The UK Organisation for Biotechnology and Computational Science (UKABCS) is a UK-registered non-profit academic society dedicated to advancing computational biology and biotechnology research.",
      "Membership gives you access to the UKABCS compute cluster and cloud allocations, and discounts on subscriptions: software, training, publishing and conference services from verified partners.",
      "Membership is separate from UKABCS grants. Grants are awarded only through open calls in the UKABCS Portal, judged on each application; being a member never places anyone into a grant."
    ],
    highlights: [
      "Access to the UKABCS compute cluster and cloud allocations",
      "Discounts on software, training and cloud subscriptions",
      "Partner discounts for publishing and conference services",
      "Official membership certificate and digital credential"
    ]
  },

  sharedInfrastructure: {
    title: "Shared Academic Infrastructure & Compute Access",
    subtitle: "High-performance compute allocations and verified tools for member research groups.",
    items: [
      {
        title: "High-Performance Compute",
        description: "Access dedicated GPU cluster allocations and Google Colab enterprise instances for molecular dynamics simulations and virtual screening."
      },
      {
        title: "Bioinformatics Software Suite",
        description: "Verified computational tools, cheminformatics databases, and automated pipeline scripts tailored for life science research."
      },
      {
        title: "ClientFlow CRM Research Management",
        description: "Streamlined research project tracking, dataset hosting, and team collaboration tools."
      }
    ]
  },

  steps: [
    {
      stepNumber: 1,
      title: "Select Membership Tier",
      description: "Choose the tier that matches your status: Student, Early Career, Professional Researcher or Institution / Lab. Fellowship is by nomination."
    },
    {
      stepNumber: 2,
      title: "Apply in the UKABCS Portal",
      description: "Fill in the short membership application (about 10 minutes). We check it and email you the payment link for your tier."
    },
    {
      stepNumber: 3,
      title: "Receive Credentials & Card",
      description: "Get your official UKABCS Membership ID card, digital credentials, and instant access to partner benefits."
    },
    {
      stepNumber: 4,
      title: "Use Compute & Discounts",
      description: "Get your compute cluster and cloud allocation, claim your subscription discounts, and receive member announcements."
    }
  ] as MembershipStep[],

  // Annual fees set against what UK learned societies in the life sciences charge (e.g. Biochemical Society
  // undergraduate £19/yr; full memberships of UK biology and chemistry societies roughly £100–£200/yr).
  tiers: [
    {
      id: "student",
      name: "Student Member",
      price: "£25",
      billingPeriod: "per year",
      eligibility: "Undergraduate, Master and PhD students",
      shortDescription: "For students in the life sciences who want real computing power for their projects.",
      features: [
        "Student allocation on the UKABCS compute cluster",
        "Cloud notebook access for coursework and projects",
        "Discounts on training courses and software subscriptions",
        "Official Student Membership Certificate"
      ],
      ctaLabel: "Apply for Student Membership",
      ctaHref: "https://portal.ukabcs.co.uk/apply/ukabcs-membership?tier=student"
    },
    {
      id: "early-career",
      name: "Early Career Researcher",
      price: "£60",
      billingPeriod: "per year",
      eligibility: "Postdocs and researchers up to 5 years after PhD",
      shortDescription: "For researchers building their own computational work.",
      features: [
        "Standard allocation on the UKABCS compute cluster",
        "Cloud compute allocation for simulations and screening",
        "Discounts on software, cloud and publishing subscriptions",
        "Official Member Credential & Digital Badge"
      ],
      ctaLabel: "Join as Early Career Member",
      ctaHref: "https://portal.ukabcs.co.uk/apply/ukabcs-membership?tier=early-career"
    },
    {
      id: "professional",
      name: "Professional Researcher",
      price: "£120",
      billingPeriod: "per year",
      popular: true,
      eligibility: "Lecturers, academic staff and senior researchers",
      shortDescription: "For academic staff and established researchers.",
      features: [
        "Priority allocation on the UKABCS compute cluster (GPU)",
        "Larger cloud compute allocation",
        "Discounts on software, cloud, publishing and conference subscriptions",
        "Invitation to serve on the Peer Review Board",
        "Official Member Credential & Digital Badge"
      ],
      ctaLabel: "Join as Professional Member",
      ctaHref: "https://portal.ukabcs.co.uk/apply/ukabcs-membership?tier=professional"
    },
    {
      id: "institution",
      name: "Institution / Lab Member",
      price: "£600",
      billingPeriod: "per year",
      eligibility: "Research groups, labs and departments",
      shortDescription: "One membership for a whole research group or lab.",
      features: [
        "Covers up to 10 lab members and students",
        "Shared group allocation on the compute cluster and cloud",
        "Group discounts on software and training subscriptions",
        "Partner discounts for publishing and conference services",
        "Institutional listing on the UKABCS Portal"
      ],
      ctaLabel: "Join as Institution / Lab",
      ctaHref: "https://portal.ukabcs.co.uk/apply/ukabcs-membership?tier=institution"
    },
    {
      id: "fellow",
      name: "UKABCS Fellow (FUKABCS)",
      price: "£180",
      billingPeriod: "per year, after election",
      eligibility: "Distinguished senior academics, by nomination",
      shortDescription: "Fellowship is by nomination. A nominee who is elected then pays the annual Fellow fee.",
      features: [
        "Nominated by a UKABCS Fellow or member, then reviewed",
        "Use of the post-nominal FUKABCS once elected and paid",
        "Seat on the UKABCS Scientific Advisory Board",
        "All Professional Researcher compute and discount benefits"
      ],
      ctaLabel: "Nominate a Fellow",
      ctaHref: "https://portal.ukabcs.co.uk/apply/ukabcs-membership?tier=fellow-nomination"
    }
  ] as MembershipTier[],

  peerReviewBoard: {
    title: "Scientific Integrity & Peer Review Board",
    subtitle: "Join our international panel of academic reviewers shaping computational biology research.",
    description: "UKABCS members are invited to serve on assessment panels and peer-review editorial boards. Reviewers receive official accreditation and institutional recognition.",
    ctaText: "Apply for Peer Review Board",
    ctaHref: "https://portal.ukabcs.co.uk/apply/volunteer-peer-review-board"
  },

  faqs: [
    {
      question: "Does membership give me a grant?",
      answer: "No. Membership never places anyone into a grant. UKABCS grants are awarded only through open calls in the UKABCS Portal, and every application is judged on its own merit, whether or not the applicant is a member."
    },
    {
      question: "Who is eligible to become a UKABCS member?",
      answer: "Membership is open to researchers, university faculty, PhD candidates, undergraduate students, and industry professionals in computational biology, bioinformatics, chemoinformatics, biotechnology, and related life sciences worldwide."
    },
    {
      question: "How do I access partner discounts and HPC credits?",
      answer: "Once your membership is verified, you can log in or use your unique UKABCS Member ID to claim partner offers, compute vouchers, and software discounts listed in the Member Benefits Directory."
    },
    {
      question: "What are the renewal terms for annual memberships?",
      answer: "All memberships are annual. We email you before your renewal date; you can renew or stop at any time by contacting the UKABCS Secretariat."
    },
    {
      question: "How do partner publishing discounts work?",
      answer: "Active members can use the current verified offers listed in the Member Benefits Marketplace. Discount availability and any time-limited partner offer are announced separately by UKABCS."
    }
  ] as MembershipFAQ[]
};
