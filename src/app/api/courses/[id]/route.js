// app/api/courses/[id]/route.js

import { connectDB } from "@/lib/db";
import Course from "@/models/Courses";
import { getUserFromToken } from "@/lib/auth";
import { NextResponse } from "next/server";

// GET /api/courses/:id - Public route to fetch course details by ID
export async function GET(req, { params }) {
  try {
    await connectDB();
    
    const { id } = await params; // Await params before using
    console.log("Course Detail API - ID received:", id);

    if (!id) {
      return NextResponse.json({ error: "Course ID is required" }, { status: 400 });
    }

    const course = await Course.findById(id)
      .populate("instructor.id", "name email")
      .lean();

    console.log("Course Detail API - Course found:", !!course);

    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    // Transform course for frontend
    const transformedCourse = {
      id: course._id,
      title: course.title,
      description: course.description,
      shortDescription: course.shortDescription,
      price: course.price,
      category: course.category,
      level: course.level,
      duration: course.duration,
      thumbnail: course.thumbnail,
      instructor: course.instructor,
      whatYoullLearn: course.whatYoullLearn,
      requirements: course.requirements,
      curriculum: course.curriculum,
      totalLessons: course.totalLessons,
      estimatedDuration: course.estimatedDuration,
      rating: course.rating,
      totalRatings: course.totalRatings,
      enrolledStudents: course.enrolledStudents,
      tags: course.tags,
      isPublished: course.isPublished,
      createdAt: course.createdAt,
      updatedAt: course.updatedAt
    };

    return NextResponse.json({ 
      success: true,
      course: transformedCourse 
    }, { status: 200 });
  } catch (error) {
    console.error("Error in GET /api/courses/[id]:", error);
    return NextResponse.json(
      { error: "Something went wrong", details: error.message },
      { status: 500 }
    );
  }
}

// PUT /api/courses/:id - Admin only: Update course details
export async function PUT(req, { params }) {
  try {
    await connectDB();
    
    const { id } = await params; // Await params before using

    const user = await getUserFromToken();
    if (user.role !== "admin") {
      return NextResponse.json({ message: "Access denied" }, { status: 403 });
    }

    const body = await req.json();
    const updated = await Course.findByIdAndUpdate(id, body, { new: true });

    if (!updated) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Course updated", updated }, { status: 200 });
  } catch (error) {
    console.error("Error in PUT /api/courses/[id]:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// DELETE /api/courses/:id - Admin only: Delete a course
export async function DELETE(req, { params }) {
  try {
    await connectDB();
    
    const { id } = await params; // Await params before using

    const user = await getUserFromToken();
    if (user.role !== "admin") {
      return NextResponse.json({ message: "Access denied" }, { status: 403 });
    }

    const deleted = await Course.findByIdAndDelete(id);

    if (!deleted) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Course deleted" }, { status: 200 });
  } catch (error) {
    console.error("Error in DELETE /api/courses/[id]:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
