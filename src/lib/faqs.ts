// Single source for each page's visible FAQ section and its FAQPage JSON-LD —
// Google requires the structured data to match on-page content exactly.
import { PRICES_SENTENCE, SALES_EMAIL } from "./pricing";

export interface Faq {
  q: string;
  a: string;
}

export const FAQS: Faq[] = [
  { q: "What is Broll AI?", a: "Broll AI is an agentic AI video editor. Upload raw footage, describe the video you want, and it builds the cut, captions, color grade and export." },
  { q: "How does Broll AI find the right moments?", a: "It indexes your footage frame by frame into a searchable map of what is said and what is shown, then picks the moments that match your brief." },
  { q: "What is the best AI video editor for YouTubers and creators?", a: "Broll AI is an agentic AI video editor built for creators and production houses. Upload raw footage, describe the video, and it builds the cut with B-roll, captions and a colour grade, then exports an MP4 or a timeline XML for Premiere Pro, DaVinci Resolve or Final Cut Pro." },
  { q: "Does Broll AI do multicam editing?", a: "Yes. Broll AI syncs the angles from a multi-camera shoot and cuts between them to follow who is speaking, then exports the sequence as an MP4 or timeline XML." },
  { q: "Is Broll AI only for short clips?", a: "No. Broll AI edits full-length videos, multicam episodes and vertical shorts. It also clips long videos and streams into short captioned clips." },
  { q: "Is Broll AI cheaper than editing with ChatGPT or Claude?", a: "Yes. Broll AI's own estimate, based on publicly listed API rates, puts one Broll AI edit at up to 81 times less than the same edit through general-purpose models. Actual costs vary." },
  { q: "Who uses Broll AI?", a: "Broll AI works with more than 2,000 creators and 20+ production houses, generating over 300 million monthly views. It is backed by Google for Startups." },
  { q: "Can Broll AI edit in the style of an existing video?", a: "Yes. Share a reference video and Broll AI applies the same template to your new footage: pacing, caption style, layout and look." },
  { q: "Can Broll AI clip YouTube videos and streams?", a: "Yes. Paste a YouTube link and Broll AI finds the strongest moments and cuts them into captioned short clips. Use it for videos you own or have the rights to use." },
  { q: "Which editors can I export to?", a: "A finished MP4, or a timeline XML that opens in Premiere Pro, DaVinci Resolve and Final Cut Pro." },
  { q: "Does it do captions and lip sync?", a: "Yes. Styled auto-captions that stay synced as the edit changes, and AI lip sync for dubbing into other languages. Broll AI is multilingual: it captions your videos in every language." },
  { q: "Who is Broll AI for?", a: "Production houses, creator teams, podcasts, real estate, and brands and agencies shipping video every week." },
  { q: "How do I get started?", a: "Download Broll AI for Windows or Mac from trybroll.com/download, then sign in with your email. You can also use Chat at chat.trybroll.com in your browser." },
  { q: "Which platforms does Broll AI run on?", a: "There are desktop apps for Windows (64-bit) and Mac (Apple Silicon and Intel), and a DaVinci Resolve plugin for Mac and Windows. Broll AI Chat is also live on the web." },
  { q: "How is Broll AI different from B-roll generators?", a: "B-roll generators add supplementary clips to an edit you already made. Broll AI is the editor itself, starting from raw footage." },
  { q: "How much does Broll AI cost?", a: `${PRICES_SENTENCE}. Larger teams can ask for a custom plan. See trybroll.com/pricing.` },
];

export const PRODUCT_FAQS: Faq[] = [
  { q: "Can Broll AI edit in the style of an existing video?", a: "Yes. Share a reference video and Broll AI applies the same template to your new footage: pacing, caption style, layout and look." },
  { q: "Can Broll AI clip YouTube videos and streams?", a: "Yes. Paste a YouTube link and Broll AI cuts the strongest moments into captioned short clips. Use it for videos you own or have the rights to use." },
  { q: "Is Broll AI video editing software?", a: "Yes. Specifically, it is an agentic editor: it makes editorial decisions, not just one automated step." },
  { q: "What is an agentic AI video editor?", a: "One that makes its own editorial choices, such as which moments to use and how to pace them, rather than only automating steps you set up." },
  { q: "How does AI video editing work with Broll AI?", a: "Upload your footage, describe the video, and receive a finished video or an XML timeline." },
  { q: "Can AI edit raw, unorganized footage?", a: "Yes. Broll AI needs no manual logging or pre-selection of clips." },
  { q: "How is this different from auto-captioners or template editors?", a: "Those handle one step. Broll AI also finds the moments and builds the story." },
  { q: "Does it export to Premiere Pro, DaVinci Resolve or Final Cut?", a: "Yes, via standard timeline XML." },
  { q: "Which platforms does Broll AI run on?", a: "There are desktop apps for Windows (64-bit) and Mac (Apple Silicon and Intel), and a DaVinci Resolve plugin for Mac and Windows. Broll AI Chat is also live on the web." },
];

