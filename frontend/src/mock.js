// Mock data for Cybersecurity Portfolio

export const portfolioData = {
  hero: {
    name: "Your Name",
    title: "Cybersecurity Specialist",
    subtitle: "Cloud Security | Network Security | Penetration Testing",
    description: "Protecting digital assets through comprehensive security strategies, cloud infrastructure hardening, and ethical hacking expertise.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&h=800&fit=crop"
  },
  
  about: {
    title: "About Me",
    description: "Experienced cybersecurity professional specializing in cloud security architecture, network defense, and penetration testing. With deep expertise in Azure and AWS environments, I help organizations identify vulnerabilities, implement robust security controls, and maintain compliance with industry standards.",
    yearsExperience: "5+",
    projectsCompleted: "50+",
    certificationsEarned: "8"
  },
  
  skills: {
    categories: [
      {
        name: "Cloud Security",
        items: ["Microsoft Azure", "AWS (Amazon Web Services)", "Azure Security Center", "AWS IAM", "Cloud Infrastructure", "Security Compliance"]
      },
      {
        name: "Network Security",
        items: ["Firewall Configuration", "IDS/IPS", "VPN", "Network Segmentation", "SIEM", "Traffic Analysis"]
      },
      {
        name: "Penetration Testing",
        items: ["Metasploit", "Burp Suite", "Nmap", "Wireshark", "OWASP Top 10", "Vulnerability Assessment"]
      },
      {
        name: "Security Tools",
        items: ["Kali Linux", "Splunk", "Nessus", "Qualys", "CrowdStrike", "Defender ATP"]
      }
    ]
  },
  
  projects: [
    {
      id: 1,
      title: "Multi-Cloud Security Architecture",
      description: "Designed and implemented comprehensive security architecture spanning Azure and AWS environments, including identity management, network security, and compliance automation.",
      technologies: ["Azure", "AWS", "Terraform", "Security Center"],
      image: "https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?w=600&h=400&fit=crop",
      category: "Cloud Security"
    },
    {
      id: 2,
      title: "Enterprise Penetration Testing Framework",
      description: "Developed automated penetration testing framework for continuous security assessment, reducing vulnerability detection time by 60%.",
      technologies: ["Python", "Metasploit", "Nmap", "Custom Scripts"],
      image: "https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?w=600&h=400&fit=crop",
      category: "Penetration Testing"
    },
    {
      id: 3,
      title: "Zero Trust Network Implementation",
      description: "Led zero trust network architecture implementation for enterprise with 5000+ endpoints, implementing micro-segmentation and continuous authentication.",
      technologies: ["Azure AD", "Conditional Access", "MFA", "Network Segmentation"],
      image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=600&h=400&fit=crop",
      category: "Network Security"
    },
    {
      id: 4,
      title: "Automated Vulnerability Scanner",
      description: "Built custom vulnerability scanning system with automated reporting and remediation recommendations, scanning 200+ assets daily.",
      technologies: ["Python", "Nessus API", "Docker", "PostgreSQL"],
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&h=400&fit=crop",
      category: "Security Tools"
    }
  ],
  
  experience: [
    {
      id: 1,
      role: "Senior Security Engineer",
      company: "Tech Solutions Inc.",
      period: "2022 - Present",
      description: "Lead cloud security initiatives, conduct penetration testing, and manage security operations across Azure and AWS environments.",
      achievements: [
        "Reduced security incidents by 75% through proactive monitoring",
        "Implemented zero-trust architecture for 5000+ endpoints",
        "Led security training program for 100+ developers"
      ]
    },
    {
      id: 2,
      role: "Cybersecurity Analyst",
      company: "SecureNet Solutions",
      period: "2020 - 2022",
      description: "Performed network security assessments, vulnerability management, and incident response for enterprise clients.",
      achievements: [
        "Conducted 50+ penetration testing engagements",
        "Identified and remediated critical vulnerabilities",
        "Developed security automation scripts"
      ]
    },
    {
      id: 3,
      role: "Network Security Specialist",
      company: "Global Finance Corp",
      period: "2018 - 2020",
      description: "Managed firewall configurations, IDS/IPS systems, and network monitoring for financial services infrastructure.",
      achievements: [
        "Maintained 99.9% network uptime",
        "Implemented advanced threat detection systems",
        "Achieved PCI-DSS compliance"
      ]
    }
  ],
  
  certifications: [
    {
      id: 1,
      name: "Microsoft Certified: Azure Security Engineer Associate",
      issuer: "Microsoft",
      year: "2023",
      icon: "Shield"
    },
    {
      id: 2,
      name: "AWS Certified Security - Specialty",
      issuer: "Amazon Web Services",
      year: "2023",
      icon: "Cloud"
    },
    {
      id: 3,
      name: "Certified Ethical Hacker (CEH)",
      issuer: "EC-Council",
      year: "2022",
      icon: "Bug"
    },
    {
      id: 4,
      name: "CompTIA Security+",
      issuer: "CompTIA",
      year: "2021",
      icon: "Lock"
    },
    {
      id: 5,
      name: "Offensive Security Certified Professional (OSCP)",
      issuer: "Offensive Security",
      year: "2022",
      icon: "Target"
    },
    {
      id: 6,
      name: "GIAC Penetration Tester (GPEN)",
      issuer: "GIAC",
      year: "2021",
      icon: "Zap"
    }
  ],
  
  blog: [
    {
      id: 1,
      title: "Securing Multi-Cloud Environments: Best Practices",
      excerpt: "A comprehensive guide to implementing security controls across Azure and AWS platforms, covering identity management, network security, and compliance.",
      date: "2024-01-15",
      readTime: "8 min read",
      category: "Cloud Security"
    },
    {
      id: 2,
      title: "Advanced Penetration Testing Techniques for 2024",
      excerpt: "Explore the latest penetration testing methodologies, tools, and tactics used by security professionals to identify vulnerabilities.",
      date: "2024-01-08",
      readTime: "12 min read",
      category: "Penetration Testing"
    },
    {
      id: 3,
      title: "Zero Trust Architecture: Implementation Guide",
      excerpt: "Step-by-step guide to implementing zero trust principles in enterprise networks, including practical examples and lessons learned.",
      date: "2023-12-20",
      readTime: "10 min read",
      category: "Network Security"
    },
    {
      id: 4,
      title: "Automating Security Operations with Python",
      excerpt: "Learn how to build custom security automation tools using Python, including vulnerability scanners and log analyzers.",
      date: "2023-12-10",
      readTime: "15 min read",
      category: "Security Tools"
    }
  ],
  
  contact: {
    email: "your.email@example.com",
    linkedin: "https://linkedin.com/in/yourprofile",
    github: "https://github.com/yourusername"
  }
};