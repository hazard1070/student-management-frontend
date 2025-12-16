import React from 'react';
import Header from './Header';
import Footer from './Footer';

const LandingPage = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = React.useState('all');

  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'foundations', label: 'Foundations period' },
    { id: 'sports', label: 'Sports Culture' },
    { id: 'projects', label: 'Projects phase' }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header onNavigate={onNavigate} showGetStarted={true} />

      {/* Hero Section */}
      <section className="px-8 py-16 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <p className="text-green-500 text-base font-semibold mb-4">
              Students management platform
            </p>
            <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight text-gray-900">
              STUDENTSYNC<br />
              <span className="text-green-600">MANAGEMENT WEB APP</span>
            </h1>
            <p className="text-gray-600 text-lg mb-8 font-medium">
              Students for the Academic Year 2025/2026
            </p>
            <div className="flex gap-4">
              <button className="px-8 py-3 border-2 border-green-500 text-green-600 rounded-lg hover:bg-green-50 font-semibold transition-all">
                Learn More
              </button>
              <button 
                onClick={() => onNavigate('students')}
                className="px-8 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 font-semibold transition-all shadow-lg"
              >
                All Students
              </button>
            </div>
          </div>

          {/* Right Image Grid */}
          <div className="grid grid-cols-2 gap-3">
            {/* Large image spanning 2 columns */}
            <div className="col-span-2 rounded-2xl overflow-hidden shadow-lg">
              <img 
                src="/images/gallery/campus-life.jpg" 
                alt="Kepler College Students" 
                className="w-full h-56 object-cover hover:scale-105 transition-transform duration-300" 
              />
            </div>
            {/* Two small images side by side */}
            <div className="rounded-2xl overflow-hidden shadow-md">
              <img 
                src="/images/hero/study.jpg" 
                alt="Student Studying" 
                className="w-full h-40 object-cover hover:scale-105 transition-transform duration-300" 
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-md">
              <img 
                src="/images/hero/group.jpg" 
                alt="Students Group Discussion" 
                className="w-full h-40 object-cover hover:scale-105 transition-transform duration-300" 
              />
            </div>
            {/* Wide image spanning 2 columns */}
            <div className="col-span-2 rounded-2xl overflow-hidden shadow-lg">
              <img 
                src="/images/hero/activity.jpg" 
                alt="Campus Activities" 
                className="w-full h-40 object-cover hover:scale-105 transition-transform duration-300" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vibrant Culture Text */}
      <section className="px-8 py-6 max-w-7xl mx-auto text-center">
        <p className="text-green-500 text-sm font-semibold uppercase tracking-wide">
          Vibrant Culture
        </p>
      </section>

      {/* Feature Cards Section - Kepler College Students management */}
      <section className="px-8 py-8 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center text-gray-900">
          Kepler College Students management
        </h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          {/* Card 1 - Digital Transformation - LEFT with RED border */}
          <div className="bg-white p-8 rounded-2xl border-l-4 border-red-400 shadow-md hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-red-50 rounded-xl flex items-center justify-center mb-5">
              <span className="text-3xl">📚</span>
            </div>
            <h3 className="text-xl font-bold mb-4 text-gray-900">Digital transformation</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Digital transformation empowers students with tools and skills that extend beyond technical proficiency, fostering a learning environment where ethical digital citizenship and innovative thinking drive success in an increasingly connected world.
            </p>
          </div>
          
          {/* Card 2 - Disciplined and Productive - PURPLE CENTER */}
          <div className="bg-purple-700 text-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow">
            <div className="w-14 h-14 bg-purple-600 rounded-xl flex items-center justify-center mb-5">
              <span className="text-3xl">⚖️</span>
            </div>
            <h3 className="text-xl font-bold mb-4">Disciplined and Productive</h3>
            <p className="text-sm leading-relaxed opacity-95">
              Discipline in time, as well as discipline in all matters and professionalism. Organized and able to manage their optimal activities so that all their time can be valuable and productive every day.
            </p>
          </div>
          
          {/* Card 3 - Race Towards Goodness - RIGHT with GOLD icon */}
          <div className="bg-white p-8 rounded-2xl border-l-4 border-gray-300 shadow-md hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center mb-5">
              <span className="text-3xl">🏃</span>
            </div>
            <h3 className="text-xl font-bold mb-4 text-gray-900">Race Towards Goodness</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Competing and striving in goodness. Having speed and accuracy in doing good deeds. Trained to act swiftly in matters, completing tasks speedily and efficiently.
            </p>
          </div>
        </div>

        {/* Resolution Badge */}
        <div className="text-center mt-8">
          <span className="inline-block px-4 py-2 text-white text-xs font-bold rounded">
           
          </span>
        </div>
      </section>

      {/* Gallery Section - Kepler College Students Lifestyle */}
      <section className="px-8 py-16 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-8">
          <p className="text-green-500 text-sm font-semibold uppercase tracking-wide mb-2">Gallery</p>
          <h2 className="text-3xl font-bold text-gray-800">
            Kepler College Students Lifestyle
          </h2>
        </div>

        {/* Tabs Navigation */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex bg-white border-b-2 border-gray-200">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 text-sm font-medium transition-all relative ${
                  activeTab === tab.id
                    ? 'text-green-500'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-500"></span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Images Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Image 1 */}
          <div className="group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 relative">
            <img 
              src="/images/hero/main.jpg" 
              alt="Campus Life Activities" 
              className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-4 left-4 text-white">
                <p className="text-sm font-semibold">Campus Life</p>
                <p className="text-xs opacity-90">Daily activities</p>
              </div>
            </div>
          </div>

          {/* Image 2 - Featured with Sports Culture label */}
          <div className="group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 relative">
            <img 
              src="/images/gallery/sports.jpg" 
              alt="Sports and Events" 
              className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500" 
            />
            <div className="absolute top-4 left-4">
              <span className="px-4 py-2 bg-green-500 text-white text-xs font-semibold rounded-full shadow-lg">
                Sports Culture
              </span>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-4 left-4 text-white">
                <p className="text-sm font-semibold">Sports Events</p>
                <p className="text-xs opacity-90">Team activities</p>
              </div>
            </div>
          </div>

          {/* Image 3 */}
          <div className="group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 relative">
            <img 
              src="/images/gallery/graduation.jpg" 
              alt="Graduation Ceremony" 
              className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-4 left-4 text-white">
                <p className="text-sm font-semibold">Graduation</p>
                <p className="text-xs opacity-90">Celebration day</p>
              </div>
            </div>
          </div>
        </div>

        {/* View More Button */}
        <div className="text-center mt-10">
          <button className="px-8 py-3 border-2 border-green-500 text-green-500 rounded-full hover:bg-green-50 font-medium transition-all hover:shadow-md">
            View More Photos
          </button>
        </div>

        {/* Image Resolution Info */}
        <div className="text-center mt-6">
          <span className="inline-block px-4 py-2 text-white text-xs font-semibold rounded">
          
          </span>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;