import { type Expert, type InsertExpert, type Service, type InsertService, type Testimonial, type InsertTestimonial } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<any | undefined>;
  getUserByUsername(username: string): Promise<any | undefined>;
  createUser(user: any): Promise<any>;
  
  // Expert methods
  getAllExperts(): Promise<Expert[]>;
  getExpertById(id: string): Promise<Expert | undefined>;
  getExpertsByCategory(category: string): Promise<Expert[]>;
  searchExperts(query: string): Promise<Expert[]>;
  createExpert(expert: InsertExpert): Promise<Expert>;
  
  // Service methods
  getServicesByExpertId(expertId: string): Promise<Service[]>;
  createService(service: InsertService): Promise<Service>;
  
  // Testimonial methods
  getTestimonialsByExpertId(expertId: string): Promise<Testimonial[]>;
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;
}

export class MemStorage implements IStorage {
  private users: Map<string, any>;
  private experts: Map<string, Expert>;
  private services: Map<string, Service>;
  private testimonials: Map<string, Testimonial>;

  constructor() {
    this.users = new Map();
    this.experts = new Map();
    this.services = new Map();
    this.testimonials = new Map();
    
    // Initialize with dummy data
    this.initializeDummyExperts();
    this.initializeDummyServices();
    this.initializeDummyTestimonials();
  }

  private initializeDummyExperts() {
    const dummyExperts: InsertExpert[] = [
      {
        name: "Michael Rodriguez",
        title: "Senior Business Strategy Consultant",
        description: "15+ years helping Fortune 500 companies optimize operations and accelerate growth through strategic consulting and implementation.",
        hourlyRate: "150.00",
        rating: "4.9",
        reviewCount: 127,
        category: "business",
        skills: ["Strategy", "Operations", "Growth"],
        imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        availability: "available",
        verified: true,
        location: "New York, NY",
        experience: 15
      },
      {
        name: "Sarah Chen",
        title: "Full-Stack Developer & Cloud Architect",
        description: "Specialized in building scalable web applications and cloud infrastructure. Expert in React, Node.js, AWS, and modern development practices.",
        hourlyRate: "120.00",
        rating: "4.8",
        reviewCount: 89,
        category: "technology",
        skills: ["React", "Node.js", "AWS"],
        imageUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        availability: "busy",
        verified: true,
        location: "San Francisco, CA",
        experience: 8
      },
      {
        name: "David Thompson",
        title: "Creative Director & Brand Strategist",
        description: "Award-winning creative director with 12 years of experience building memorable brands for startups and established companies worldwide.",
        hourlyRate: "180.00",
        rating: "5.0",
        reviewCount: 156,
        category: "design",
        skills: ["Branding", "UI/UX", "Design Strategy"],
        imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        availability: "available",
        verified: true,
        location: "London, UK",
        experience: 12
      },
      {
        name: "Amanda Foster",
        title: "Digital Marketing Strategist",
        description: "Certified digital marketing expert specializing in performance marketing, SEO, and conversion optimization with proven track record.",
        hourlyRate: "95.00",
        rating: "4.7",
        reviewCount: 73,
        category: "marketing",
        skills: ["SEO", "PPC", "Analytics"],
        imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        availability: "available",
        verified: true,
        location: "Austin, TX",
        experience: 6
      },
      {
        name: "Robert Kim",
        title: "CFO & Financial Strategist",
        description: "Former Fortune 500 CFO with expertise in financial planning, investment strategies, and business valuation for growing companies.",
        hourlyRate: "200.00",
        rating: "4.9",
        reviewCount: 94,
        category: "finance",
        skills: ["Finance", "Valuation", "Investment"],
        imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        availability: "available",
        verified: true,
        location: "Chicago, IL",
        experience: 20
      },
      {
        name: "Jennifer Walsh",
        title: "Corporate Attorney & Legal Advisor",
        description: "Experienced corporate lawyer specializing in startup law, intellectual property, and business compliance with 18+ years of practice.",
        hourlyRate: "250.00",
        rating: "4.8",
        reviewCount: 112,
        category: "legal",
        skills: ["Corporate Law", "IP", "Compliance"],
        imageUrl: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        availability: "busy",
        verified: true,
        location: "Boston, MA",
        experience: 18
      }
    ];

    dummyExperts.forEach(expert => {
      const id = randomUUID();
      const fullExpert: Expert = {
        ...expert,
        id,
        location: expert.location || null,
        verified: expert.verified || false,
        reviewCount: expert.reviewCount || 0,
        createdAt: new Date()
      };
      this.experts.set(id, fullExpert);
    });
  }

