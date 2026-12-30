"use client";

import { localize, useLanguage } from "../language";
import { withBasePath } from "../paths";
import { SiteFooter, SiteHeader } from "../site-header";
import styles from "./blog.module.css";
import { posts } from "./posts";

export default function BlogPage() {
  const { language } = useLanguage();

  return (
    <main>
      <SiteHeader />
      <section className={`page-intro section-shell ${styles.intro}`}>
        <p className="section-kicker">BLOG</p>
        <h1>{language === "en" ? "Blog" : "博客"}</h1>
      </section>
      <div className={`section-shell ${styles.list}`}>
        {posts.map((post) => (
          <article key={post.slug}>
            <a href={withBasePath(`/blog/${post.slug}`)}>
              <img src={withBasePath(post.cover)} alt={localize(post.coverAlt, language)} />
              <div>
                <span>{localize(post.date, language)}</span>
                <h2>{localize(post.title, language)}</h2>
                <p>{localize(post.summary, language)}</p>
                <strong>{language === "en" ? "Read the post" : "读这篇文章"} →</strong>
              </div>
            </a>
          </article>
        ))}
      </div>
      <SiteFooter />
    </main>
  );
}
