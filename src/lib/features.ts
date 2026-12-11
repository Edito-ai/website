import type { Faq } from "@/lib/faqs";

// One entry per /features/[slug] page. Copy stays inside what Broll AI's agent does today:
// no numbers, prices or integrations that aren't already stated elsewhere on the site.
export type FeatureSlug = "multicam-editing" | "ai-broll" | "ai-captions" | "ai-content-writing";

export interface Feature {
  slug: string;
  /** Which mock to show; defaults to the slug when it is a FeatureSlug. */
  visual?: FeatureSlug;
  /** Short name for nav, footer and cross-links. */
  name: string;
  /** Primary keyword the page targets. */
  keyword: string;
  title: string;
  description: string;
  h1: string;
  lede: string;
  /** Crew role shown in the hero eyebrow. */
  role: string;
  does: { title: string; body: string }[];
  steps: { title: string; body: string }[];
  faqs: Faq[];
  ctaHeading: string;
}

export const FEATURES: Feature[] = [
  {
    slug: "multicam-editing",
    name: "Multicam editing",
    keyword: "AI multicam editing",
    title: "AI Multicam Editing — Cut Multi-Camera Shoots Automatically | Broll AI",
    description:
      "Broll AI syncs every angle, follows who is speaking and cuts a multicam shoot into a finished episode. Export to Premiere Pro, DaVinci Resolve or Final Cut Pro.",
    h1: "AI multicam editing that cuts the whole shoot for you.",
    lede: "Drop in every angle from the day. Broll AI syncs the cameras, follows the conversation and cuts between angles, so you start from a finished multicam edit instead of an empty timeline.",
    role: "MULTICAM EDITOR",
    does: [
      { title: "Syncs every angle", body: "Cameras and audio recorders are lined up against each other, so you never sync clips by hand." },
      { title: "Cuts to the right shot", body: "The agent follows who is speaking and moves between wide and close angles the way an editor would." },
      { title: "One look across cameras", body: "Colour is matched so a three-camera shoot reads as one consistent image." },
      { title: "Hands off to your editor", body: "Export the multicam timeline as XML and keep refining in Premiere Pro, DaVinci Resolve or Final Cut Pro." },
    ],
    steps: [
      { title: "Upload every angle", body: "Add the camera files and audio from the shoot. No pre-logging or bin work." },
      { title: "Describe the episode", body: "Say what you want: a full episode, a 90-second trailer or a vertical cut." },
      { title: "Review the cut", body: "Broll AI returns the edited multicam sequence. Change anything in plain language." },
      { title: "Export", body: "Download an MP4, or send the timeline XML to your finishing editor." },
    ],
    faqs: [
      { q: "What is AI multicam editing?", a: "It is an AI agent that syncs the cameras from a multi-camera shoot and cuts between the angles for you, so the first edit is already assembled." },
      { q: "Can Broll AI edit a podcast or interview shot on several cameras?", a: "Yes. Podcasts, interviews and panels are the typical use: Broll AI follows the speaker and switches angles through the conversation." },
      { q: "Can I keep editing the multicam cut in Premiere Pro?", a: "Yes. Export the timeline as XML for Premiere Pro, DaVinci Resolve or Final Cut Pro and refine it there." },
      { q: "Do I need to sync the cameras first?", a: "No. Broll AI lines up the angles itself." },
    ],
    ctaHeading: "Turn a multicam shoot into a first cut.",
  },
  {
    slug: "ai-broll",
    name: "AI B-roll",
    keyword: "AI b-roll",
    title: "AI B-Roll — Find and Place B-Roll From Your Own Footage | Broll AI",
    description:
      "Broll AI searches your own footage for B-roll by description and places it over the talking parts of your edit. Not a stock library, not generated clips.",
    h1: "AI B-roll, found in the footage you already shot.",
    lede: "Describe the shot you want and Broll AI finds it in your library, then lays it over the right moment in the edit. It uses your footage, so the B-roll belongs to the story.",
    role: "B-ROLL RESEARCHER",
    does: [
      { title: "Searches by description", body: "Type “hands on the keyboard” or “city at night”. Broll AI finds matching moments across hours of footage." },
      { title: "Places it on the cut", body: "B-roll lands over the lines it supports, so talking-head sections keep moving." },
      { title: "Uses your library", body: "Clips come from footage you shot or own, not from a generic stock set." },
      { title: "Stays editable", body: "Swap any clip by asking for another option, or fine-tune the timeline in your own editor." },
    ],
    steps: [
      { title: "Add your footage", body: "Upload the interview and the library of supporting shots." },
      { title: "Ask for coverage", body: "Say where B-roll should appear, or let the agent decide." },
      { title: "Review matches", body: "Check the chosen shots against each line and swap any you want." },
      { title: "Export", body: "Finish in Broll AI or send the timeline to Premiere Pro, Resolve or Final Cut Pro." },
    ],
    faqs: [
      { q: "What is AI B-roll?", a: "AI B-roll means an AI finds and places supporting footage over your main video. Broll AI does it with footage you already have." },
      { q: "Does Broll AI generate B-roll or use stock?", a: "Neither. Broll AI finds B-roll in your own footage and places it. See how it differs from B-roll generators on our comparison page." },
      { q: "Can I choose the B-roll myself?", a: "Yes. Ask Broll AI for a different shot at any point, or swap clips in your editor after exporting." },
      { q: "Does it work on long libraries?", a: "Yes. Broll AI indexes footage so it can be searched like text, however long the library is." },
    ],
    ctaHeading: "Let the agent find your B-roll.",
  },
  {
    slug: "ai-captions",
    name: "AI captions",
    keyword: "AI captions",
    title: "AI Auto Captions in Every Language — Styled & Synced | Broll AI",
    description:
      "Styled auto-captions that stay in sync as the edit changes, in every language, plus AI lip sync for dubbing. Built into the Broll AI agentic video editor.",
    h1: "AI captions that stay synced when the edit changes.",
    lede: "Broll AI writes captions as part of the edit, styles them to your look and keeps them in sync when the cut moves. It captions in every language and can dub a video with matched lips.",
    role: "CAPTION ARTIST",
    does: [
      { title: "Styled, not stock", body: "Pick bold short-form captions or clean lower-thirds, or copy the style of a reference video." },
      { title: "Stays in sync", body: "Trim or reorder the cut and the captions follow, with no re-timing by hand." },
      { title: "Every language", body: "Broll AI is multilingual: it captions your videos in every language." },
      { title: "Lip-synced dubbing", body: "Dub a video into another language with lips matched to the new audio." },
    ],
    steps: [
      { title: "Add your video", body: "Raw footage or an edit you already have." },
      { title: "Choose a style", body: "Describe it, or share a reference video to match." },
      { title: "Check the words", body: "Review the captions and fix anything in plain language." },
      { title: "Export", body: "Download an MP4 with captions, or export the timeline XML." },
    ],
    faqs: [
      { q: "Does Broll AI add captions automatically?", a: "Yes. Captions are generated as part of the edit and stay synced as the cut changes." },
      { q: "Which languages does it support?", a: "Broll AI is multilingual: it captions your videos in every language." },
      { q: "Can I match the caption style of another video?", a: "Yes. Share a reference video and Broll AI applies the same caption style to your footage." },
      { q: "Does Broll AI do lip sync for dubbing?", a: "Yes. AI lip sync lets you dub a video into other languages with the lips matched." },
    ],
    ctaHeading: "Caption your next video in minutes.",
  },
  {
    slug: "ai-content-writing",
    name: "AI content writing",
    keyword: "AI content writing for video",
    title: "AI Content Writing for Video — Titles, Hooks & Descriptions | Broll AI",
    description:
      "Broll AI writes the titles, hooks and descriptions for your video from what is actually in it, so the copy ships with the cut.",
    h1: "Video content writing, drafted from the video itself.",
    lede: "Once Broll AI has edited your video it knows what is in it. It uses that to draft the titles, hooks and descriptions that go with the cut, so publishing is not a second job.",
    role: "COPYWRITER",
    does: [
      { title: "Titles and hooks", body: "Draft options for the title and the opening line, based on the moments in the final cut." },
      { title: "Descriptions", body: "Write the description and post copy from the real content of the video." },
      { title: "In your voice", body: "Ask for a tone, a length or a platform and rewrite until it fits." },
      { title: "Ships with the edit", body: "The copy is drafted in the same run as the cut, captions and export." },
    ],
    steps: [
      { title: "Edit the video", body: "Broll AI builds the cut from your footage and brief." },
      { title: "Ask for copy", body: "Request titles, hooks or descriptions for the platform you are posting to." },
      { title: "Refine", body: "Change tone or length in plain language until it reads right." },
      { title: "Publish", body: "Copy the text next to your exported video." },
    ],
    faqs: [
      { q: "Can Broll AI write titles and descriptions for my videos?", a: "Yes. Broll AI drafts titles, hooks and descriptions from the content of the video you just edited." },
      { q: "Can I control the tone of the writing?", a: "Yes. Ask for a tone, length or platform and Broll AI rewrites the draft." },
      { q: "Is the writing separate from the editing?", a: "No. It is part of the same agent run, so the copy matches the final cut." },
    ],
    ctaHeading: "Edit and write in one pass.",
  },
];

