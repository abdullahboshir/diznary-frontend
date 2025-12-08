"use client";

import { useState } from 'react';
import { 
  ArrowRight, 
  ExternalLink, 
  Github, 
  Eye, 
  Filter, 
  Grid3x3, 
  List, 
  ChevronDown,
  Star,
  TrendingUp,
  Calendar,
  Users,
  Target,
  Code,
  Palette,
  Globe,
  Smartphone,
  Database,
  Zap,
  Award,
  Clock
} from 'lucide-react';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const categories = [
    { id: 'all', label: 'All Projects', count: 15 },
    { id: 'web', label: 'Web Development', count: 8 },
    { id: 'mobile', label: 'Mobile Apps', count: 4 },
    { id: 'ecommerce', label: 'E-commerce', count: 5 },
    { id: 'uiux', label: 'UI/UX Design', count: 6 },
    { id: 'branding', label: 'Branding', count: 3 },
  ];

  const projects = [
    {
      id: 1,
      title: "E-commerce Platform",
      category: "web",
      client: "FashionHub",
      year: "2024",
      description: "Full-stack e-commerce solution with real-time inventory management and payment integration.",
      tags: ["React", "Node.js", "MongoDB", "Stripe"],
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&auto=format&fit=crop",
      status: "completed",
      featured: true,
      stats: {
        conversion: "+42%",
        performance: "95%",
        satisfaction: "4.8/5"
      }
    },
    {
      id: 2,
      title: "Health & Fitness App",
      category: "mobile",
      client: "FitLife",
      year: "2024",
      description: "Mobile fitness application with workout tracking, nutrition planning, and progress analytics.",
      tags: ["React Native", "Firebase", "Redux"],
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&auto=format&fit=crop",
      status: "in-progress",
      featured: true,
      stats: {
        downloads: "50K+",
        rating: "4.9/5",
        active: "15K"
      }
    },
    {
      id: 3,
      title: "Corporate Website Redesign",
      category: "uiux",
      client: "TechCorp",
      year: "2023",
      description: "Complete website redesign focusing on user experience and conversion rate optimization.",
      tags: ["Figma", "Next.js", "Tailwind CSS"],
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&auto=format&fit=crop",
      status: "completed",
      featured: false,
      stats: {
        traffic: "+65%",
        bounce: "-32%",
        leads: "+120%"
      }
    },
    {
      id: 4,
      title: "Food Delivery Platform",
      category: "web",
      client: "QuickBite",
      year: "2024",
      description: "Multi-vendor food delivery platform with real-time tracking and payment system.",
      tags: ["Vue.js", "Express", "PostgreSQL", "Socket.io"],
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&auto=format&fit=crop",
      status: "completed",
      featured: true,
      stats: {
        orders: "100K+",
        vendors: "500+",
        rating: "4.7/5"
      }
    },
    {
      id: 5,
      title: "Brand Identity System",
      category: "branding",
      client: "Bloom Beauty",
      year: "2023",
      description: "Complete brand identity including logo, color palette, typography, and brand guidelines.",
      tags: ["Illustrator", "Photoshop", "Branding"],
      image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&auto=format&fit=crop",
      status: "completed",
      featured: false,
      stats: {
        recognition: "+80%",
        engagement: "+150%",
        loyalty: "+45%"
      }
    },
    {
      id: 6,
      title: "Learning Management System",
      category: "web",
      client: "EduTech Inc",
      year: "2024",
      description: "Platform for online courses with video streaming, quizzes, and progress tracking.",
      tags: ["React", "Django", "AWS", "Video.js"],
      image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&auto=format&fit=crop",
      status: "in-progress",
      featured: false,
      stats: {
        students: "10K+",
        courses: "200+",
        completion: "85%"
      }
    },
    {
      id: 7,
      title: "Travel Companion App",
      category: "mobile",
      client: "Wanderlust",
      year: "2023",
      description: "Mobile application for travel planning, booking, and destination discovery.",
      tags: ["Flutter", "Node.js", "Google Maps API"],
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&auto=format&fit=crop",
      status: "completed",
      featured: true,
      stats: {
        downloads: "200K+",
        bookings: "50K+",
        rating: "4.8/5"
      }
    },
    {
      id: 8,
      title: "Analytics Dashboard",
      category: "uiux",
      client: "DataInsights",
      year: "2024",
      description: "Real-time analytics dashboard with interactive charts and data visualization.",
      tags: ["React", "D3.js", "Chart.js", "Express"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop",
      status: "completed",
      featured: false,
      stats: {
        users: "5K+",
        queries: "1M+/day",
        uptime: "99.9%"
      }
    },
  ];

  const stats = [
    { label: "Projects Completed", value: "150+", icon: <Target className="w-5 h-5" /> },
    { label: "Happy Clients", value: "85+", icon: <Users className="w-5 h-5" /> },
    { label: "Years Experience", value: "5+", icon: <Calendar className="w-5 h-5" /> },
    { label: "Awards Won", value: "12", icon: <Award className="w-5 h-5" /> },
  ];

  const technologies = [
    { name: "React", icon: <Code className="w-4 h-4" />, projects: 45 },
    { name: "Next.js", icon: <Globe className="w-4 h-4" />, projects: 32 },
    { name: "Node.js", icon: <Database className="w-4 h-4" />, projects: 38 },
    { name: "TypeScript", icon: <Code className="w-4 h-4" />, projects: 28 },
    { name: "Tailwind", icon: <Palette className="w-4 h-4" />, projects: 52 },
    { name: "React Native", icon: <Smartphone className="w-4 h-4" />, projects: 18 },
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <div className="min-h-screen bg-white">
      
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative bg-black text-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="lg:w-1/2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-px bg-white"></div>
                <span className="text-sm font-medium tracking-widest uppercase">Our Work</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
                <span className="block">Crafting Digital</span>
                <span className="block">Excellence</span>
              </h1>
              
              <p className="text-xl text-gray-300 mb-10 max-w-2xl">
                Explore our portfolio of innovative digital solutions. Each project tells a story of 
                creativity, precision, and impactful results.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <button className="px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-100 transition-all flex items-center gap-2">
                  View Featured <ArrowRight className="w-4 h-4" />
                </button>
                <button className="px-8 py-3 border-2 border-white text-white font-semibold rounded-full hover:bg-white/10 transition-all">
                  Download Portfolio
                </button>
              </div>
            </div>
            
            <div className="lg:w-1/2">
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, index) => (
                  <div key={index} className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-white/10 rounded-lg">
                        {stat.icon}
                      </div>
                      <div className="text-3xl font-bold">{stat.value}</div>
                    </div>
                    <div className="text-sm text-gray-300">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent"></div>
       
      </section>

      {/* ==================== PORTFOLIO CONTROLS ==================== */}
      <section className="py-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            
            {/* Technologies */}
            <div className="flex items-center flex-wrap gap-4">
              <span className="text-sm font-medium text-gray-600">Tech Stack:</span>
              <div className="flex flex-wrap gap-2">
                {technologies.map((tech, index) => (
                  <div 
                    key={index} 
                    className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-full text-sm"
                  >
                    {tech.icon}
                    <span className="font-medium">{tech.name}</span>
                    <span className="text-gray-500 text-xs">({tech.projects})</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* View Controls */}
            <div className="flex items-center gap-6">
              {/* Filter Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-full hover:bg-gray-50 transition-all"
                >
                  <Filter className="w-4 h-4" />
                  <span className="font-medium">
                    {categories.find(c => c.id === activeFilter)?.label}
                  </span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                
                {showFilters && (
                  <div className="absolute top-full mt-2 left-0 bg-white border border-gray-200 rounded-xl shadow-2xl py-2 min-w-[200px] z-50">
                    {categories.map((category) => (
                      <button
                        key={category.id}
                        onClick={() => {
                          setActiveFilter(category.id);
                          setShowFilters(false);
                        }}
                        className={`flex items-center justify-between w-full px-4 py-3 text-left hover:bg-gray-50 transition-all ${
                          activeFilter === category.id ? 'bg-gray-100 font-medium' : ''
                        }`}
                      >
                        <span>{category.label}</span>
                        <span className="text-gray-500 text-sm">{category.count}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              
              {/* View Toggle */}
              <div className="flex items-center gap-1 p-1 bg-gray-100 rounded-full">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-full transition-all ${
                    viewMode === 'grid' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <Grid3x3 className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-full transition-all ${
                    viewMode === 'list' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== PORTFOLIO GRID ==================== */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                <div 
                  key={project.id}
                  className={`group relative overflow-hidden rounded-2xl border border-gray-200 hover:border-black transition-all duration-300 ${
                    selectedProject === project.id ? 'ring-2 ring-black' : ''
                  }`}
                  onMouseEnter={() => setSelectedProject(project.id)}
                  onMouseLeave={() => setSelectedProject(null)}
                >
                  {/* Featured Badge */}
                  {project.featured && (
                    <div className="absolute top-4 left-4 z-10">
                      <div className="flex items-center gap-2 px-3 py-1 bg-black text-white text-xs font-medium rounded-full">
                        <Star className="w-3 h-3" />
                        Featured
                      </div>
                    </div>
                  )}
                  
                  {/* Status Badge */}
                  <div className="absolute top-4 right-4 z-10">
                    <div className={`px-3 py-1 text-xs font-medium rounded-full ${
                      project.status === 'completed' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {project.status === 'completed' ? 'Live' : 'In Progress'}
                    </div>
                  </div>
                  
                  {/* Project Image */}
                  <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  
                  {/* Project Info */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-500">{project.year}</span>
                        <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                        <span className="text-sm font-medium text-black uppercase">
                          {project.category}
                        </span>
                      </div>
                      <span className="text-sm font-medium text-gray-600">{project.client}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold mb-3 group-hover:text-black transition-colors">
                      {project.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {project.description}
                    </p>
                    
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag, index) => (
                        <span 
                          key={index}
                          className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
                      {Object.entries(project.stats).map(([key, value], index) => (
                        <div key={index} className="text-center">
                          <div className="text-lg font-bold text-black">{value}</div>
                          <div className="text-xs text-gray-500 capitalize">{key}</div>
                        </div>
                      ))}
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="flex gap-3 mt-6">
                      <button className="flex-1 py-2.5 bg-black text-white font-medium rounded-lg hover:bg-gray-900 transition-all flex items-center justify-center gap-2">
                        <Eye className="w-4 h-4" />
                        View Details
                      </button>
                      <button className="p-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all">
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* List View */
            <div className="space-y-6">
              {filteredProjects.map((project) => (
                <div 
                  key={project.id}
                  className="group border border-gray-200 rounded-xl hover:border-black transition-all overflow-hidden"
                >
                  <div className="flex flex-col lg:flex-row">
                    {/* Image */}
                    <div className="lg:w-1/3">
                      <div className="aspect-[16/9] overflow-hidden">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="lg:w-2/3 p-8">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            {project.featured && (
                              <div className="flex items-center gap-1 px-2 py-1 bg-black text-white text-xs font-medium rounded">
                                <Star className="w-3 h-3" />
                                Featured
                              </div>
                            )}
                            <span className="text-sm text-gray-500">{project.year}</span>
                            <span className="text-sm font-medium text-black uppercase">
                              {project.category}
                            </span>
                          </div>
                          <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                          <div className="flex items-center gap-2 text-gray-600 mb-4">
                            <span className="font-medium">Client:</span>
                            <span>{project.client}</span>
                          </div>
                        </div>
                        <div className={`px-3 py-1 text-sm font-medium rounded-full ${
                          project.status === 'completed' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {project.status === 'completed' ? 'Live' : 'In Progress'}
                        </div>
                      </div>
                      
                      <p className="text-gray-600 mb-6">{project.description}</p>
                      
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-2">
                          {project.tags.map((tag, index) => (
                            <span 
                              key={index}
                              className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <button className="px-4 py-2 bg-black text-white font-medium rounded-lg hover:bg-gray-900 transition-all flex items-center gap-2">
                            <Eye className="w-4 h-4" />
                            Case Study
                          </button>
                          <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all">
                            <ExternalLink className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          
          {/* Empty State */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center">
                <Filter className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold mb-3">No Projects Found</h3>
              <p className="text-gray-600 max-w-md mx-auto mb-8">
                No projects match your selected filters. Try selecting a different category.
              </p>
              <button
                onClick={() => setActiveFilter('all')}
                className="px-6 py-3 bg-black text-white font-medium rounded-lg hover:bg-gray-900 transition-all"
              >
                View All Projects
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ==================== PROCESS SECTION ==================== */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="w-12 h-px bg-gray-300"></div>
              <span className="text-sm font-medium tracking-widest uppercase text-gray-600">Our Process</span>
              <div className="w-12 h-px bg-gray-300"></div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">How We Work</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              A systematic approach to delivering exceptional results, from concept to launch.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { 
                step: "01", 
                title: "Discovery", 
                description: "Understanding your goals, audience, and requirements",
                icon: <Target className="w-6 h-6" />
              },
              { 
                step: "02", 
                title: "Design", 
                description: "Creating intuitive interfaces and engaging user experiences",
                icon: <Palette className="w-6 h-6" />
              },
              { 
                step: "03", 
                title: "Development", 
                description: "Building robust, scalable solutions with modern technologies",
                icon: <Code className="w-6 h-6" />
              },
              { 
                step: "04", 
                title: "Deployment", 
                description: "Launching, monitoring, and optimizing for peak performance",
                icon: <Zap className="w-6 h-6" />
              },
            ].map((process, index) => (
              <div key={index} className="relative">
                <div className="bg-white p-8 rounded-2xl border border-gray-200 hover:border-black transition-all h-full">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center text-lg font-bold">
                      {process.step}
                    </div>
                    <div className="p-2 bg-gray-100 rounded-lg">
                      {process.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{process.title}</h3>
                  <p className="text-gray-600">{process.description}</p>
                </div>
                
                {/* Connecting line (except last) */}
                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 right-0 w-8 h-px bg-gray-300 translate-x-full"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CTA SECTION ==================== */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Start Your Next Project?
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Let's create something amazing together. Our team is ready to bring your vision to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-all flex items-center justify-center gap-2">
              Start a Project <ArrowRight className="w-4 h-4" />
            </button>
            <button className="px-8 py-3 border-2 border-white text-white font-semibold rounded-full hover:bg-white/10 transition-all">
              Schedule a Call
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;