  async getUser(id: string): Promise<any | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<any | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: any): Promise<any> {
    const id = randomUUID();
    const user = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllExperts(): Promise<Expert[]> {
    return Array.from(this.experts.values());
  }

  async getExpertById(id: string): Promise<Expert | undefined> {
    return this.experts.get(id);
  }

  async getExpertsByCategory(category: string): Promise<Expert[]> {
    return Array.from(this.experts.values()).filter(
      expert => expert.category === category
    );
  }

  async searchExperts(query: string): Promise<Expert[]> {
    const lowercaseQuery = query.toLowerCase();
    return Array.from(this.experts.values()).filter(expert =>
      expert.name.toLowerCase().includes(lowercaseQuery) ||
      expert.title.toLowerCase().includes(lowercaseQuery) ||
      expert.description.toLowerCase().includes(lowercaseQuery) ||
      expert.skills.some(skill => skill.toLowerCase().includes(lowercaseQuery))
    );
  }

  async createExpert(insertExpert: InsertExpert): Promise<Expert> {
    const id = randomUUID();
    const expert: Expert = {
      ...insertExpert,
      id,
      location: insertExpert.location || null,
      verified: insertExpert.verified || false,
      reviewCount: insertExpert.reviewCount || 0,
      createdAt: new Date()
    };
    this.experts.set(id, expert);
    return expert;
  }

  // Service methods
  async getServicesByExpertId(expertId: string): Promise<Service[]> {
    return Array.from(this.services.values()).filter(
      service => service.expertId === expertId
    );
  }

  async createService(insertService: InsertService): Promise<Service> {
    const id = randomUUID();
    const service: Service = {
      ...insertService,
      id,
      createdAt: new Date()
    };
    this.services.set(id, service);
    return service;
  }

  // Testimonial methods
  async getTestimonialsByExpertId(expertId: string): Promise<Testimonial[]> {
    return Array.from(this.testimonials.values()).filter(
      testimonial => testimonial.expertId === expertId
    );
  }

  async createTestimonial(insertTestimonial: InsertTestimonial): Promise<Testimonial> {
    const id = randomUUID();
    const testimonial: Testimonial = {
      ...insertTestimonial,
      id,
      clientTitle: insertTestimonial.clientTitle || null,
      projectType: insertTestimonial.projectType || null,
      createdAt: new Date()
    };
    this.testimonials.set(id, testimonial);
    return testimonial;
  }

  private initializeDummyServices() {
    const expertIds = Array.from(this.experts.keys());
    
    const dummyServices: InsertService[] = [
      // Services for Michael Rodriguez (Business)
      {
        expertId: expertIds[0],
        title: "Business Strategy Consultation",
        description: "Comprehensive business strategy review and optimization plan tailored to your company's goals.",
        price: "150.00",
        duration: "1 hour",
        category: "business"
      },
      {
        expertId: expertIds[0],
        title: "Operations Assessment",
        description: "In-depth analysis of your current operations with actionable recommendations for improvement.",
        price: "2500.00",
        duration: "1 week",
        category: "business"
      },
      {
        expertId: expertIds[0],
        title: "Growth Strategy Development",
        description: "Complete growth strategy development including market analysis, expansion planning, and implementation roadmap.",
        price: "5000.00",
        duration: "2 weeks",
        category: "business"
      },
      
      // Services for Sarah Chen (Technology)
      {
        expertId: expertIds[1],
        title: "Web Application Development",
        description: "Full-stack web application development using React, Node.js, and modern technologies.",
        price: "120.00",
        duration: "1 hour",
        category: "technology"
      },
      {
        expertId: expertIds[1],
        title: "Cloud Architecture Design",
        description: "Design and implement scalable cloud infrastructure on AWS with security best practices.",
        price: "3000.00",
        duration: "1 week",
        category: "technology"
      },
      {
        expertId: expertIds[1],
        title: "Code Review & Optimization",
        description: "Comprehensive code review with performance optimization recommendations and implementation.",
        price: "1200.00",
        duration: "3 days",
        category: "technology"
      },
      
      // Services for David Thompson (Design)
      {
        expertId: expertIds[2],
        title: "Brand Strategy Session",
        description: "Strategic brand development session including positioning, messaging, and visual direction.",
        price: "180.00",
        duration: "1 hour",
        category: "design"
      },
      {
        expertId: expertIds[2],
        title: "Complete Brand Identity",
        description: "Full brand identity package including logo, guidelines, and marketing materials.",
        price: "8000.00",
        duration: "3 weeks",
        category: "design"
      },
      {
        expertId: expertIds[2],
        title: "UI/UX Design Consultation",
        description: "User experience review and interface design recommendations for digital products.",
        price: "1800.00",
        duration: "5 days",
        category: "design"
      }
    ];

    dummyServices.forEach(service => {
      const id = randomUUID();
      const fullService: Service = {
        ...service,
        id,
        createdAt: new Date()
      };
      this.services.set(id, fullService);
    });
  }

  private initializeDummyTestimonials() {
    const expertIds = Array.from(this.experts.keys());
    
    const dummyTestimonials: InsertTestimonial[] = [
      // Testimonials for Michael Rodriguez
      {
        expertId: expertIds[0],
        clientName: "Jennifer Martinez",
        clientTitle: "CEO, TechStart Inc.",
        content: "Michael transformed our business strategy completely. His insights into market positioning and operational efficiency helped us increase revenue by 40% in just 6 months. Highly recommend his expertise.",
        rating: "5.0",
        projectType: "Business Strategy"
      },
      {
        expertId: expertIds[0],
        clientName: "David Lee",
        clientTitle: "Founder, GrowthCorp",
        content: "Working with Michael was a game-changer for our company. His strategic approach and deep understanding of business dynamics provided us with a clear roadmap for growth.",
        rating: "4.8",
        projectType: "Growth Strategy"
      },
      {
        expertId: expertIds[0],
        clientName: "Sarah Williams",
        clientTitle: "COO, InnovateLab",
        content: "Michael's operations assessment revealed inefficiencies we didn't even know existed. Implementation of his recommendations saved us $200K annually.",
        rating: "5.0",
        projectType: "Operations Assessment"
      },
      
      // Testimonials for Sarah Chen
      {
        expertId: expertIds[1],
        clientName: "Alex Thompson",
        clientTitle: "CTO, StartupXYZ",
        content: "Sarah's technical expertise is outstanding. She built our entire platform architecture on AWS and it's been running flawlessly for over a year. Her code quality is exceptional.",
        rating: "4.9",
        projectType: "Cloud Architecture"
      },
      {
        expertId: expertIds[1],
        clientName: "Maria Rodriguez",
        clientTitle: "Product Manager, DevCorp",
        content: "The web application Sarah developed for us exceeded all expectations. Fast, scalable, and beautiful. She's now our go-to developer for all major projects.",
        rating: "4.8",
        projectType: "Web Development"
      },
      
      // Testimonials for David Thompson
      {
        expertId: expertIds[2],
        clientName: "Emily Johnson",
        clientTitle: "Marketing Director, BrandCo",
        content: "David created a brand identity that perfectly captures our company's essence. The response from customers has been incredible - our brand recognition increased by 300%.",
        rating: "5.0",
        projectType: "Brand Identity"
      },
      {
        expertId: expertIds[2],
        clientName: "Michael Chen",
        clientTitle: "Founder, CreativeLab",
        content: "David's UI/UX consultation revolutionized our product design. User engagement went up 250% after implementing his recommendations. Brilliant creative mind.",
        rating: "5.0",
        projectType: "UI/UX Design"
      }
    ];

    dummyTestimonials.forEach(testimonial => {
      const id = randomUUID();
      const fullTestimonial: Testimonial = {
        ...testimonial,
        id,
        clientTitle: testimonial.clientTitle || null,
        projectType: testimonial.projectType || null,
        createdAt: new Date()
      };
      this.testimonials.set(id, fullTestimonial);
    });
  }
}

export const storage = new MemStorage();
