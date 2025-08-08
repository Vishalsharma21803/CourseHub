'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Star, Clock, Users, BookOpen, Calendar } from 'lucide-react';

export default function CourseCard({ course }) {
  // Calculate discount if originalPrice exists
  const discount = course.originalPrice ? 
    Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100) : 0;

  // Default values for optional fields
  const rating = course.rating || 4.5;
  const reviewCount = course.reviewCount || 0;
  const duration = course.duration || 'Self-paced';
  const students = course.students || 0;
  const level = course.level || 'Beginner';
  const category = course.category || 'General';

  return (
    <Link href={`/courses/${course.id || course._id}`}>
      <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer transform hover:-translate-y-1 h-full flex flex-col">
        <div className="relative">
          {/* Course Image */}
          <div className="relative h-48 w-full overflow-hidden flex-shrink-0">
            {course.image ? (
              <Image
                src={course.image}
                alt={course.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                <BookOpen className="w-12 h-12 text-white opacity-80" />
              </div>
            )}
          </div>

          {/* Discount Badge */}
          {discount > 0 && (
            <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-md text-sm font-semibold z-10">
              {discount}% OFF
            </div>
          )}

          {/* Category Badge */}
          <div className="absolute top-3 right-3 bg-black bg-opacity-50 text-white px-2 py-1 rounded-md text-xs backdrop-blur-sm">
            {category}
          </div>
        </div>
        
        <div className="p-6 flex flex-col flex-grow">
          {/* Course Title - Fixed Height */}
          <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors leading-tight h-12 flex items-start">
            {course.title}
          </h3>
          
          {/* Instructor - Fixed Height */}
          <p className="text-gray-600 text-sm mb-3 font-medium h-5">
            by {course.instructor}
          </p>
          
          {/* Rating - Fixed Height */}
          <div className="flex items-center mb-3 h-5">
            <div className="flex items-center">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-sm font-medium text-gray-900 ml-1">{rating}</span>
              <span className="text-sm text-gray-500 ml-1">
                ({reviewCount > 0 ? reviewCount.toLocaleString() : 'New'})
              </span>
            </div>
          </div>
          
          {/* Course Meta Information - Fixed Height */}
          <div className="grid grid-cols-2 gap-2 text-sm text-gray-500 mb-3 h-12">
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-1 flex-shrink-0" />
              <span className="truncate">{duration}</span>
            </div>
            <div className="flex items-center">
              <Users className="w-4 h-4 mr-1 flex-shrink-0" />
              <span className="truncate">{students > 0 ? students.toLocaleString() : '0'}</span>
            </div>
            <div className="flex items-center">
              <BookOpen className="w-4 h-4 mr-1 flex-shrink-0" />
              <span className="truncate">{level}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-1 flex-shrink-0" />
              <span className="truncate">
                {course.createdAt ? 
                  new Date(course.createdAt).getFullYear() : 
                  'Recent'
                }
              </span>
            </div>
          </div>
          
          {/* Course Description - Fixed Height */}
          {course.description && (
            <p className="text-gray-600 text-sm mb-4 line-clamp-2 h-10 leading-5">
              {course.description}
            </p>
          )}
          
          {/* Spacer to push price to bottom */}
          <div className="flex-grow"></div>
          
          {/* Price Section - Fixed at Bottom */}
          <div className="flex items-center justify-between pt-3 border-t border-gray-100 mt-auto">
            <div className="flex items-center space-x-2">
              <span className="text-xl font-bold text-gray-900">₹{course.price}</span>
              {course.originalPrice && (
                <span className="text-sm text-gray-500 line-through">₹{course.originalPrice}</span>
              )}
            </div>
            
            {/* Enroll Button */}
            <button className="bg-blue-600 text-white px-3 py-1.5 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors duration-200 opacity-0 group-hover:opacity-100">
              Enroll
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}

// PropTypes for better development experience (optional)
CourseCard.defaultProps = {
  course: {
    title: 'Course Title',
    instructor: 'Instructor Name',
    price: 0,
    description: 'Course description',
    category: 'General',
    _id: '',
    rating: 4.5,
    reviewCount: 0,
    duration: 'Self-paced',
    students: 0,
    level: 'Beginner'
  }
};
