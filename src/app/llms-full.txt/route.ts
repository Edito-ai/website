import { AGENTIC_FAQS, FEATURES, USE_CASE_PAGES } from "@/lib/features";
import { FAQS } from "@/lib/faqs";
import { BLOG_POSTS } from "@/lib/blogPosts";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

/**
 * /llms-full.txt: the long-form companion to /llms.txt for AI answer engines.
 * It spells out every feature, step and FAQ in plain prose so a model can quote
 * Broll AI accurately without crawling each page. Built from the same data as the site.
 */
export const dynamic = "force-static";

function body() {
  return `# ${SITE_NAME} AI: full reference

> ${SITE_DESCRIPTION}

${SITE_URL}/llms.txt is the short version of this file.

## Agentic video editing

${AGENTIC_FAQS.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## Features

${[...FEATURES, ...USE_CASE_PAGES].map(
  (f) =>
    `### ${f.name} (${f.keyword})\n\n${f.lede}\n\nPage: ${SITE_URL}${FEATURES.includes(f) ? "/features/" : "/ai-video-editor-for/"}${f.slug}\n\nWhat it does:\n${f.does.map((d) => `- ${d.title}: ${d.body}`).join("\n")}\n\nHow it works:\n${f.steps.map((s, i) => `${i + 1}. ${s.title}: ${s.body}`).join("\n")}`,
).join("\n\n")}

## Frequently asked questions

${FAQS.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## Guides

${BLOG_POSTS.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.description}`).join("\n")}
`;
}

export function GET() {
  return new Response(body(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
