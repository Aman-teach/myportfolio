import MarkdownWrapper from "@/components/MarkdownWrapper";
import Link from "next/link";
import { Button } from "@/components/ui/button.tsx";
import { getStyles, getTagColorClass } from "@/helpers/styleFunctions.ts";
import React from "react";
import { Badge } from "@/components/ui/badge.tsx";
import { Project } from "@/types/project.ts";

type ProjectsPostProps = {
  post: Project;
};

const ProjectsPost = ({ post }: ProjectsPostProps) => {
  return (
    <div className="mx-auto space-y-8 max-w-[800px]">
      {/* Title & Highlight Header */}
      <div className="space-y-3 pb-4 border-b border-gray-200/80 dark:border-gray-800/80">
        {post.techStack && post.techStack.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {post.techStack.map((tag) => (
              <span
                key={tag}
                className={`text-xs px-2.5 py-0.5 rounded-full font-medium border whitespace-nowrap ${getTagColorClass(tag)}`}
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <h1 className="text-primary text-3xl sm:text-4xl font-bold tracking-[-1px] md:tracking-[-2px] leading-tight">
          {post.title}
        </h1>

        {post.highlight && (
          <p className="text-base sm:text-lg text-emerald-600 dark:text-emerald-400 font-medium">
            {post.highlight}
          </p>
        )}
      </div>

      {/* Cover Image */}
      {post.image && (
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-sm bg-black">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Prominently Featured Testimonial Card */}
      {post.wistiaId && (
        <div className="relative rounded-2xl border border-gray-200/90 dark:border-gray-800 bg-white dark:bg-gray-900/60 p-6 sm:p-7 shadow-sm hover:shadow-md transition-all">
          <div className="grid md:grid-cols-[1fr_220px] gap-6 md:gap-8 items-center">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Client Video Review
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-gray-100 tracking-tight leading-snug">
                Watch Byron Walsh talk about the work
              </h2>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                Hear directly from Byron on how taking over his Instagram end-to-end transformed his engagement and grew his audience from 58 to 4,000 followers.
              </p>
            </div>

            <div className="w-full max-w-[220px] mx-auto aspect-[9/16] rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-black shadow-md flex-shrink-0">
              <iframe
                src={`https://fast.wistia.net/embed/iframe/${post.wistiaId}?playerColor=000000`}
                title={`${post.title} Video Review`}
                allow="autoplay; fullscreen"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}

      {/* Main Case Study Story */}
      <div className="space-y-4">
        <MarkdownWrapper
          className="prose prose-invert prose-lg max-w-none text-gray-700 dark:text-gray-300 text-base sm:text-lg leading-relaxed"
          content={post.content}
        />
      </div>

      {/* Tags & Footer Links */}
      {post.tags && post.tags.length > 0 && (
        <div className="pt-6 border-t border-gray-200 dark:border-gray-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-1.5 flex-wrap">
            {post.tags.map((tag) => (
              <span
                className={`text-xs px-2.5 py-0.5 rounded-full font-medium border whitespace-nowrap ${getTagColorClass(tag)}`}
                key={tag}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectsPost;
