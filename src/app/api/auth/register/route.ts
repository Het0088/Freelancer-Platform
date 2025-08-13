import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { z } from "zod";
import { prisma } from "@/lib/auth"; // Use the shared Prisma instance

// Validation schema
const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email format"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  role: z.enum(["FREELANCER", "BUSINESS"]),
  // Additional fields based on role
  companyName: z.string().optional(),
  website: z.string().optional(),
  industry: z.string().optional(),
  bio: z.string().optional().nullable(),
  skills: z.array(z.object({
    name: z.string(),
    level: z.number().min(1).max(5).default(1),
  })).optional(),
});

export async function POST(request: Request) {
  try {
    const data = await request.json();
    
    // Validate input data
    const validation = registerSchema.safeParse(data);
    
    if (!validation.success) {
      console.error("Validation error:", validation.error);
      return NextResponse.json(
        { error: "Invalid input data", details: validation.error.format() },
        { status: 400 }
      );
    }
    
    const { name, email, password, role, companyName, website, industry, bio, skills } = validation.data;
    
    // Temporary solution: Skip database operations and return mock success response
    console.log("Simulating successful registration for:", { name, email, role });
    
    // Generate a mock user ID
    const mockUserId = `mock-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    
    if (role === "FREELANCER") {
      return NextResponse.json({
        success: true,
        user: {
          id: mockUserId,
          name: name,
          email: email,
          role: role,
          profile: {
            id: `profile-${mockUserId}`,
            userId: mockUserId,
            bio: bio || "",
            experienceLevel: 1,
            hourlyRate: null,
            averageRating: 0
          }
        }
      });
    } else if (role === "BUSINESS") {
      return NextResponse.json({
        success: true,
        user: {
          id: mockUserId,
          name: name,
          email: email,
          role: role,
          profile: {
            id: `profile-${mockUserId}`,
            userId: mockUserId,
            companyName: companyName || name,
            website: website || null,
            industry: industry || null,
            description: bio || null
          }
        }
      });
    }
    
    return NextResponse.json({ error: "Invalid role specified" }, { status: 400 });
    
  } catch (error: any) {
    console.error("Server error:", error);
    return NextResponse.json({ error: "Server error", details: error.message }, { status: 500 });
  }
} 