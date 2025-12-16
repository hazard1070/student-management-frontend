import React from 'react';
import { MapPin, Clock, Mail, Phone, Facebook, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t mt-20">
      <div className="px-8 py-12 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Left Column - Company Info */}
          <div>
            <h3 className="font-bold text-xl mb-6 text-gray-900">
              STUDENTSYNC MANAGEMENT APP
            </h3>
            <p className="text-sm text-gray-600 mb-6 leading-relaxed">
              Student management platform
            </p>
            
            {/* Address Section */}
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-800 text-sm">Our Address</h4>
              
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-gray-600">
                  <p>Nyarugenge District, Nyakabanda Sector (Nyagasozi Cell, Munanira 1 Village</p>
                  <p>KG 225 Ave) N Kigali, Rwanda</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-gray-600">
                  Working Hours: Monday - Friday 08:00 - 17:00
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Contact & Social */}
          <div className="grid grid-cols-2 gap-8">
            {/* Contact Us */}
            <div>
              <h4 className="font-bold text-lg mb-4 text-gray-900">Contact Us</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-green-500" />
                  <a 
                    href="mailto:fistondushimi@gmail.com" 
                    className="text-sm text-gray-600 hover:text-green-500 transition-colors"
                  >
                    fistondushimi@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-green-500" />
                  <a 
                    href="tel:+250784834058" 
                    className="text-sm text-gray-600 hover:text-green-500 transition-colors"
                  >
                    +250784834058
                  </a>
                </div>
              </div>
            </div>

              {/* Social Media */}
            <div>
              <h4 className="font-bold text-lg mb-4 text-gray-900">Social Media</h4>
              <div className="flex gap-3">
                <a 
                  href="https://www.instagram.com/dush_fistonhazard/?hl=en" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white border-2 border-gray-300 rounded-lg flex items-center justify-center hover:border-green-500 hover:bg-green-50 transition-all group"
                  aria-label="Follow us on Instagram"
                  title="Instagram"
                >
                  <svg className="w-5 h-5 text-gray-600 group-hover:text-green-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a 
                  href="https://web.facebook.com/me/" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white border-2 border-gray-300 rounded-lg flex items-center justify-center hover:border-green-500 hover:bg-green-50 transition-all group"
                  aria-label="Follow us on Facebook"
                  title="Facebook"
                >
                  <Facebook className="w-5 h-5 text-gray-600 group-hover:text-green-500" />
                </a>
                <a 
                  href="https://www.linkedin.com/" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white border-2 border-gray-300 rounded-lg flex items-center justify-center hover:border-green-500 hover:bg-green-50 transition-all group"
                  aria-label="Follow us on LinkedIn"
                  title="LinkedIn"
                >
                  <Linkedin className="w-5 h-5 text-gray-600 group-hover:text-green-500" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>


      {/* Copyright */}
      <div className="border-t bg-white">
        <div className="px-8 py-4 max-w-7xl mx-auto text-center">
          <p className="text-sm text-gray-500">
            © Copyright StudentSync. All Rights Reserved.
          </p>
        </div>
      </div>

      {/* Resolution Badge */}
      <div className="text-center py-3 bg-gray-50">
        <span className="inline-block px-4 py-1.5 text-white text-xs font-bold rounded">
        </span>
      </div>
    </footer>
  );
};

export default Footer;