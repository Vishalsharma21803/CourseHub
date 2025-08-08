// app/courses/[id]/page.jsx
"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Star, Clock, Users, BookOpen, Calendar, Award, Play, Download, Share2, Heart } from "lucide-react";
import axios from "axios";

export default function CourseDetailPage() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);   
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        setLoading(true);
        setError(null);
        console.log("Fetching course with ID:", id); // Debug log
        
        if (!id) {
          console.log("No ID provided, skipping fetch");
          setLoading(false);
          return;
        }
        
        const res = await axios.get(`/api/courses/${id}`);
        console.log("API Response:", res.data); // Debug log
        
        // Handle different possible response structures
        if (res.data.course) {
          setCourse(res.data.course);
        } else if (res.data.title) {
          // If API returns course directly
          setCourse(res.data);
        } else {
          throw new Error("Invalid response structure");
        }
      } catch (err) {
        console.error("Failed to fetch course", err);
        setError(err.response?.data?.error || err.message);
      } finally {
        setLoading(false);
      }
    };
    
    if (id) {
      fetchCourse();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="px-4 py-8 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Hero Loading Skeleton */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
              <div className="animate-pulse">
                <div className="h-80 bg-gradient-to-r from-gray-200 to-gray-300"></div>
                <div className="p-8">
                  <div className="h-10 bg-gray-300 rounded-lg w-3/4 mb-4"></div>
                  <div className="h-6 bg-gray-200 rounded w-1/2 mb-6"></div>
                  <div className="flex gap-4">
                    <div className="h-12 bg-gray-300 rounded-lg w-32"></div>
                    <div className="h-12 bg-gray-200 rounded-lg w-24"></div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Content Loading Skeleton */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="bg-white rounded-xl shadow-lg p-6 animate-pulse">
                    <div className="h-6 bg-gray-300 rounded w-1/3 mb-4"></div>
                    <div className="space-y-2">
                      <div className="h-4 bg-gray-200 rounded w-full"></div>
                      <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                      <div className="h-4 bg-gray-200 rounded w-4/6"></div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-xl shadow-lg p-6 animate-pulse">
                <div className="h-6 bg-gray-300 rounded w-1/2 mb-4"></div>
                <div className="space-y-3">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="h-4 bg-gray-200 rounded w-full"></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-50 flex items-center justify-center">
        <div className="max-w-md mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.5 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold mb-2 text-gray-900">Oops! Something went wrong</h1>
            <p className="text-red-600 mb-6 text-sm">{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-6 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 font-medium"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <div className="max-w-md mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-8 h-8 text-gray-500" />
            </div>
            <h1 className="text-2xl font-bold mb-2 text-gray-900">Course Not Found</h1>
            <p className="text-gray-600 mb-6">The course you're looking for doesn't exist or has been removed.</p>
            <button 
              onClick={() => window.history.back()} 
              className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 px-6 rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 transform hover:scale-105 font-medium"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
        <div className="relative px-4 py-12 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border border-white/20">
              {/* Course Image Hero */}
              <div className="relative h-80 lg:h-96 overflow-hidden">
                {course.image ? (
                  <img 
                    src={course.image} 
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-blue-500 via-purple-500 to-indigo-600 flex items-center justify-center">
                    <div className="text-center text-white">
                      <BookOpen className="w-20 h-20 mx-auto mb-4 opacity-80" />
                      <h3 className="text-2xl font-bold">Course Preview</h3>
                    </div>
                  </div>
                )}
                
                {/* Floating Course Badge */}
                {course.category && (
                  <div className="absolute top-6 right-6">
                    <span className="bg-white/90 backdrop-blur-sm text-gray-800 px-4 py-2 rounded-full text-sm font-medium shadow-lg border border-white/20">
                      {course.category}
                    </span>
                  </div>
                )}
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 hover:opacity-100 transition-all duration-300">
                  <button className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-full p-6 hover:bg-white/30 transition-all duration-200 transform hover:scale-110">
                    <Play className="w-8 h-8 text-white ml-1" />
                  </button>
                </div>
              </div>
              
              {/* Course Header Content */}
              <div className="p-8 lg:p-12">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
                  <div className="flex-1">
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-gray-900 leading-tight bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text">
                      {course.title}
                    </h1>
                    
                    <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                      {course.description}
                    </p>
                    
                    {/* Course Stats */}
                    <div className="flex flex-wrap items-center gap-6 mb-8">
                      <div className="flex items-center text-yellow-500">
                        <Star className="w-5 h-5 fill-current mr-1" />
                        <span className="font-semibold text-gray-900">4.8</span>
                        <span className="text-gray-500 ml-1">(2,340 reviews)</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Users className="w-5 h-5 mr-2" />
                        <span>12,580 students</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Clock className="w-5 h-5 mr-2" />
                        <span>Self-paced</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Award className="w-5 h-5 mr-2" />
                        <span>Certificate included</span>
                      </div>
                    </div>
                    
                    {/* Instructor Info */}
                    <div className="flex items-center p-4 bg-gray-50 rounded-xl mb-6">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                        {course.instructor.charAt(0)}
                      </div>
                      <div className="ml-4">
                        <p className="text-sm text-gray-500">Instructor</p>
                        <p className="font-semibold text-gray-900">{course.instructor}</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Price Card */}
                  <div className="lg:w-80 bg-white rounded-2xl shadow-xl border border-gray-100 p-6 sticky top-8">
                    <div className="text-center mb-6">
                      <div className="text-4xl font-bold text-gray-900 mb-2">
                        ₹{course.price}
                        {course.originalPrice && (
                          <span className="text-lg text-gray-500 line-through ml-2">
                            ₹{course.originalPrice}
                          </span>
                        )}
                      </div>
                      {course.originalPrice && (
                        <div className="inline-flex items-center bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                          Save {Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)}%
                        </div>
                      )}
                    </div>
                    
                    <div className="space-y-3 mb-6">
                      <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 font-semibold text-lg shadow-lg">
                        Enroll Now
                      </button>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <button className="flex items-center justify-center py-3 px-4 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors duration-200">
                          <Heart className="w-5 h-5 mr-2" />
                          <span className="text-sm font-medium">Wishlist</span>
                        </button>
                        <button className="flex items-center justify-center py-3 px-4 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors duration-200">
                          <Share2 className="w-5 h-5 mr-2" />
                          <span className="text-sm font-medium">Share</span>
                        </button>
                      </div>
                    </div>
                    
                    {/* Course Includes */}
                    <div className="border-t border-gray-200 pt-6">
                      <h4 className="font-semibold text-gray-900 mb-4">This course includes:</h4>
                      <div className="space-y-3 text-sm">
                        <div className="flex items-center">
                          <Play className="w-4 h-4 text-blue-500 mr-3" />
                          <span>On-demand video content</span>
                        </div>
                        <div className="flex items-center">
                          <Download className="w-4 h-4 text-blue-500 mr-3" />
                          <span>Downloadable resources</span>
                        </div>
                        <div className="flex items-center">
                          <Award className="w-4 h-4 text-blue-500 mr-3" />
                          <span>Certificate of completion</span>
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 text-blue-500 mr-3" />
                          <span>Lifetime access</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Course Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* What You'll Learn */}
              <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                <h2 className="text-2xl font-bold mb-6 text-gray-900 flex items-center">
                  <BookOpen className="w-6 h-6 mr-3 text-blue-500" />
                  What You'll Learn
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    "Master the fundamentals and advanced concepts",
                    "Build real-world projects from scratch",
                    "Learn industry best practices",
                    "Get hands-on experience with tools",
                    "Understand core principles deeply",
                    "Apply knowledge to solve problems"
                  ].map((item, index) => (
                    <div key={index} className="flex items-start">
                      <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                        <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Course Description */}
              <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                <h2 className="text-2xl font-bold mb-6 text-gray-900">Course Description</h2>
                <div className="prose prose-lg text-gray-700 leading-relaxed">
                  <p className="mb-4">{course.description}</p>
                  <p className="mb-4">
                    This comprehensive course is designed to take you from beginner to advanced level. 
                    You'll learn through hands-on projects, real-world examples, and expert guidance.
                  </p>
                  <p>
                    Whether you're looking to advance your career, start a new one, or simply expand 
                    your knowledge, this course provides everything you need to succeed.
                  </p>
                </div>
              </div>
              
              {/* Requirements */}
              <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                <h2 className="text-2xl font-bold mb-6 text-gray-900">Requirements</h2>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></span>
                    <span className="text-gray-700">Basic computer skills</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></span>
                    <span className="text-gray-700">Willingness to learn</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></span>
                    <span className="text-gray-700">No prior experience required</span>
                  </li>
                </ul>
              </div>
            </div>
            
            {/* Right Column - Additional Info */}
            <div className="space-y-8">
              {/* Course Features */}
              <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
                <h3 className="text-lg font-bold mb-4 text-gray-900">Course Features</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                    <span className="text-gray-600 text-sm">Duration</span>
                    <span className="font-medium text-gray-900">Self-paced</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                    <span className="text-gray-600 text-sm">Level</span>
                    <span className="font-medium text-gray-900">All levels</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                    <span className="text-gray-600 text-sm">Language</span>
                    <span className="font-medium text-gray-900">English</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                    <span className="text-gray-600 text-sm">Created</span>
                    <span className="font-medium text-gray-900">
                      {new Date(course.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-gray-600 text-sm">Certificate</span>
                    <span className="font-medium text-green-600">Included</span>
                  </div>
                </div>
              </div>
              
              {/* Related Courses */}
              <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
                <h3 className="text-lg font-bold mb-4 text-gray-900">You might also like</h3>
                <div className="space-y-4">
                  {[1, 2, 3].map((item) => (
                    <div key={item} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                      <div className="w-16 h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg flex-shrink-0"></div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-gray-900 line-clamp-2">
                          Related Course Title {item}
                        </h4>
                        <p className="text-xs text-gray-500 mt-1">₹2,999</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
