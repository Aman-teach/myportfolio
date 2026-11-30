import {CommonButtonProps} from "@/types";

const getStyles = (variant: CommonButtonProps["variant"]) => {
  if (variant === 'primary') {
    return 'text-black bg-white hover:text-gray-500 hover:bg-gray-200'
  } else {
    return "text-white bg-black hover:text-black hover:bg-white"
  }
};

const getTagColorClass = (tag: string) => {
  const normalized = tag.toLowerCase().trim();
  if (normalized.includes("personal brand")) {
    return "bg-purple-50 text-purple-700 border-purple-200/80 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800/60";
  }
  if (normalized.includes("strategy") || normalized.includes("editing")) {
    return "bg-blue-50 text-blue-700 border-blue-200/80 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800/60";
  }
  if (normalized.includes("growth") || normalized.includes("organic") || normalized.includes("55+")) {
    return "bg-emerald-50 text-emerald-700 border-emerald-200/80 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/60";
  }
  return "bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700";
};

const TOOL_DOT_COLOR_MAP: Record<string, string> = {
  "premiere pro": "bg-[#9999FF]",
  "after effects": "bg-[#9999FF]",
  "capcut": "bg-zinc-900 dark:bg-zinc-100",
  "canva": "bg-[#00C4CC]",
  "figma": "bg-[#F24E1E]",
  "miro": "bg-[#FFD02F]",
  "gemini ai": "bg-[#4285F4]",
  "chatgpt": "bg-[#10A37F]",
  "claude": "bg-[#D97757]",
  "google flow": "bg-[#34A853]",
};

const getToolDotColor = (tool: string) =>
  TOOL_DOT_COLOR_MAP[tool.toLowerCase().trim()] ?? "bg-zinc-400";

export {
  getStyles,
  getTagColorClass,
  getToolDotColor
}
