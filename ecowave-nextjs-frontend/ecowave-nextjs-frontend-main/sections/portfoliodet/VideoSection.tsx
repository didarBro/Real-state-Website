"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import VideoModal from "./VideoModal";
import { shouldUnoptimizeImage } from "@/lib/utils/image";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

interface VideoSectionProps {
  videos?: {
    src: string;
    title?: string;
    thumbnail?: string;
  }[];
}

const VideoSection = ({
  videos = [
    {
      src: "https://www.youtube.com/embed/OgribLSWhNE?si=FJE7iYvBdND7zqqi",
      title: "Video 1",
    },
    { src: "https://www.youtube.com/embed/dQw4w9WgXcQ", title: "Video 2" },
    { src: "https://www.youtube.com/embed/dQw4w9WgXcQ", title: "Video 3" },
    { src: "https://www.youtube.com/embed/dQw4w9WgXcQ", title: "Video 2" },
    { src: "https://www.youtube.com/embed/dQw4w9WgXcQ", title: "Video 3" },
    {
      src: "https://www.youtube.com/embed/UZUmQbKbSf0?si=39ftEtzl4DQ1xHRG",
      title: "Video 4",
    },
  ],
}: VideoSectionProps) => {
  const [selectedVideo, setSelectedVideo] = useState<{
    src: string;
    title?: string;
    thumbnail?: string;
  } | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  console.log(videos, "videos");

  // Handle video card click
  const handleVideoClick = (video: {
    src: string;
    title?: string;
    thumbnail?: string;
  }) => {
    setSelectedVideo(video);
    setIsModalOpen(true);
  };

  // Close modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    // Clear selected video after animation
    setTimeout(() => {
      setSelectedVideo(null);
    }, 300);
  };

  return (
    <section className="py-6 sm:py-8 md:py-10 lg:py-12 bg-linear-to-r from-slate-900 to-zinc-800">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        {/* Heading Section */}
        <div className="rounded-lg p-4 sm:p-6 md:p-8 lg:p-10 xl:p-12 mb-6 sm:mb-8 md:mb-10">
          <div className="text-center">
            {/* TESTIMINIAL Label */}
            <p className="text-green-400 text-xs sm:text-sm uppercase tracking-wider mb-3 sm:mb-4">
              TESTIMINIAL
            </p>

            {/* Main Heading */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4 sm:mb-5 md:mb-6">
              Home Decor Inspiration
            </h2>

            {/* Description */}
            <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed max-w-3xl mx-auto px-4">
              Lorem ipsum dolor sit amet consectetur. Mi ut vestibulum sagittis
              ornare fringilla semper congue faucibus quis. Quis est faucibus
              quis amet mattis quis dui lorem maecenas. In non nec id vel.
            </p>
          </div>
        </div>

        {/* Video Slider Container */}
        <div className="relative max-w-[1400px] mx-auto">
          <Swiper
            modules={[Autoplay, Navigation]}
            spaceBetween={20}
            slidesPerView={videos.length === 1 ? 1 : 2}
            centeredSlides={videos.length === 1}
            loop={videos.length > 2}
            speed={800}
            autoplay={
              videos.length === 1
                ? false
                : {
                    delay: 5000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }
            }
            navigation={
              videos.length === 1
                ? false
                : {
                    nextEl: ".video-next",
                    prevEl: ".video-prev",
                  }
            }
            breakpoints={{
              320: {
                slidesPerView: 1,
                spaceBetween: 16,
                centeredSlides: videos.length === 1,
              },
              640: {
                slidesPerView: videos.length === 1 ? 1 : 1.5,
                spaceBetween: 20,
                centeredSlides: videos.length === 1,
              },
              768: {
                slidesPerView: videos.length === 1 ? 1 : 2,
                spaceBetween: 24,
                centeredSlides: videos.length === 1,
              },
              1024: {
                slidesPerView: videos.length === 1 ? 1 : 2,
                spaceBetween: 30,
                centeredSlides: videos.length === 1,
              },
            }}
            className="video-swiper pb-12"
          >
            {videos.map((video, index) => (
              <SwiperSlide key={index}>
                <div
                  onClick={() => handleVideoClick(video)}
                  className={`border-2 border-gray-200 rounded-lg overflow-hidden bg-white cursor-pointer transition-all duration-300 hover:border-gray-400 hover:shadow-xl hover:scale-[1.02] h-full ${
                    videos.length === 1 ? "max-w-[600px] mx-auto" : ""
                  }`}
                >
                  {/* Video Thumbnail/Preview */}
                  <div className="relative w-full aspect-video bg-black group overflow-hidden">
                    {video.thumbnail ? (
                      // Use thumbnail image if available
                      <>
                        <Image
                          src={video.thumbnail}
                          alt={video.title || `Video ${index + 1}`}
                          fill
                          className="object-cover"
                          unoptimized={shouldUnoptimizeImage(video.thumbnail)}
                        />
                        {/* Play Button Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/20 transition-all duration-300">
                          <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-white/90 rounded-full flex items-center justify-center shadow-2xl group-hover:bg-white group-hover:scale-110 transition-all duration-300">
                            <svg
                              className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-gray-800 ml-1"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </div>
                        </div>
                      </>
                    ) : (
                      // Fallback to iframe preview if no thumbnail
                      <>
                        <iframe
                          src={
                            typeof video.src === "string"
                              ? video.src
                                  .replace("embed/", "embed/")
                                  .replace(
                                    "?si=",
                                    "?autoplay=0&mute=1&controls=0&showinfo=0&rel=0&si="
                                  )
                              : video.src || ""
                          }
                          title={video.title || `Video ${index + 1}`}
                          className="w-full h-full opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                        {/* Play Button Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-all duration-300">
                          <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-white/90 rounded-full flex items-center justify-center shadow-2xl group-hover:bg-white group-hover:scale-110 transition-all duration-300">
                            <svg
                              className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-gray-800 ml-1"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation Buttons - Only show when there's more than 1 video */}
          {videos.length > 1 && (
            <>
              <button
                className="video-prev absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-300 flex items-center justify-center text-white border border-white/30 hover:border-white/50"
                aria-label="Previous video"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                className="video-next absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-300 flex items-center justify-center text-white border border-white/30 hover:border-white/50"
                aria-label="Next video"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Video Modal */}
      <VideoModal
        isOpen={isModalOpen}
        video={selectedVideo}
        onClose={handleCloseModal}
      />

      {/* Custom Styles for Swiper */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
          .video-swiper .swiper-slide {
            height: auto;
          }
          .video-swiper .swiper-button-disabled {
            opacity: 0.3;
            cursor: not-allowed;
          }
        `,
        }}
      />
    </section>
  );
};

export default VideoSection;
