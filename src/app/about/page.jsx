import { 
  Users, 
  BookOpen, 
  Award, 
  Target, 
  Heart, 
  Zap, 
  Globe, 
  Star,
  TrendingUp,
  Shield,
  Clock,
  CheckCircle
} from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
  const stats = [
    { icon: Users, label: "Active Students", value: "50,000+", color: "text-blue-600" },
    { icon: BookOpen, label: "Courses Available", value: "1,200+", color: "text-green-600" },
    { icon: Award, label: "Expert Instructors", value: "500+", color: "text-purple-600" },
    { icon: Star, label: "Average Rating", value: "4.8/5", color: "text-yellow-600" }
  ];

  const values = [
    {
      icon: Target,
      title: "Mission-Driven",
      description: "Democratizing quality education by making it accessible, affordable, and engaging for learners worldwide."
    },
    {
      icon: Heart,
      title: "Student-Centric",
      description: "Every decision we make puts our students first, ensuring the best learning experience possible."
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "Constantly evolving our platform with cutting-edge technology to enhance the learning journey."
    },
    {
      icon: Globe,
      title: "Global Community",
      description: "Building bridges across cultures and continents through the universal language of knowledge."
    }
  ];

  const features = [
    {
      icon: TrendingUp,
      title: "Adaptive Learning",
      description: "AI-powered personalized learning paths that adapt to your pace and style."
    },
    {
      icon: Shield,
      title: "Verified Certificates",
      description: "Industry-recognized certificates that boost your career prospects."
    },
    {
      icon: Clock,
      title: "Flexible Schedule",
      description: "Learn at your own pace with lifetime access to course materials."
    },
    {
      icon: CheckCircle,
      title: "Quality Assurance",
      description: "Rigorous course review process ensuring only the highest quality content."
    }
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "CEO & Founder",
      image: "/api/placeholder/150/150",
      bio: "Former EdTech executive with 15+ years of experience in transforming education."
    },
    {
      name: "Michael Chen",
      role: "CTO",
      image: "/api/placeholder/150/150",
      bio: "Tech visionary who led engineering teams at top Silicon Valley companies."
    },
    {
      name: "Dr. Emily Rodriguez",
      role: "Head of Curriculum",
      image: "/api/placeholder/150/150",
      bio: "Educational psychologist with PhD from Stanford, expert in learning methodologies."
    },
    {
      name: "David Kim",
      role: "Head of Design",
      image: "/api/placeholder/150/150",
      bio: "Award-winning UX designer focused on creating intuitive learning experiences."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800 text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Empowering Minds,
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
                Transforming Lives
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              CourseHub is more than an educational platform—we're a catalyst for personal and professional growth, 
              connecting passionate learners with world-class instructors.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-colors">
                Our Story
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                Join Our Mission
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4`}>
                  <stat.icon className={`h-8 w-8 ${stat.color}`} />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Story: From Vision to Reality
              </h2>
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  Founded in 2020 during a time when the world needed flexible, accessible education more than ever, 
                  CourseHub emerged from a simple yet powerful belief: everyone deserves access to quality learning opportunities.
                </p>
                <p>
                  What started as a small team of educators and technologists has grown into a thriving global community. 
                  We've witnessed thousands of career transformations, skill developments, and personal breakthroughs.
                </p>
                <p>
                  Today, we continue to innovate and expand, always keeping our core mission at heart: 
                  making learning engaging, accessible, and impactful for every individual who joins our platform.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-400 to-purple-600 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Our Impact</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 mr-3 text-green-400" />
                    <span>95% course completion rate</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 mr-3 text-green-400" />
                    <span>78% career advancement within 6 months</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 mr-3 text-green-400" />
                    <span>Supporting learners in 150+ countries</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 mr-3 text-green-400" />
                    <span>500M+ minutes of learning delivered</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These principles guide every decision we make and every feature we build
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mb-6 group-hover:scale-110 transition-transform">
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose CourseHub?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We've built features that matter most to learners and educators
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
                  <feature.icon className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Leadership Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Passionate individuals dedicated to revolutionizing education
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-6">
                  <div className="w-32 h-32 mx-auto bg-gradient-to-br from-blue-400 to-purple-600 rounded-full p-1">
                    <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center">
                      <Users className="h-12 w-12 text-gray-400" />
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Join thousands of learners who are already transforming their careers and lives through CourseHub. 
            Your future self will thank you.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-colors">
              Browse Courses
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-colors">
              Become an Instructor
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
