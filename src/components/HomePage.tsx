import Link from "next/link";
import { Blog } from "@/types/blog.ts";
import { Project } from "@/types/project.ts";

type HomePageProps = {
  featuredContent?: Blog | Project | null;
};

const HomePage = ({ featuredContent }: HomePageProps) => {
  return (
    <>
      <div className="sm:p-0 pb-2 max-w-[800px] mx-auto space-y-8">

        {/* Opening */}
        <section>
          <h1 className="text-2xl md:text-4xl font-semibold text-gray-900 dark:text-gray-100 tracking-[-1px] md:tracking-[-2px] leading-tight">
            I work with doctors, psychiatrists and psychologists who are already posting and trying to build actual consistent business
          </h1>
        </section>

        {/* Who I am */}
        <section className="pt-8 border-t border-gray-200/80 dark:border-gray-800/80 space-y-4">
          <p className="text-lg sm:text-xl font-medium text-gray-900 dark:text-gray-100 tracking-tight">
            Hi, I am Aman. I do the strategy and the edit.
          </p>
          <div className="text-sm sm:text-base tracking-wide font-normal space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
            <p>
              I am a self taught editor from India, and I am still in college. I started on VN Editor, moved to CapCut, and now I work in Adobe Premiere Pro. Along the way I picked up logo design, branding and Instagram content, because I like building the whole thing. I do that for myself and for my clients.
            </p>
            <p>
              I have been editing real content for about two years. I like short videos that build trust between a creator and a viewer. Trust is what turns into revenue later. So I focus on clear storytelling. A video should make its point, and the viewer should get it without working for it.
            </p>
          </div>

          {/* Showreel Container */}
          <div className="pt-3">
            <div className="group relative rounded-2xl border border-gray-200/90 dark:border-zinc-800 bg-white dark:bg-[#0d0e12] p-2 sm:p-3 shadow-lg hover:shadow-xl transition-all duration-300 ring-1 ring-black/5 dark:ring-white/5">
              {/* Top Cinema Bar */}
              <div className="flex items-center justify-between px-2 pb-2.5 pt-0.5">
                <div className="inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[11px] font-mono font-semibold tracking-widest uppercase text-gray-700 dark:text-zinc-300">
                    Showreel
                  </span>
                </div>
              </div>

              {/* 16:9 Video Player */}
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black border border-gray-200/60 dark:border-zinc-800/80 shadow-inner">
                <iframe
                  src="https://fast.wistia.net/embed/iframe/335ntsw27r?playerColor=000000"
                  title="Aman Showreel"
                  className="absolute top-0 left-0 w-full h-full border-0"
                  allow="autoplay; fullscreen"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </section>

        {/* The problem I see in health content */}
        <section className="pt-8 border-t border-gray-200/80 dark:border-gray-800/80 text-sm sm:text-base tracking-wide font-normal space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
          <p>
            Health content has a lot of wrong ideas in it. A lot of videos sound confident and say the wrong thing in simple words. That can confuse a patient. It can also put a doctor in trouble.
          </p>
          <p className="font-medium text-gray-900 dark:text-gray-100">
            That is the part most editors skip. They cut the video and move on. I do not want to do that with a doctor&apos;s name on it.
          </p>
        </section>

        {/* What I actually do */}
        <section className="pt-8 border-t border-gray-200/80 dark:border-gray-800/80 text-sm sm:text-base tracking-wide font-normal space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
          <p>
            I look at your profile first. I try to understand who your patients are, what they worry about, and what you actually sell. Then I help decide what should be said, and what should not be said.
          </p>
          <p>
            The videos come from four places. The problem, in your patients own words. The myths and mistakes people keep repeating. How your program or treatment works, in simple words. And who you are, and why a patient should trust you.
          </p>
          <p>
            You film on your phone and send the clips. I edit it. You check it and approve it. Then I post it. We do that every month, 20 short videos for Instagram Reels and YouTube Shorts. You get 2 revisions on each video.
          </p>
          <p>
            Before anything posts, I check it for medical accuracy. No patient details go in a video. You give the final medical approval. Nothing posts without it.
          </p>
        </section>

        {/* Proof */}
        <section className="pt-8 border-t border-gray-200/80 dark:border-gray-800/80">
          <div className="group relative rounded-2xl border border-gray-200 dark:border-gray-800 bg-gradient-to-b from-gray-50/80 to-transparent dark:from-gray-900/40 dark:to-transparent p-6 sm:p-7 transition-all hover:border-gray-300 dark:hover:border-gray-700">
            <div className="grid md:grid-cols-[1fr_220px] gap-6 md:gap-8 items-stretch">
              <div className="flex flex-col justify-between gap-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60">
                    ● Byron Walsh · 60 Days
                  </span>
                </div>

                <div className="space-y-3 text-sm sm:text-base tracking-wide text-gray-700 dark:text-gray-300 leading-relaxed">
                  <p>
                    Watch Byron Walsh talk about the work. He is a forex trader, not a doctor, It is proof of the full job, strategy and editing together.
                  </p>
                  <p>
                    I ran his Instagram end to end for 60 days. He went from 58 followers to 4,000. One reel hit 252K views, another hit 223K views, and his profile reached 237K views in the peak month. We made 100 plus posts. Zero ad spend.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  <div className="p-3 rounded-xl bg-white dark:bg-gray-900/80 border border-gray-200/80 dark:border-gray-800/80 shadow-xs">
                    <div className="text-lg sm:text-xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
                      4,000
                    </div>
                    <div className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 font-medium">
                      Followers <span className="text-emerald-600 dark:text-emerald-400">(from 58)</span>
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-white dark:bg-gray-900/80 border border-gray-200/80 dark:border-gray-800/80 shadow-xs">
                    <div className="text-lg sm:text-xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
                      252K
                    </div>
                    <div className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 font-medium">
                      Best Reel Views
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-white dark:bg-gray-900/80 border border-gray-200/80 dark:border-gray-800/80 shadow-xs">
                    <div className="text-lg sm:text-xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
                      100+
                    </div>
                    <div className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 font-medium">
                      Posts in 60 Days
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-200/60 dark:border-gray-800/60">
                  <Link
                    href="/projects/byron-walsh"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    <span>Read the full case study if you want the detail.</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </div>
              </div>

              <div className="w-full max-w-[220px] mx-auto aspect-[9/16] rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-black shadow-sm">
                <iframe
                  src="https://fast.wistia.net/embed/iframe/cd6006ukjm?playerColor=000000"
                  title="Byron Walsh video review"
                  allow="autoplay; fullscreen"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Next step */}
        <section className="pt-8 border-t border-gray-200 dark:border-gray-800 space-y-5">
          <p className="text-base sm:text-lg font-medium text-gray-900 dark:text-gray-100">
            Watch the Byron video above. If that makes sense to you, book a call.
          </p>
          <div>
            <Link
              href="https://calendly.com/amanxmedia/30min"
              target="_blank"
              className="inline-flex items-center px-6 py-2.5 text-sm sm:text-base bg-gray-900 text-white dark:bg-white dark:text-gray-900 font-medium rounded-lg hover:opacity-90 transition-opacity"
            >
              Book a call
            </Link>
          </div>
        </section>

      </div>
    </>
  );
};

export default HomePage;
