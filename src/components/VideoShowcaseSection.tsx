import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Play, PlayCircle } from 'lucide-react';
import {
  Language,
  PRODUCT_VIDEOS,
  ProductKey,
  PRODUCTS_CATALOG,
  UI_COPY,
} from '../data/content';
import { ResilientImage } from './ResilientImage';

interface VideoShowcaseSectionProps {
  lang: Language;
  onOpenProductPage: (product: ProductKey) => void;
}

export function VideoShowcaseSection({
  lang,
  onOpenProductPage,
}: VideoShowcaseSectionProps) {
  const [activeVideoId, setActiveVideoId] = useState<string>(PRODUCT_VIDEOS[0].id);
  const [isPlayingPosterDismissed, setIsPlayingPosterDismissed] = useState<boolean>(false);
  const isUrdu = lang === 'ur';

  const activeVideo =
    PRODUCT_VIDEOS.find((v) => v.id === activeVideoId) ?? PRODUCT_VIDEOS[0];

  const handleSelectVideo = (id: string, autoStart: boolean) => {
    setActiveVideoId(id);
    setIsPlayingPosterDismissed(autoStart);
  };

  return (
    <section
      id="videos"
      className="border-b border-[#DCE7F3] bg-gradient-to-br from-[#ECF9F0] via-[#F7FBFF] to-[#E6F1FC] py-14 lg:py-20"
      dir={isUrdu ? 'rtl' : 'ltr'}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#2F6F1A]">
            {lang === 'en' ? '02. Medicine & Clinic Videos' : '02. ادویات کی ویڈیوز'}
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
          {/* Featured Main Video Player — Tall Vertical 9:16 Portrait with Custom Poster */}
          <motion.div
            key={activeVideo.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="mx-auto w-full max-w-[360px] overflow-hidden rounded-2xl border border-[#C6DEC9] bg-white shadow-sm lg:col-span-5"
          >
            <div className="relative aspect-[9/16] w-full bg-[#071D38]">
              {!isPlayingPosterDismissed ? (
                <button
                  type="button"
                  onClick={() => setIsPlayingPosterDismissed(true)}
                  aria-label={`Play ${activeVideo.title[lang]}`}
                  className="group relative block h-full w-full overflow-hidden text-start focus-visible:outline-2 focus-visible:outline-[#1D6FE8]"
                >
                  <ResilientImage
                    src={activeVideo.posterUrl}
                    alt={activeVideo.title[lang]}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071D38]/80 via-[#071D38]/20 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-[#0B2C52] shadow-lg ring-4 ring-white/30 transition-transform duration-200 group-hover:scale-110">
                      <Play className="ml-0.5 h-7 w-7 fill-[#2F6F1A] text-[#2F6F1A]" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <p className="text-[11px] font-semibold tracking-wide text-[#9EE8B5]">
                      {PRODUCTS_CATALOG[activeVideo.relatedProduct].priceLabel[lang]}
                    </p>
                    <p className="mt-1 font-display text-lg font-semibold leading-snug">
                      {activeVideo.title[lang]}
                    </p>
                  </div>
                </button>
              ) : (
                <video
                  key={activeVideo.url}
                  src={activeVideo.url}
                  poster={activeVideo.posterUrl}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-contain"
                >
                  {lang === 'en'
                    ? 'Your browser does not support video playback.'
                    : 'آپ کا براؤزر ویڈیو سپورٹ نہیں کرتا۔'}
                </video>
              )}
            </div>
          </motion.div>

          {/* Right Column: Active Video Info + All 3 Videos with Custom Thumbnails */}
          <div className="space-y-5 lg:col-span-7">
            <div className="rounded-2xl border border-[#CFE0F2] bg-gradient-to-r from-white via-[#F6FBF7] to-[#EFF6FD] p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#1D6FE8]">
                    {lang === 'en' ? 'Featured Presentation' : 'منتخب ویڈیو'}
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
                    onClick={() => handleSelectVideo(video.id, true)}
                    className={`flex w-full items-center gap-4 rounded-xl border p-3.5 text-start transition-all duration-150 ${
                      isSelected
                        ? 'border-[#2F6F1A] bg-gradient-to-r from-[#EEF9F1] to-[#EFF6FD] shadow-xs'
                        : 'border-[#DCE5DF] bg-white hover:border-[#7BB0EC]'
                    }`}
                  >
                    {/* Crisp Custom Video Thumbnail Preview */}
                    <div className="relative h-20 w-14 shrink-0 overflow-hidden rounded-lg border border-[#CFE0F2] bg-[#071D38]">
                      <ResilientImage
                        src={video.posterUrl}
                        alt={video.title[lang]}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-[#071D38]/25">
                        <PlayCircle className="h-6 w-6 text-white drop-shadow-sm" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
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
