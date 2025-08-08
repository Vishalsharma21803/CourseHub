// app/courses/page.jsx
"use client";
import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import CourseCard from "../../components/CourseCard";
import axios from "axios";

function CoursesContent() {
  const searchParams = useSearchParams();
  const [courses, setCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState("all");

  // Get search term from URL
  useEffect(() => {
    const urlSearchTerm = searchParams.get('search');
    if (urlSearchTerm) {
      setSearchTerm(urlSearchTerm);
    }
  }, [searchParams]);

  // Get unique categories from courses
  const categories = [...new Set(courses.map(course => course.category).filter(Boolean))];

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await axios.get("/api/courses");
        console.log("API Response:", res.data);
        
        let coursesData = [];
        if (res.data.courses && Array.isArray(res.data.courses)) {
          coursesData = res.data.courses;
        } else if (Array.isArray(res.data)) {
          coursesData = res.data;
        } else {
          console.warn("Unexpected API response structure:", res.data);
        }
        
        setCourses(coursesData);
        setFilteredCourses(coursesData);
      } catch (err) {
        console.error("Failed to fetch courses", err);
        setError(err.message);
        setCourses([]);
        setFilteredCourses([]);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  // Filter courses based on search term, category, and price range
  useEffect(() => {
    let filtered = courses;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(course => {
        const title = course.title || '';
        const description = course.description || course.shortDescription || '';
        const instructor = course.instructor?.name || course.instructor || '';
        
        return title.toLowerCase().includes(searchTerm.toLowerCase()) ||
               description.toLowerCase().includes(searchTerm.toLowerCase()) ||
               instructor.toLowerCase().includes(searchTerm.toLowerCase());
      });
    }

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter(course => course.category && course.category === selectedCategory);
    }

    // Filter by price range
    if (priceRange !== "all") {
      switch (priceRange) {
        case "free":
          filtered = filtered.filter(course => (course.price || 0) === 0);
          break;
        case "under-1000":
          filtered = filtered.filter(course => {
            const price = course.price || 0;
            return price > 0 && price < 1000;
          });
          break;
        case "1000-5000":
          filtered = filtered.filter(course => {
            const price = course.price || 0;
            return price >= 1000 && price <= 5000;
          });
          break;
        case "above-5000":
          filtered = filtered.filter(course => {
            const price = course.price || 0;
            return price > 5000;
          });
          break;
      }
    }

    setFilteredCourses(filtered);
  }, [courses, searchTerm, selectedCategory, priceRange]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 px-4 py-6 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 sm:mb-8 text-gray-900">
            Available Courses
          </h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
                <div className="h-48 bg-gray-300"></div>
                <div className="p-4 sm:p-6">
                  <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-300 rounded w-1/2 mb-4"></div>
                  <div className="h-3 bg-gray-300 rounded w-1/3"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 px-4 py-6 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h1 className="text-2xl sm:text-3xl font-bold mb-4 text-gray-900">Available Courses</h1>
            <p className="text-red-500 mb-4 text-sm sm:text-base">Error: {error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="w-full sm:w-auto px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition duration-200"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="px-4 py-6 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="mb-6 sm:mb-8 lg:mb-12">
            <div className="mb-6">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
                Available Courses
              </h1>
              <p className="text-gray-600 text-sm sm:text-base lg:text-lg">
                Discover our comprehensive collection of courses designed to enhance your skills
                {searchTerm && (
                  <span className="block mt-1 text-blue-600 font-medium">
                    Search results for "{searchTerm}"
                  </span>
                )}
              </p>
            </div>

            {/* Compact Filter Section */}
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <label className="text-sm font-medium text-gray-700">Filter:</label>
                </div>
                
                {/* Category Filter */}
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Categories</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>

                {/* Price Range Filter */}
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Prices</option>
                  <option value="free">Free</option>
                  <option value="under-1000">Under ₹1,000</option>
                  <option value="1000-5000">₹1,000 - ₹5,000</option>
                  <option value="above-5000">Above ₹5,000</option>
                </select>

                {/* Results Summary */}
                <div className="ml-auto">
                  <span className="text-sm text-gray-600">
                    {filteredCourses.length} of {courses.length} courses
                  </span>
                </div>

                {/* Clear Filters */}
                {(searchTerm || selectedCategory !== "all" || priceRange !== "all") && (
                  <button
                    onClick={() => {
                      setSearchTerm("");
                      setSelectedCategory("all");
                      setPriceRange("all");
                      // Clear URL search params
                      window.history.replaceState({}, '', '/courses');
                    }}
                    className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                  >
                    Clear All
                  </button>
                )}
              </div>
            </div>
          </div>
          
          {!filteredCourses || filteredCourses.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-6 sm:p-8 lg:p-12 text-center">
              <div className="max-w-md mx-auto">
                <div className="mb-4">
                  <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="text-lg sm:text-xl font-medium text-gray-900 mb-2">
                  {searchTerm || selectedCategory !== "all" || priceRange !== "all" 
                    ? "No courses found" 
                    : "No courses available"
                  }
                </h3>
                <p className="text-gray-500 text-sm sm:text-base mb-4">
                  {searchTerm || selectedCategory !== "all" || priceRange !== "all" 
                    ? "Try adjusting your search criteria or filters." 
                    : "Check back later for new courses or contact us for more information."
                  }
                </p>
                {(searchTerm || selectedCategory !== "all" || priceRange !== "all") && (
                  <button
                    onClick={() => {
                      setSearchTerm("");
                      setSelectedCategory("all");
                      setPriceRange("all");
                    }}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-200"
                  >
                    Clear Filters
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
              {filteredCourses.map((course) => (
                <CourseCard
                  key={course.id || course._id}
                  course={course}
                />
              ))}
            </div>
          )}
          
          {/* Load More Button (if needed) */}
          {filteredCourses && filteredCourses.length > 0 && courses.length > filteredCourses.length && (
            <div className="mt-8 sm:mt-12 text-center">
              <p className="text-gray-600 mb-4">
                Showing {filteredCourses.length} of {courses.length} courses
              </p>
            </div>
          )}

          {filteredCourses && filteredCourses.length >= 12 && (
            <div className="mt-8 sm:mt-12 text-center">
              <button className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition duration-200 text-sm sm:text-base font-medium">
                Load More Courses
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CoursesPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="px-4 py-8 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                Loading Courses...
              </h1>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
                  <div className="h-48 bg-gray-300"></div>
                  <div className="p-4 sm:p-6">
                    <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-300 rounded w-1/2 mb-4"></div>
                    <div className="h-3 bg-gray-300 rounded w-1/3"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    }>
      <CoursesContent />
    </Suspense>
  );
}