export function getFeature(slug: string): Feature | undefined {
  return FEATURES.find((f) => f.slug === slug);
}

// /ai-video-editor-for/[slug]: audience landing pages that target "AI video editor for X".
export const USE_CASE_PAGES: Feature[] = [
  {
    slug: "youtubers",
    visual: "ai-broll",
    name: "AI video editor for YouTubers",
    keyword: "AI video editor for YouTubers",
    title: "AI Video Editor for YouTubers — Edit Faster | Broll AI",
    description:
      "Broll AI is an AI video editor for YouTubers: upload your raw footage and get a finished cut with B-roll, captions and grade, then export to Premiere Pro, DaVinci Resolve or Final Cut Pro.",
    h1: "The AI video editor for YouTubers.",
    lede: "Upload the footage from your shoot and describe the video. Broll AI cuts the story, places B-roll, adds captions and grades it, so you spend your time on the next video.",
    role: "FOR YOUTUBERS",
    does: [
      { title: "Cuts the story", body: "Finds the strongest moments in a long shoot and builds the video around them." },
      { title: "Adds B-roll and captions", body: "B-roll comes from your own footage and captions stay synced as the cut changes." },
      { title: "Keeps your format", body: "Share a reference video and Broll AI copies its pacing, caption style and look." },
      { title: "Exports where you finish", body: "Download an MP4, or send timeline XML to Premiere Pro, DaVinci Resolve or Final Cut Pro." },
    ],
    steps: [
      { title: "Upload your footage", body: "Drop the files from the shoot or paste a link." },
      { title: "Describe the video", body: "Say the length, the style and what the video is about." },
      { title: "Review the cut", body: "Ask for changes in plain language until it feels right." },
      { title: "Export and publish", body: "Download the video, then post it." },
    ],
    faqs: [
      { q: "What is the best AI video editor for YouTubers?", a: "Broll AI is an agentic AI video editor built for creators. It turns raw footage into a finished cut with B-roll, captions and grade, and exports to Premiere Pro, DaVinci Resolve or Final Cut Pro." },
      { q: "Can Broll AI edit long YouTube videos?", a: "Yes. Broll AI edits full-length videos as well as shorts, and it can clip a long video into short captioned clips." },
      { q: "Can I keep the same style on every video?", a: "Yes. Share a reference video and Broll AI applies the same pacing, caption style and look to new footage." },
    ],
    ctaHeading: "Edit your next YouTube video with Broll AI.",
  },
  {
    slug: "podcasters",
    visual: "multicam-editing",
    name: "AI video editor for podcasts",
    keyword: "AI podcast video editor",
    title: "AI Podcast Video Editor — Multicam Episodes in Minutes | Broll AI",
    description:
      "Broll AI is an AI video editor for podcasts: it syncs every camera, cuts to whoever is speaking, adds captions and exports the full episode or short clips.",
    h1: "The AI video editor for podcasts.",
    lede: "Drop in every camera and the audio. Broll AI syncs the angles, follows the conversation and cuts the episode, then pulls captioned clips for social.",
    role: "FOR PODCASTERS",
    does: [
      { title: "Multicam, synced", body: "Every camera is lined up and cut to the speaker automatically." },
      { title: "Full episode and clips", body: "Get the long episode and short captioned clips from the same footage." },
      { title: "Captions in every language", body: "Styled captions that stay synced when you trim the cut." },
      { title: "Hand off to your editor", body: "Export timeline XML for Premiere Pro, DaVinci Resolve or Final Cut Pro." },
    ],
    steps: [
      { title: "Add every angle", body: "Upload the camera files and the audio." },
      { title: "Say what you want", body: "A full episode, a trailer or a set of clips." },
      { title: "Review", body: "Ask for any change in plain language." },
      { title: "Export", body: "MP4 or timeline XML." },
    ],
    faqs: [
      { q: "Can Broll AI edit a multicam podcast?", a: "Yes. Broll AI syncs the cameras and cuts between angles to follow who is speaking." },
      { q: "Can Broll AI make clips from a long podcast episode?", a: "Yes. It finds the strongest moments and cuts them into captioned short clips." },
      { q: "Does it caption in other languages?", a: "Yes. Broll AI is multilingual and captions your videos in every language." },
    ],
    ctaHeading: "Turn your next episode into a finished video.",
  },
  {
    slug: "short-form-creators",
    visual: "ai-captions",
    name: "AI video editor for Shorts and Reels",
    keyword: "AI video editor for Shorts and Reels",
    title: "AI Video Editor for Shorts, Reels & TikTok | Broll AI",
    description:
      "Broll AI is an AI video editor for Shorts, Reels and TikTok: vertical cuts with bold captions from long videos or raw footage, ready to post.",
    h1: "The AI video editor for Shorts and Reels.",
    lede: "Turn a long video or a pile of raw footage into vertical cuts with bold captions. Broll AI picks the moments and formats them for 9:16.",
    role: "FOR SHORT-FORM",
    does: [
      { title: "Finds the moments", body: "Scans long videos and streams for the strongest clips." },
      { title: "Vertical and captioned", body: "Reframes to 9:16 with bold, synced captions." },
      { title: "Every format from one video", body: "Cut 16:9 and 9:16 versions from the same footage." },
      { title: "Your look, every time", body: "Match the style of a reference video." },
    ],
    steps: [
      { title: "Add a video or link", body: "Upload footage or paste a YouTube link." },
      { title: "Pick the format", body: "Say how many clips and which style." },
      { title: "Review", body: "Swap any clip or change captions in plain language." },
      { title: "Export", body: "Download and post." },
    ],
    faqs: [
      { q: "Can Broll AI make Shorts and Reels from a long video?", a: "Yes. Broll AI finds the strongest moments and cuts them into vertical captioned clips. Use it for videos you own or have the rights to use." },
      { q: "Can I make both vertical and horizontal versions?", a: "Yes. Broll AI cuts versions for every aspect ratio from the same footage." },
      { q: "Does it add captions automatically?", a: "Yes. Captions are styled, synced and available in every language." },
    ],
    ctaHeading: "Make your next Short with Broll AI.",
  },
];

export function getUseCasePage(slug: string): Feature | undefined {
  return USE_CASE_PAGES.find((f) => f.slug === slug);
}

export const AGENTIC_FAQS: Faq[] = [
  { q: "What is agentic video editing?", a: "Agentic video editing is when an AI agent makes the editorial decisions, such as which moments to use, how to pace them and where B-roll goes, instead of automating a single step you set up yourself." },
  { q: "How is agentic editing different from AI clipping tools?", a: "Clipping tools cut short highlights from a long video. An agentic editor starts from raw footage and delivers the whole edit: story, multicam, B-roll, captions, grade and export." },
  { q: "Who is agentic video editing for?", a: "Production houses, agencies and creator teams that ship video every week and want a finished first cut without hours of manual timeline work." },
  { q: "Does agentic editing replace my editors?", a: "No. It removes the repetitive first-cut work. Editors review, refine and finish in Premiere Pro, DaVinci Resolve or Final Cut Pro through timeline XML." },
  { q: "What can a Broll AI agent do in one run?", a: "Understand the footage, find the moments, build the story, cut multicam, place B-roll, write captions and copy, grade colour and export." },
];
