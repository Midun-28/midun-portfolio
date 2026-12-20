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
      badge: 'Chettinad',
    },
    {
      title: 'Veera Vilaiyattu – Jallikattu Heritage',
      tamil: 'ஜல்லிக்கட்டு • தமிழ் வீர விளையாட்டு',
      badge: 'Tradition',
    },
    {
      title: 'Traditional Vazhaielai Virundhu',
      tamil: 'பாரம்பரிய வாழை இலை விருந்து',
      badge: 'Hospitality',
    },
  ];

  return (
    <section
      id="roots"
      className="relative py-24 bg-emerald-satin text-white overflow-hidden"
    >
      {/* Ambient Emerald & Gold Glow */}
      <div
        className="absolute top-20 right-1/4 w-[520px] h-[420px] rounded-full blur-[130px] pointer-events-none animate-satin-pulse"
        style={{ background: 'radial-gradient(circle, rgba(242,184,107,0.18) 0%, transparent 70%)' }}
      />
      <div className="absolute top-28 left-16 w-2.5 h-2.5 rounded-full bg-apricot-300/65 pointer-events-none animate-bokeh-float" />
      <div
        className="hidden sm:block absolute bottom-20 right-14 w-3.5 h-3.5 rounded-full bg-apricot-300/35 pointer-events-none animate-bokeh-float"
        style={{ animationDelay: '1.6s', animationDuration: '7s' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          tone="light"
          eyebrow="ROOTED IN PASSION & CULTURE"
          title="My Roots & Heritage"
          subtitle="Born in historic Karaikudi and engineering in Coimbatore—carrying architectural precision into software design."
        />

        {/* Luminous Frosted Emerald Proverb Box */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto mb-14 glass-emerald-panel rounded-2xl p-7 sm:p-9 text-center card-auto-gleam"
        >
          <Feather size={22} className="text-apricot-300 mx-auto mb-3" />
          <h3 className="font-tamil text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2">
            "{nativeRoots.quoteTamil}"
          </h3>
          <p className="font-serif italic text-apricot-200 text-lg">
            "{nativeRoots.quote}"
          </p>
        </motion.div>

        {/* Split White Narrative Card + Rounded Cultural Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex">
            <EditorialCard variant="white" className="p-7 sm:p-9 flex flex-col justify-between w-full">
              <div>
                <div className="flex items-center gap-3 pb-4 mb-5 border-b border-cream-200">
                  <span className="p-2.5 rounded-xl bg-cream-150 text-apricot-600">
                    <Landmark size={20} />
                  </span>
                  <div>
                    <h4 className="font-serif text-2xl font-normal text-charcoal-900">
                      The Architecture of Endurance
                    </h4>
                    <div className="flex items-center gap-1.5 text-xs font-sans font-medium text-emeraldLuxe-800 mt-0.5">
                      <MapPin size={12} className="text-apricot-600" />
                      <span>{nativeRoots.locationName}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 font-sans text-sm sm:text-base text-charcoal-600 leading-relaxed">
                  {nativeRoots.heritageText.map((para, idx) => (
                    <p key={idx} className="pl-4 border-l-2 border-apricot-400">
                      {para}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-cream-200 flex items-center justify-between text-xs font-mono text-emeraldLuxe-800">
                <span className="font-tamil">தமிழ் மரபு • பொறியியல்</span>
                <span className="text-apricot-600 font-semibold">TAMIL HERITAGE</span>
              </div>
            </EditorialCard>
          </div>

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
                    className={`relative rounded-2xl overflow-hidden border border-apricot-300/35 shadow-luxe-lg group ${
                      isFirst ? 'sm:col-span-2 h-60 sm:h-64' : 'h-56 sm:h-60'
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={culturalCaptions[gIdx]?.title || `Cultural impression ${gIdx + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-emeraldLuxe-950/85 via-emeraldLuxe-950/20 to-transparent" />

                    <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-lg btn-gold-sheen text-emeraldLuxe-950 font-sans font-bold text-[11px]">
                      {culturalCaptions[gIdx]?.badge || 'Heritage'}
                    </div>

                    <div className="absolute bottom-3.5 left-4 right-4 text-white">
                      <p className="font-serif text-lg font-normal">
                        {culturalCaptions[gIdx]?.title || 'Cultural Heritage'}
                      </p>
                      <p className="font-tamil text-[11px] text-apricot-200 mt-0.5">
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
