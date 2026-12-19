import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../../data/portfolioData';
import { SectionHeading } from '../common/SectionHeading';
import { EditorialCard } from '../common/EditorialCard';
import { Landmark, MapPin, Feather } from 'lucide-react';

export const MyRootsSection: React.FC = () => {
  const { nativeRoots } = personalInfo;

  const culturalCaptions = [
    {
      title: 'Chettinad Heritage Mansion (Karaikudi)',
      tamil: 'காரைக்குடி செட்டிநாடு மாளிகை',
    },
    {
      title: 'Veera Vilaiyattu – Jallikattu Heritage',
      tamil: 'ஜல்லிக்கட்டு • தமிழ் வீர விளையாட்டு',
    },
    {
      title: 'Traditional Vazhaielai Virundhu',
      tamil: 'பாரம்பரிய வாழை இலை விருந்து',
    },
  ];

  return (
    <section
      id="roots"
      className="relative py-24 bg-canvas-100 border-b border-canvas-300 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          number="06"
          eyebrow="CULTURAL ORIGINS • LET'S TAKE A BREAK"
          title={nativeRoots.title}
          subtitle="Grounded by the soil of Tamil Nadu—where centuries of Chettinad structural craft inspire clear, enduring engineering."
        />

        {/* Central Editorial Proverb Spread */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto mb-14 bg-olive-600 text-white p-7 sm:p-10 text-center shadow-editorial-md relative overflow-hidden"
        >
          {/* Decorative corner slash */}
          <div
            className="absolute top-0 right-0 w-20 h-20 bg-white/10 pointer-events-none"
            style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
          />
          <Feather size={22} className="text-olive-100 mx-auto mb-3" />
          <h3 className="font-tamil text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2">
            "{nativeRoots.quoteTamil}"
          </h3>
          <p className="font-serif italic text-olive-100 text-base sm:text-lg">
            "{nativeRoots.quote}"
          </p>
        </motion.div>

        {/* Split Architecture + 3-Photo Editorial Collage (Matches Slides 10 & 26) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Narrative Story Column (6 Cols) */}
          <div className="lg:col-span-6 flex">
            <EditorialCard className="p-7 sm:p-9 flex flex-col justify-between w-full" accentPosition="top">
              <div>
                <div className="flex items-center gap-3 pb-4 mb-5 border-b border-canvas-300">
                  <span className="p-2.5 bg-olive-50 border border-olive-200 text-olive-600">
                    <Landmark size={20} />
                  </span>
                  <div>
                    <h4 className="font-serif text-lg sm:text-xl font-bold text-ink-900 uppercase tracking-wide">
                      The Architecture of Endurance
                    </h4>
                    <div className="flex items-center gap-1.5 text-xs font-mono text-olive-700 mt-0.5">
                      <MapPin size={12} />
                      <span>{nativeRoots.locationName}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 font-sans text-sm sm:text-base text-ink-600 leading-relaxed">
                  {nativeRoots.heritageText.map((para, idx) => (
                    <p key={idx} className="pl-4 border-l-2 border-olive-400">
                      {para}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-canvas-300 flex items-center justify-between text-xs font-mono text-ink-500 uppercase tracking-widest">
                <span className="font-tamil text-olive-700">தமிழ் மரபு • பொறியியல்</span>
                <span>EST. TAMIL ROOTS</span>
              </div>
            </EditorialCard>
          </div>

          {/* 3-Photo Editorial Collage Column (6 Cols) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {nativeRoots.galleryImages &&
              nativeRoots.galleryImages.map((imgUrl, gIdx) => {
                const isFirst = gIdx === 0;
                return (
                  <motion.div
                    key={gIdx}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: gIdx * 0.1 }}
                    className={`relative bg-canvas-50 border border-canvas-300 overflow-hidden shadow-editorial-sm group ${
                      isFirst ? 'sm:col-span-2 h-60 sm:h-64' : 'h-56 sm:h-60'
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={culturalCaptions[gIdx]?.title || `Cultural highlight ${gIdx + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/15 to-transparent" />

                    {/* Olive Diagonal Corner Tag */}
                    <div
                      className="absolute top-0 right-0 w-10 h-10 bg-olive-500/90 pointer-events-none"
                      style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
                    />

                    <div className="absolute bottom-3.5 left-4 right-4 text-white">
                      <p className="font-serif text-sm font-bold tracking-wide">
                        {culturalCaptions[gIdx]?.title || 'Cultural Heritage'}
                      </p>
                      <p className="font-tamil text-[11px] text-olive-100 mt-0.5">
                        {culturalCaptions[gIdx]?.tamil}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
          </div>
        </div>
      </div>
    </section>
  );
};
