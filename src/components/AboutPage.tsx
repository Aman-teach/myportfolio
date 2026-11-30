import ContainerTitle from "@/components/Common/ContainerTitle";
import EmailButton from "@/components/Common/EmailButton";
import GetInTouchButton from "@/components/Common/GetInTouchButton";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { siteConfig } from "@/config/site.config";

const SECTIONS = [
  {
    title: "Who I am",
    paragraphs: [
      "I am a self taught video editor from Himachal Pradesh. I am in college, about a year left. I started making videos because I wanted to understand why some videos get watched and some get skipped.",
    ],
  },
  {
    title: "What I do",
    paragraphs: [
      "I work as a freelancer for health professionals. I plan the content, write the script, edit the video, and post it. I care about the first few seconds, because that is where people decide to stay or leave. I also care about the content being right for the person and their patients, not just looking good.",
    ],
  },
  {
    title: "My journey",
    paragraphs: [
      "I started in 2022 with Instagram theme pages. I grew one, and sold it to a foreign podcast studio. I do not have that page now.",
      "I tried to start my own agency, Atlas Media. Due to some reason, I shut it down. That taught me more than the pages did. I learned I work better when I focus on one client at a time, and do the work properly.",
      "I learned how attention works online by doing it, not by watching a course.",
      "And now implementing all those things in real world.",
    ],
  },
];

const AboutPage = () => {
  return (
    <div className="max-w-3xl mx-auto relative md:p-8 rounded-2xl">
      <BackgroundBeams />

      <div className="relative z-10 space-y-4 md:space-y-6">
        <div className="space-y-2">
          <ContainerTitle title={siteConfig.name} />
          <h3 className="text-sm uppercase tracking-wide text-gray-500 dark:text-gray-400 font-mono">
            Content Strategist and Video Editor
          </h3>
        </div>

        <div className="space-y-6 pt-2 border-t border-gray-200/80 dark:border-gray-800/80">
          {SECTIONS.map(({ title, paragraphs }) => (
            <section key={title} className="space-y-2 pt-2">
              <h4 className="text-base md:text-lg font-semibold text-gray-900 dark:text-gray-100">
                {title}
              </h4>
              <div className="space-y-3">
                {paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-sm md:text-base leading-relaxed text-gray-700 dark:text-gray-300"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="flex gap-4 pt-4">
          <GetInTouchButton />
          <EmailButton />
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