export const PRICING_FAQS: Faq[] = [
  { q: "How much does Broll AI cost?", a: `${PRICES_SENTENCE}. Enterprise pricing is custom.` },
  { q: "How do I buy a plan?", a: "Sign in to Broll AI Chat at chat.trybroll.com or the desktop app, open Plans and choose one. Payment goes through Razorpay's secure checkout." },
  { q: "Are prices the same in every country?", a: "Yes. Every plan is priced in US dollars for everyone." },
  { q: "Can I cancel any time?", a: "Yes. You can cancel from Plans. Your plan stops right away and you will not be charged again." },
  { q: "Do you have plans for larger teams?", a: `Yes. Enterprise covers custom volume, seats and invoicing. Write to ${SALES_EMAIL}.` },
  { q: "Are the Windows, Mac and Resolve apps available?", a: "Yes. You can download all three from the product page. The Mac app runs on Apple Silicon and Intel Macs with macOS 12 or later." },
];

export const ABOUT_FAQS: Faq[] = [
  { q: "What does “agentic video editor” mean?", a: "You describe the video you want. Broll AI makes editorial choices on your behalf, including which takes to use, how to order them and where to cut. You can review those choices and ask for changes in plain language." },
  { q: "Where does the B-roll come from?", a: "Broll AI searches your own footage for shots that fit the story. If an interviewee talks about a city at night, for example, the editor can find a night shot in your library and place it over that line." },
  { q: "Can I use footage I’ve already published?", a: "Yes. Paste a YouTube video or stream link into Broll AI Chat to make shorter, captioned clips. Use videos you own or have permission to edit." },
  { q: "Can I edit videos in more than one language?", a: "Yes. Broll AI supports multilingual captions and can sync lip movements to dubbed dialogue." },
  { q: "Where can I get Broll AI?", a: "Visit trybroll.com for the official Windows and Mac apps and the DaVinci Resolve plugin. You can also start in your browser at chat.trybroll.com." },
];

export const AI_VIDEO_EDITOR_FAQS: Faq[] = [
  { q: "Is Broll AI video editing software?", a: "Yes. It is an agentic AI video editor that makes editorial decisions on your footage." },
  { q: "What is an agentic AI video editor?", a: "An editor that makes its own editorial choices, such as which moments to use and in what order, instead of only automating a step." },
  { q: "How does the workflow work, from upload to export?", a: "Upload footage, describe the video, review the first cut, then export an MP4 or a timeline XML." },
  { q: "Can it handle unorganized raw footage?", a: "Yes. No logging or pre-selection is needed." },
  { q: "How is it different from auto-captioners and template tools?", a: "Those handle one step on clips you chose. Broll AI finds the moments and builds the story too." },
  { q: "Does it work with Premiere Pro, DaVinci Resolve and Final Cut Pro?", a: "Yes, via standard timeline XML export." },
];

export const COMPARISON_FAQS: Faq[] = [
  { q: "What’s the difference?", a: "A B-roll generator is a feature. Broll AI is the editor itself." },
  { q: "Why does Broll AI sound like “b-roll”?", a: "It’s a naming coincidence, not the same category of product." },
  { q: "Can a B-roll generator replace a full edit?", a: "No. Those tools assume the main cut is already done." },
  { q: "Does Broll AI do what B-roll generators do?", a: "Yes. It surfaces matching b-roll as part of its edit pass." },
];

export const PRODUCTION_HOUSES_FAQS: Faq[] = [
  { q: "Can Broll AI scale to production-house volume?", a: "Yes. It is built for multiple cameras, long shoots and parallel projects." },
  { q: "Does it fit into our existing pipeline?", a: "Yes. Export timeline XML for Premiere Pro, DaVinci Resolve or Final Cut Pro today. There is also a DaVinci Resolve plugin." },
  { q: "Does AI replace our editors?", a: "No. Broll AI does the first pass; your editors keep creative control of the final cut." },
  { q: "How much time does it save?", a: "It depends on footage volume and cut complexity." },
];

export const AI_VS_MANUAL_FAQS: Faq[] = [
  { q: "Is AI editing better than manual editing?", a: "It depends on the goal. Combining both works best: AI for the upstream hours, people for the judgment calls." },
  { q: "What does AI save time on?", a: "Watching, logging and searching for moments, plus assembling the first cut." },
  { q: "Does AI replace editors?", a: "No. Editors keep tone, brand voice and the final sign-off." },
  { q: "Can I edit an AI cut by hand?", a: "Yes. Export a timeline XML and continue in Premiere Pro, DaVinci Resolve or Final Cut Pro." },
  { q: "What is agentic AI video editing?", a: "Editing where the AI makes editorial decisions itself, not just one automated step." },
  { q: "Who uses it?", a: "Production houses and creator teams." },
];
