import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactInquirySchema } from "@shared/schema";
import { sendContactNotification } from "./email";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactInquirySchema.parse(req.body);
      const inquiry = await storage.createContactInquiry(validatedData);
      
      try {
        const emailSent = await sendContactNotification(validatedData);
        
        if (!emailSent) {
          console.error("Email notification failed");
          res.status(500).json({ 
            success: false, 
            message: "Contact inquiry saved but email notification failed. We'll respond as soon as possible." 
          });
          return;
        }
      } catch (emailError) {
        console.error("Email notification error:", emailError);
        res.status(500).json({ 
          success: false, 
          message: "Contact inquiry saved but email notification failed. We'll respond as soon as possible." 
        });
        return;
      }
      
      res.status(201).json({ 
        success: true, 
        message: "Contact inquiry received successfully. We'll get back to you within 24 hours.",
        id: inquiry.id 
      });
    } catch (error: any) {
      if (error.name === "ZodError") {
        res.status(400).json({ 
          success: false, 
          message: "Validation error", 
          errors: error.errors 
        });
      } else {
        console.error("Error creating contact inquiry:", error);
        res.status(500).json({ 
          success: false, 
          message: "Failed to submit contact form" 
        });
      }
    }
  });

  app.get("/api/contact", async (req, res) => {
    try {
      const inquiries = await storage.getAllContactInquiries();
      res.json(inquiries);
    } catch (error) {
      console.error("Error fetching contact inquiries:", error);
      res.status(500).json({ 
        success: false, 
        message: "Failed to fetch contact inquiries" 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
