import { type Expert, type InsertExpert } from "@shared/schema";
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
}

export class MemStorage implements IStorage {
  private users: Map<string, any>;
  private experts: Map<string, Expert>;

  constructor() {
    this.users = new Map();
    this.experts = new Map();
    
    // Initialize with dummy data
    this.initializeDummyExperts();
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
      createdAt: new Date()
    };
    this.experts.set(id, expert);
    return expert;
  }
}

export const storage = new MemStorage();
