import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Course from "@/models/Courses"; // Fixed import path to existing model
import { getUserFromToken } from "@/lib/auth";


export async function GET(request) {
  try {
    await connectDB();

    // Get query parameters
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search');
    const category = searchParams.get('category');
    const level = searchParams.get('level');
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');
    const sortBy = searchParams.get('sortBy') || 'createdAt';
    const sortOrder = searchParams.get('sortOrder') || 'desc';
    const page = parseInt(searchParams.get('page')) || 1;
    const limit = parseInt(searchParams.get('limit')) || 12;

    // Build query
    let query = {}; // Remove isPublished requirement for now

    // Add debugging
    console.log('Courses API - Building query with search params:', {
      search, category, level, minPrice, maxPrice, sortBy, sortOrder, page, limit
    });

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { shortDescription: { $regex: search, $options: 'i' } }
      ];
    }

    if (category && category !== 'all') {
      query.category = category;
    }

    if (level && level !== 'all') {
      query.level = level;
    }

    if (minPrice !== null && minPrice !== undefined) {
      query.price = { ...query.price, $gte: parseFloat(minPrice) };
    }

    if (maxPrice !== null && maxPrice !== undefined) {
      query.price = { ...query.price, $lte: parseFloat(maxPrice) };
    }

    // Build sort object
    const sortObj = {};
    sortObj[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Calculate skip for pagination
    const skip = (page - 1) * limit;

    // Execute query with pagination
    const courses = await Course.find(query)
      .sort(sortObj)
      .skip(skip)
      .limit(limit)
      .populate("instructor.id", "name email")
      .lean();

    // Add debugging
    console.log('Courses API - Found courses:', courses.length);
    console.log('Courses API - Query used:', query);

    // Get total count for pagination
    const totalCourses = await Course.countDocuments(query);
    const totalPages = Math.ceil(totalCourses / limit);

    console.log('Courses API - Total courses in DB:', totalCourses);

    // Transform courses for frontend
    const transformedCourses = courses.map(course => ({
      id: course._id,
      title: course.title,
      shortDescription: course.shortDescription,
      price: course.price,
      category: course.category,
      level: course.level,
      duration: course.duration,
      thumbnail: course.thumbnail,
      instructor: course.instructor,
      rating: course.rating,
      totalRatings: course.totalRatings,
      enrolledStudents: course.enrolledStudents,
      totalLessons: course.totalLessons,
      createdAt: course.createdAt
    }));

    return NextResponse.json({ 
      success: true,
      courses: transformedCourses,
      pagination: {
        currentPage: page,
        totalPages,
        totalCourses,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1
      }
    }, { status: 200 });
  } catch (error) {
    console.error("Error in GET /api/courses:", error);
    return NextResponse.json(
      { error: "Something went wrong", details: error.message },
      { status: 500 }
    );
  }
}


export async function POST(req) {
  try {
    await connectDB();

    const user = await getUserFromToken(); // this can throw
    if (user.role !== "admin") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
    }

    const data = await req.json();

    const course = await Course.create(data);
    return NextResponse.json(course, { status: 201 });
  } catch (error) {
    console.error("Error in POST /api/courses:", error);
    return NextResponse.json(
      { error: "Something went wrong", details: error.message },
      { status: 500 }
    );
  }
}
