import type { LocalizedText } from "../language";

export type Post = {
  slug: string;
  date: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  cover: string;
  coverAlt: LocalizedText;
};

// 新文章加在最前面。每篇文章的正文在 app/blog/<slug>/page.tsx。
export const posts: Post[] = [
  {
    slug: "ai-designed-humanoid",
    date: { en: "December 2026", zh: "2026 年 12 月" },
    title: {
      en: "What a RUA can not do?",
      zh: "RUA 做不到什么？",
    },
    summary: {
      en: "RUA is short for Robot Using Agent. I wanted to find the place where AI breaks. A record of the search. Everything in it is simulation.",
      zh: "RUA 是 Robot Using Agent 的缩写。我想找到 AI 会在哪里坏掉。这是寻找的过程。全部是仿真。",
    },
    cover: "/projects/humanoid/walk.jpg",
    coverAlt: { en: "The simulated humanoid walking", zh: "仿真里的人形机器人在走路" },
  },
];
