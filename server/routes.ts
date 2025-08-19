import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all experts
  app.get("/api/experts", async (req, res) => {
    try {
      const { category, search, minPrice, maxPrice, sortBy } = req.query;
      
      let experts = await storage.getAllExperts();
      
      // Filter by category
      if (category && category !== '') {
        experts = await storage.getExpertsByCategory(category as string);
      }
      
      // Filter by search query
      if (search && search !== '') {
        experts = await storage.searchExperts(search as string);
      }
      
      // Filter by price range
      if (minPrice || maxPrice) {
        experts = experts.filter(expert => {
          const rate = parseFloat(expert.hourlyRate);
          if (minPrice && rate < parseFloat(minPrice as string)) return false;
          if (maxPrice && rate > parseFloat(maxPrice as string)) return false;
          return true;
        });
      }
      
      // Sort experts
      if (sortBy) {
        switch (sortBy) {
          case 'rating':
            experts.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
            break;
          case 'price-low':
            experts.sort((a, b) => parseFloat(a.hourlyRate) - parseFloat(b.hourlyRate));
            break;
          case 'price-high':
            experts.sort((a, b) => parseFloat(b.hourlyRate) - parseFloat(a.hourlyRate));
            break;
          default:
            // relevance - keep current order
            break;
        }
      }
      
      res.json(experts);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch experts" });
    }
  });

  // Get single expert by ID
  app.get("/api/experts/:id", async (req, res) => {
    try {
      const expert = await storage.getExpertById(req.params.id);
      if (!expert) {
        return res.status(404).json({ message: "Expert not found" });
      }
      res.json(expert);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch expert" });
    }
  });

  // Get expert categories with counts
  app.get("/api/categories", async (req, res) => {
    try {
      const experts = await storage.getAllExperts();
      const categories = experts.reduce((acc, expert) => {
        acc[expert.category] = (acc[expert.category] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);
      
      const categoryData = [
        { id: "business", name: "Business Consulting", icon: "chart-line", description: "Strategy, Operations, Growth", count: categories.business || 0 },
        { id: "technology", name: "Technology", icon: "code", description: "Development, Cloud, AI/ML", count: categories.technology || 0 },
        { id: "design", name: "Design & Creative", icon: "palette", description: "UI/UX, Branding, Content", count: categories.design || 0 },
        { id: "marketing", name: "Marketing", icon: "bullhorn", description: "Digital, SEO, Social Media", count: categories.marketing || 0 },
        { id: "finance", name: "Finance", icon: "dollar-sign", description: "Planning, Investment, Analysis", count: categories.finance || 0 },
        { id: "legal", name: "Legal", icon: "scale", description: "Corporate, IP, Compliance", count: categories.legal || 0 }
      ];
      
      res.json(categoryData);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch categories" });
    }
  });

  // Get services for a specific expert
  app.get("/api/experts/:id/services", async (req, res) => {
    try {
      const services = await storage.getServicesByExpertId(req.params.id);
      res.json(services);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch services" });
    }
  });

  // Get testimonials for a specific expert
  app.get("/api/experts/:id/testimonials", async (req, res) => {
    try {
      const testimonials = await storage.getTestimonialsByExpertId(req.params.id);
      res.json(testimonials);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch testimonials" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
