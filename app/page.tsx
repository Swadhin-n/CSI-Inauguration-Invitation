'use client';

import { useState } from 'react';
import { ChevronDown, Calendar, MapPin } from 'lucide-react';

export default function Page() {
  const [step, setStep] = useState(1);
  const [confirmed, setConfirmed] = useState(false);

  return (
    <main className="text-white min-h-screen">
      {/* PAGE 1 - Non-scrollable, Fixed Height */}
      {step === 1 && (
        <div className="relative min-h-screen flex flex-col items-center justify-start px-4 md:px-6 overflow-y-auto lg:overflow-hidden py-8 md:py-10 lg:fixed lg:inset-0">
          {/* Main Content - Center */}
          <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-6 mt-6 md:mt-10 lg:mt-12 w-full">
            <div className="backdrop-blur-sm bg-gray-900/30 border border-cyan-500/20 rounded-3xl p-8 sm:p-10 md:p-12 lg:p-16 pb-12 sm:pb-14 md:pb-16 lg:pb-20 pt-6 sm:pt-8 md:pt-10 lg:pt-12 shadow-2xl min-h-[520px] sm:min-h-[580px] md:min-h-[640px] lg:min-h-[720px] flex items-start">
              <div className="text-center space-y-6 md:space-y-8 w-full">
                {/* Pallotti Logo */}
                <div className="flex flex-col items-center justify-center">
                  <img
                    src="/Pallotti LOGO.webp"
                    alt="Pallotti College Logo"
                    className="h-36 md:h-44 lg:h-48 filter brightness-0 invert"
                  />
                  <p className="mt-3 text-lg md:text-xl lg:text-2xl font-bold font-poppins text-white tracking-wide">
                    Department of Computer Science and Engineering
                  </p>
                </div>

                {/* CSI Logo */}
                <div className="flex items-center justify-center">
                  <img
                    src="/csi_logo.webp"
                    alt="CSI Logo"
                    className="h-40 md:h-48 lg:h-56"
                  />
                </div>

                {/* Inaugural Ceremony Text */}
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold font-poppins text-blue-200 tracking-wide">
                  CSI Students Branch Inaugural Ceremony
                </h2>

                {/* Description */}
                <p className="text-gray-300 text-sm sm:text-base md:text-lg lg:text-xl font-inter max-w-3xl mx-auto leading-relaxed">
                  A celebration of technology, innovation, and academic excellence in the Department of Computer Science and Engineering
                </p>

                <div className="mx-auto h-px w-24 bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"></div>

                <p className="text-gray-300 text-xs sm:text-sm md:text-base font-inter max-w-3xl mx-auto">
                  Join faculty, students, and guests for the CSI inauguration, keynote address, and the LLM workshop session.
                </p>

                <div className="pt-2">
                  <button
                    onClick={() => setStep(2)}
                    className="group relative px-8 md:px-10 lg:px-12 py-3 md:py-3.5 lg:py-4 text-base md:text-lg lg:text-xl font-medium font-poppins text-white overflow-hidden rounded-full transition-all duration-500 hover:scale-105"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 opacity-80 group-hover:opacity-100 transition-opacity rounded-full"></div>
                    <span className="relative flex items-center justify-center gap-3">
                      View Full Details
                      <ChevronDown className="w-6 h-6 group-hover:translate-y-1 transition-transform" />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PAGE 2 - Scrollable */}
      {step === 2 && (
        <div className="relative min-h-screen py-12 md:py-14 lg:py-20 px-4 md:px-6">
          <div className="w-full max-w-4xl md:max-w-5xl mx-auto relative z-10">
            {/* College Logo at Top */}
            {/* Main Invitation Card */}
            <div className="backdrop-blur-sm bg-gray-900/40 border border-cyan-500/30 rounded-3xl overflow-hidden shadow-2xl hover:border-cyan-500/50 transition-all duration-500 mb-12">
              {/* Animated Header Gradient */}
              <div className="h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-500"></div>

              <div className="p-8 md:p-10 lg:p-16 space-y-12">
                {/* Pallotti Logo */}
                <div className="flex flex-col items-center justify-center">
                  <img
                    src="/Pallotti LOGO.webp"
                    alt="Pallotti College Logo"
                    className="h-36 md:h-44 lg:h-48 filter brightness-0 invert"
                  />
                  <p className="mt-3 text-lg md:text-xl lg:text-2xl font-bold font-poppins text-white tracking-wide">
                    Department of Computer Science and Engineering
                  </p>
                </div>

                {/* Title Section - CSI Name */}
                <div className="text-center space-y-6 border-b border-gray-700/50 pb-10">
                  <p className="text-cyan-400/70 text-sm uppercase tracking-widest font-medium font-inter">
                    You Are Cordially Invited
                  </p>
                  <div className="flex flex-col items-center justify-center gap-4">
                    <img
                      src="/csi_logo.webp"
                      alt="CSI Logo"
                      className="h-32 md:h-40 lg:h-44"
                    />
                    <p className="text-gray-300 text-xl md:text-2xl lg:text-3xl font-semibold font-poppins">CSI Students Branch Inaugural Ceremony</p>
                  </div>
                </div>

                {/* Event Details Grid */}
                <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                  {/* Date & Time Card */}
                  <div className="backdrop-blur-sm bg-cyan-500/10 border border-cyan-500/30 rounded-2xl p-6 md:p-8 hover:bg-cyan-500/15 hover:border-cyan-500/50 transition-all duration-500 group">
                    <div className="flex items-start gap-4">
                      <Calendar className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                      <div className="flex-1">
                        <p className="text-cyan-400/60 text-xs uppercase tracking-widest mb-3 font-medium font-inter">Date & Time</p>
                        <p className="text-3xl font-bold font-poppins text-white mb-2">13 February</p>
                        <p className="text-gray-300 text-lg font-inter">12:15 PM - 1:15 PM</p>
                      </div>
                    </div>
                  </div>

                  {/* Location Card */}
                  <div className="backdrop-blur-sm bg-blue-500/10 border border-blue-500/30 rounded-2xl p-6 md:p-8 hover:bg-blue-500/15 hover:border-blue-500/50 transition-all duration-500 group">
                    <div className="flex items-start gap-4">
                      <MapPin className="w-6 h-6 text-blue-400 flex-shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                      <div className="flex-1">
                        <p className="text-blue-400/60 text-xs uppercase tracking-widest mb-3 font-medium font-inter">Venue</p>
                        <p className="text-2xl font-bold font-poppins text-white mb-1">Auditorium B-Block</p>
                        <p className="text-gray-300 font-inter">2nd Floor</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Agenda Timeline */}
                <div className="border-t border-gray-700/50 pt-8 md:pt-10">
                  <h3 className="text-3xl font-bold font-poppins text-cyan-300 mb-10">Agenda</h3>
                  <div className="space-y-8">
                    {/* Timeline Item 1 */}
                    <div className="flex gap-6 group">
                      <div className="relative flex flex-col items-center">
                        <div className="w-4 h-4 rounded-full bg-gradient-to-br from-cyan-400 to-cyan-500 ring-4 ring-cyan-400/30"></div>
                        <div className="w-0.5 h-20 bg-gradient-to-b from-cyan-400/50 to-transparent mt-2"></div>
                      </div>
                      <div className="pb-8">
                        <p className="text-xl font-semibold font-poppins text-white">CSI Students Branch Inaugural Ceremony</p>
                        <p className="text-cyan-400/70 text-sm mt-2 font-inter">12:15 PM - 1:15 PM</p>
                        <p className="text-gray-400 text-sm mt-3 leading-relaxed font-inter">Opening remarks, keynote address, and celebration of the CSI club establishment</p>
                        <div className="mt-4 pt-4 border-t border-gray-700/30">
                          <p className="text-blue-200 text-sm md:text-base font-bold font-poppins">Chief Guest:</p>
                          <p className="text-white text-base md:text-lg font-bold font-poppins mt-2">Mr. Allan Abraham</p>
                          <p className="text-gray-200 text-sm md:text-base font-bold font-poppins mt-1">Director & Corporate Trainer</p>
                          <p className="text-gray-300 text-xs md:text-sm font-inter mt-1">15+ Years Experience (Industry & Academics)</p>
                          <p className="text-gray-300 text-xs md:text-sm font-inter">SS Infotech, Nagpur</p>
                        </div>
                      </div>
                    </div>

                    {/* Timeline Item 2 */}
                    <div className="flex gap-6 group">
                      <div className="relative flex flex-col items-center">
                        <div className="w-4 h-4 rounded-full bg-gradient-to-br from-blue-400 to-blue-500 ring-4 ring-blue-400/30"></div>
                        <div className="w-0.5 h-20 bg-gradient-to-b from-blue-400/50 to-transparent mt-2"></div>
                      </div>
                      <div className="pb-8">
                        <p className="text-xl font-semibold font-poppins text-white">Badge Distribution</p>
                        <p className="text-blue-400/70 text-sm mt-2 font-inter">Following the ceremony</p>
                        <p className="text-gray-400 text-sm mt-3 leading-relaxed font-inter">Official CSI membership badges and certificates distribution</p>
                      </div>
                    </div>

                    {/* Timeline Item 3 */}
                    <div className="flex gap-6 group">
                      <div className="relative flex flex-col items-center">
                        <div className="w-4 h-4 rounded-full bg-gradient-to-br from-cyan-400 to-blue-400 ring-4 ring-cyan-400/30"></div>
                      </div>
                      <div>
                        <p className="text-xl font-semibold font-poppins text-white">LLM Workshop</p>
                        <p className="text-cyan-400/70 text-sm mt-2 font-inter">Following badge distribution</p>
                        <p className="text-gray-400 text-sm mt-3 leading-relaxed font-inter">Hands-on workshop exploring Large Language Models and AI applications</p>
                        <div className="mt-3 pt-3 border-t border-gray-700/30">
                          <p className="text-blue-300 text-sm md:text-base font-bold font-poppins">Industry Expert:</p>
                          <p className="text-white text-base md:text-lg font-bold font-poppins mt-2">Mr. Harshwardhan Karkar</p>
                          <p className="text-gray-200 text-sm md:text-base font-semibold font-poppins mt-1">(Principal Architect) Persistent University, 
                            <br></br>Persistent System Limited</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Why Attend Section */}
                <div className="backdrop-blur-sm bg-cyan-500/10 border border-cyan-500/30 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold font-poppins text-cyan-300 mb-8">Key Highlights</h3>
                  <ul className="space-y-4 text-gray-300">
                    <li className="flex items-start gap-4 group hover:text-cyan-300 transition-colors">
                      <span className="text-cyan-400 font-bold font-poppins mt-1 group-hover:translate-x-2 transition-transform">→</span>
                      <span className="font-inter">Celebrate the CSI inauguration with faculty, students, and guests</span>
                    </li>
                    <li className="flex items-start gap-4 group hover:text-cyan-300 transition-colors">
                      <span className="text-cyan-400 font-bold font-poppins mt-1 group-hover:translate-x-2 transition-transform">→</span>
                      <span className="font-inter">Hear from industry experts and explore current AI and LLM trends</span>
                    </li>
                    <li className="flex items-start gap-4 group hover:text-cyan-300 transition-colors">
                      <span className="text-cyan-400 font-bold font-poppins mt-1 group-hover:translate-x-2 transition-transform">→</span>
                      <span className="font-inter">Connect with the CSI community and discover opportunities to collaborate</span>
                    </li>
                    <li className="flex items-start gap-4 group hover:text-cyan-300 transition-colors">
                      <span className="text-cyan-400 font-bold font-poppins mt-1 group-hover:translate-x-2 transition-transform">→</span>
                      <span className="font-inter">Be part of a vibrant academic and professional network on campus</span>
                    </li>
                  </ul>
                </div>

                {/* Call to Action Button */}
                <div className="flex flex-col items-center gap-4 pt-4">
                  {!confirmed ? (
                    <button 
                      onClick={() => setConfirmed(true)}
                      className="group relative px-12 py-4 text-lg font-medium font-poppins text-white overflow-hidden rounded-xl transition-all duration-500 hover:scale-105"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 opacity-80 group-hover:opacity-100 transition-opacity"></div>
                      <span className="relative">RSVP</span>
                    </button>
                  ) : (
                    <div className="backdrop-blur-sm bg-green-500/10 border border-green-500/30 rounded-xl px-8 py-4 text-center">
                      <p className="text-green-400 text-lg font-semibold font-poppins mb-1">Thank You!</p>
                      <p className="text-gray-300 text-sm font-inter">We look forward to seeing you at the ceremony</p>
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="text-center pt-10 border-t border-gray-700/50">
                  <p className="text-gray-200 text-lg md:text-xl font-semibold font-poppins">
                    Department of Computer Science & Engineering
                  </p>
                  <p className="text-cyan-300 text-base md:text-lg mt-3 italic font-semibold font-poppins">
                    "Innovation, Technology, and Excellence in Computing"
                  </p>
                  <p className="text-gray-500 text-xs mt-4 font-inter">
                    Made with love by Swadhin Upadhyay and Nikita Bhushanwar
                  </p>
                </div>
              </div>
            </div>

            {/* Back Navigation */}
            <div className="text-center mb-12">
              <button
                onClick={() => {
                  setConfirmed(false);
                  setStep(1);
                }}
                className="inline-flex items-center gap-2 text-gray-400 hover:text-cyan-300 font-medium font-poppins transition-colors group"
              >
                <ChevronDown className="w-5 h-5 rotate-90 group-hover:-translate-x-1 transition-transform" />
                <span>Back to Invitation</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
