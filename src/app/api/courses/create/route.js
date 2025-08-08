// app/api/courses/create/route.js
import { connectDB } from "@/lib/db";
import Course from "@/models/Courses"; // Fixed import path to existing model
import jwt from "jsonwebtoken";

export async function POST(req) {
  try {
    // Check authentication
    const token = req.cookies.get('token')?.value;
    
    if (!token) {
      return new Response(
        JSON.stringify({ error: "Authentication required" }),
        { status: 401 }
      );
    }

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      return new Response(
        JSON.stringify({ error: "Invalid token" }),
        { status: 401 }
      );
    }

    // Check if user is admin or instructor
    if (decoded.role !== 'admin' && decoded.role !== 'instructor') {
      return new Response(
        JSON.stringify({ error: "Only admins and instructors can create courses" }),
        { status: 403 }
      );
    }

    await connectDB();

    const formData = await req.formData();
    
    // Extract and parse form data
    const title = formData.get('title');
    const description = formData.get('description');
    const shortDescription = formData.get('shortDescription');
    const price = parseFloat(formData.get('price'));
    const category = formData.get('category');
    const level = formData.get('level');
    const duration = parseFloat(formData.get('duration'));
    const thumbnail = formData.get('thumbnail');
    
    // Parse JSON fields
    const whatYoullLearn = JSON.parse(formData.get('whatYoullLearn') || '[]');
    const requirements = JSON.parse(formData.get('requirements') || '[]');
    const curriculum = JSON.parse(formData.get('curriculum') || '[]');

    // Validation
    if (!title || !description || !shortDescription || !price || !category || !duration) {
      return new Response(
        JSON.stringify({ error: "All required fields must be filled" }),
        { status: 400 }
      );
    }

    // Filter out empty items
    const filteredWhatYoullLearn = whatYoullLearn.filter(item => item.trim());
    const filteredRequirements = requirements.filter(item => item.trim());
    const filteredCurriculum = curriculum.filter(section => 
      section.title.trim() && section.lessons.some(lesson => lesson.title.trim())
    );

    if (filteredWhatYoullLearn.length === 0) {
      return new Response(
        JSON.stringify({ error: "At least one learning objective is required" }),
        { status: 400 }
      );
    }

    if (filteredCurriculum.length === 0) {
      return new Response(
        JSON.stringify({ error: "At least one section with lessons is required" }),
        { status: 400 }
      );
    }

    // Handle thumbnail upload (for now, we'll store the filename)
    let thumbnailPath = "/api/placeholder/400/225"; // Default placeholder
    if (thumbnail && thumbnail.size > 0) {
      // In a real app, you'd upload to cloud storage like AWS S3, Cloudinary, etc.
      // For now, we'll use a placeholder
      thumbnailPath = `/uploads/courses/${Date.now()}-${thumbnail.name}`;
    }

    // Calculate total lessons and estimated duration
    let totalLessons = 0;
    let estimatedDuration = 0;
    
    filteredCurriculum.forEach(section => {
      totalLessons += section.lessons.length;
      section.lessons.forEach(lesson => {
        // Extract numeric value from duration string (e.g., "5min" -> 5)
        const durationMatch = lesson.duration.match(/\d+/);
        if (durationMatch) {
          estimatedDuration += parseInt(durationMatch[0]);
        }
      });
    });

    // Create course
    const newCourse = new Course({
      title: title.trim(),
      description: description.trim(),
      shortDescription: shortDescription.trim(),
      price,
      category,
      level,
      duration,
      thumbnail: thumbnailPath,
      instructor: {
        id: decoded.userId,
        name: decoded.name || "Instructor", // You might want to fetch this from user model
      },
      whatYoullLearn: filteredWhatYoullLearn,
      requirements: filteredRequirements,
      curriculum: filteredCurriculum,
      totalLessons,
      estimatedDuration: Math.round(estimatedDuration / 60), // Convert to hours
      createdAt: new Date(),
      updatedAt: new Date()
    });

    await newCourse.save();

    return new Response(
      JSON.stringify({
        success: true,
        message: "Course created successfully",
        course: {
          id: newCourse._id,
          title: newCourse.title,
          shortDescription: newCourse.shortDescription,
          price: newCourse.price,
          category: newCourse.category,
          level: newCourse.level,
          thumbnail: newCourse.thumbnail,
          instructor: newCourse.instructor,
          totalLessons: newCourse.totalLessons,
          duration: newCourse.duration,
          createdAt: newCourse.createdAt
        }
      }),
      { status: 201 }
    );

  } catch (error) {
    console.error("Course creation error:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500 }
    );
  }
}
