import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, PlayCircle } from 'lucide-react';
import {
  Language,
  PRODUCT_VIDEOS,
  ProductKey,
  PRODUCTS_CATALOG,
  UI_COPY,
} from '../data/content';

interface VideoShowcaseSectionProps {
  lang: Language;
  onOpenProductPage: (product: ProductKey) => void;
}

export function VideoShowcaseSection({
  lang,
  onOpenProductPage,
}: VideoShowcaseSectionProps) {
  const [activeVideoId, setActiveVideoId] = useState<string>(PRODUCT_VIDEOS[0].id);
  const isUrdu = lang === 'ur';

  const activeVideo =
    PRODUCT_VIDEOS.find((v) => v.id === activeVideoId) ?? PRODUCT_VIDEOS[0];

  return (
    <section
      id="videos"
      className="border-b border-[#DCE7F3] bg-gradient-to-br from-[#ECF9F0] via-[#F7FBFF] to-[#E6F1FC] py-14 lg:py-20"
      dir={isUrdu ? 'rtl' : 'ltr'}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#2F6F1A]">
            {lang === 'en' ? '02. Product Videos' : '02. پروڈکٹ ویڈیوز'}
          </p>
          <h2
            className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#0A2540] sm:text-3xl"
            style={{ textWrap: 'balance' }}
          >
            {UI_COPY.videos.sectionTitle[lang]}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#425466]">
            {UI_COPY.videos.sectionSubtitle[lang]}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Featured Main Video Player — Tall Vertical Portrait Frame */}
          <motion.div
            key={activeVideo.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="mx-auto w-full max-w-[360px] overflow-hidden rounded-2xl border border-[#C6DEC9] bg-white shadow-sm lg:col-span-5"
          >
            <div className="aspect-[9/16] w-full bg-[#071D38]">
              <video
                key={activeVideo.url}
                src={activeVideo.url}
                controls
                playsInline
                preload="metadata"
                className="h-full w-full object-contain"
              >
                {lang === 'en'
                  ? 'Your browser does not support video playback.'
                  : 'آپ کا براؤزر ویڈیو سپورٹ نہیں کرتا۔'}
              </video>
            </div>
          </motion.div>

          {/* Right Column: Active Video Info + All 3 Videos Playlist */}
          <div className="space-y-5 lg:col-span-7">
            <div className="rounded-2xl border border-[#CFE0F2] bg-gradient-to-r from-white via-[#F6FBF7] to-[#EFF6FD] p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#1D6FE8]">
                    {lang === 'en' ? 'Now Playing' : 'ابھی چل رہی ہے'}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#0B2C52]">
                    {activeVideo.title[lang]}
                  </h3>
                  <p className="mt-1 text-sm text-[#4A5D70]">
                    {activeVideo.subtitle[lang]}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenProductPage(activeVideo.relatedProduct)}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-gradient-to-r from-[#0B2C52] to-[#1D6FE8] px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-95 whitespace-nowrap"
                >
                  <span>{PRODUCTS_CATALOG[activeVideo.relatedProduct].name[lang]}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {PRODUCT_VIDEOS.map((video, index) => {
                const isSelected = video.id === activeVideo.id;
                return (
                  <button
                    key={video.id}
                    type="button"
                    onClick={() => setActiveVideoId(video.id)}
                    className={`flex w-full items-start gap-3.5 rounded-xl border p-4 text-start transition-all duration-150 ${
                      isSelected
                        ? 'border-[#2F6F1A] bg-gradient-to-r from-[#EEF9F1] to-[#EFF6FD] shadow-xs'
                        : 'border-[#DCE5DF] bg-white hover:border-[#7BB0EC]'
                    }`}
                  >
                    <PlayCircle
                      className={`mt-0.5 h-5 w-5 shrink-0 ${
                        isSelected ? 'text-[#2F6F1A]' : 'text-[#1D6FE8]'
                      }`}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#2F6F1A] tabular-nums">
                        {lang === 'en' ? `Video 0${index + 1}` : `ویڈیو 0${index + 1}`}
                      </p>
                      <p className="mt-0.5 font-display text-base font-semibold text-[#0B2C52]">
                        {video.title[lang]}
                      </p>
                      <p className="mt-0.5 text-xs text-[#4A5D70]">{video.subtitle[lang]}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
