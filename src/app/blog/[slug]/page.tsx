import type { Metadata } from "next";
import { getAllPostSlugs, getPostBySlug, getAllPosts } from "@/lib/blog";
import { getReadingTime, extractToc, slugifyHeading, VIDEO_POSTERS } from "@/lib/utils";
import InlineVideo from "@/components/InlineVideo";
import { notFound } from "next/navigation";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import TableOfContents from "@/components/TableOfContents";
import { LuPaperclip } from "react-icons/lu";
import { blogCategoryLabels } from "@/lib/blog-constants";

// 站点默认社交分享图（文章没有封面图时兜底）
const DEFAULT_OG_IMAGE = "/images/common/photo-work.jpg";

interface BlogPostPageProps {
  params: { slug: string };
}

// 从 react-markdown 的 children 中取纯文本（children 可能是字符串或节点数组）
function headingPlainText(children: unknown): string {
  if (typeof children === "string") return children;
  if (Array.isArray(children)) return children.map(headingPlainText).join("");
  return "";
}

// GEO：从正文提取问题式标题（"## xxx?" / "### xxx?"）及其后首段作为答案，
// 生成 FAQPage 结构化数据，方便 AI 搜索直接引用（少于 2 问不输出，避免无意义 schema）
function extractFaqItems(md: string): { q: string; a: string }[] {
  const lines = md.split("\n");
  const out: { q: string; a: string }[] = [];
  for (let i = 0; i < lines.length; i++) {
    const h = lines[i].match(/^#{2,3}\s+(.+?)\s*$/);
    if (!h || !/[?？]$/.test(h[1])) continue;
    // 收集标题后的第一个非空段落（遇到下一标题或空行结束）
    const buf: string[] = [];
    for (let j = i + 1; j < lines.length; j++) {
      const l = lines[j];
      if (/^#{1,3}\s/.test(l)) break;
      if (l.trim() === "") {
        if (buf.length) break;
        continue;
      }
      buf.push(l.trim());
    }
    const a = buf
      .join(" ")
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1") // 去 Markdown 链接留文字
      .replace(/[*_`>#]/g, "")
      .trim();
    if (a) out.push({ q: h[1], a });
  }
  return out;
}

export function generateStaticParams() {
  const slugs = getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: BlogPostPageProps): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) {
    return { title: "Post Not Found" };
  }
  const ogImage = post.image || DEFAULT_OG_IMAGE;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      tags: post.tags,
      images: [{ url: ogImage, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [ogImage],
    },
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const allPosts = getAllPosts();
  const currentIndex = allPosts.findIndex((p) => p.slug === post.slug);
  const prevPost =
    currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null;
  const nextPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;

  // Related posts (same category, exclude current, max 3)
  const relatedPosts = allPosts
    .filter((p) => p.category === post.category && p.slug !== post.slug)
    .slice(0, 3);

  const categoryLabel = blogCategoryLabels[post.category] || post.category;
  const readingTime = getReadingTime(post.content);
  const tocItems = extractToc(post.content);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    image: `https://www.xiaoniubuniu.com${post.image || DEFAULT_OG_IMAGE}`,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Person",
      name: "XiaoNiuBuNiu",
      url: "https://www.xiaoniubuniu.com/about",
    },
    publisher: {
      "@type": "Person",
      name: "XiaoNiuBuNiu",
    },
    url: `https://www.xiaoniubuniu.com/blog/${post.slug}`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.xiaoniubuniu.com/blog/${post.slug}`,
    },
  };

  // GEO：FAQPage（问题式标题 ≥2 时）+ BreadcrumbList
  const postFaqItems = extractFaqItems(post.content);
  const postFaqJsonLd =
    postFaqItems.length >= 2
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: postFaqItems.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }
      : null;
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.xiaoniubuniu.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: "https://www.xiaoniubuniu.com/blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `https://www.xiaoniubuniu.com/blog/${post.slug}`,
      },
    ],
  };

  // 正文内嵌的自托管演示视频（/videos/*.mp4 链接）→ VideoObject 结构化数据
  const videoMatch = post.content.match(/\((\/videos\/[^)]+\.mp4)\)/);
  const videoJsonLd = videoMatch
    ? {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: post.title,
        description: post.description,
        thumbnailUrl: `https://www.xiaoniubuniu.com${
          VIDEO_POSTERS[videoMatch[1]] ?? "/images/common/photo-work.jpg"
        }`,
        uploadDate: post.date,
        contentUrl: `https://www.xiaoniubuniu.com${videoMatch[1]}`,
      }
    : null;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {postFaqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(postFaqJsonLd) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {videoJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd) }}
        />
      )}

      {/* 桌面端两栏：正文 + TOC 侧边栏 */}
      <div className="flex gap-10 lg:gap-16">
        {/* 正文区 */}
        <article className="flex-1 min-w-0 max-w-[720px] mx-auto lg:mx-0">
          {/* 文章头部 */}
          <div className="mb-8">
            {/* 分类 + 日期 + 阅读时长 */}
            <div className="flex items-center gap-3 mb-4 flex-wrap">
              <Link
                href={`/blog?category=${post.category}`}
                className="text-sm px-3 py-1 rounded-full bg-orange-50 text-brand-orange font-medium hover:bg-orange-100 transition-colors"
              >
                {categoryLabel}
              </Link>
              <span className="text-sm text-gray-400">{post.date}</span>
              <span className="text-sm text-gray-400">·</span>
              <span className="text-sm text-gray-400">
                {readingTime} min read
              </span>
            </div>

            {/* 标题 */}
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight mb-4">
              {post.title}
            </h1>

            {/* 标签 */}
            {post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* 正文 */}
          <div className="prose">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                // 表格套横向滚动容器，防止窄屏（手机）把整页撑出横向滚动
                table({ children }) {
                  return (
                    <div className="w-full overflow-x-auto my-[1em]">
                      <table style={{ margin: 0 }}>{children}</table>
                    </div>
                  );
                },
                code({ className, children, ...props }) {
                  const match = /language-(\w+)/.exec(className || "");
                  const codeString = String(children).replace(/\n$/, "");

                  if (match) {
                    return (
                      <div className="relative">
                        <div className="absolute right-2 top-2 text-xs text-gray-500 bg-gray-800 px-2 py-0.5 rounded">
                          {match[1]}
                        </div>
                        <SyntaxHighlighter
                          style={oneDark}
                          language={match[1]}
                          PreTag="div"
                          customStyle={{
                            borderRadius: "8px",
                            fontSize: "0.9rem",
                            lineHeight: "1.6",
                          }}
                        >
                          {codeString}
                        </SyntaxHighlighter>
                      </div>
                    );
                  }

                  return (
                    <code className={className} {...props}>
                      {children}
                    </code>
                  );
                },
                // 正文里的 .mp4 链接 → 原生播放器（自托管演示视频）
                a({ children, href, ...props }) {
                  if (typeof href === "string" && href.endsWith(".mp4")) {
                    return (
                      <InlineVideo
                        src={href}
                        label={typeof children === "string" ? children : undefined}
                      />
                    );
                  }
                  const isExternal = !!href && /^https?:\/\//.test(href);
                  return (
                    <a
                      href={href}
                      {...(isExternal
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      {...props}
                    >
                      {children}
                    </a>
                  );
                },
                // 注入锚点 id，供右侧 TOC 跳转（与 extractToc 共用 slugifyHeading）
                h2({ children }) {
                  const id = slugifyHeading(headingPlainText(children));
                  return (
                    <h2 id={id}>
                      <a href={`#${id}`} className="no-underline">
                        {children}
                      </a>
                    </h2>
                  );
                },
                h3({ children }) {
                  const id = slugifyHeading(headingPlainText(children));
                  return (
                    <h3 id={id}>
                      <a href={`#${id}`} className="no-underline">
                        {children}
                      </a>
                    </h3>
                  );
                },
              }}
            >
              {post.content}
            </ReactMarkdown>
          </div>

          {/* Previous / Next */}
          <nav className="mt-12 grid grid-cols-2 gap-4">
            {prevPost ? (
              <Link
                href={`/blog/${prevPost.slug}`}
                className="block border border-gray-200 rounded-xl p-4 hover:border-brand-orange hover:shadow-sm transition-all text-left"
              >
                <span className="text-xs text-gray-400">← Previous</span>
                <p className="text-sm font-medium text-gray-900 mt-1 line-clamp-1">
                  {prevPost.title}
                </p>
              </Link>
            ) : (
              <div />
            )}
            {nextPost ? (
              <Link
                href={`/blog/${nextPost.slug}`}
                className="block border border-gray-200 rounded-xl p-4 hover:border-brand-orange hover:shadow-sm transition-all text-right"
              >
                <span className="text-xs text-gray-400">Next →</span>
                <p className="text-sm font-medium text-gray-900 mt-1 line-clamp-1">
                  {nextPost.title}
                </p>
              </Link>
            ) : (
              <div />
            )}
          </nav>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <section className="mt-12">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <LuPaperclip size={18} className="text-brand-orange" />
                Related Posts
              </h3>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {relatedPosts.map((rp) => (
                  <Link
                    key={rp.slug}
                    href={`/blog/${rp.slug}`}
                    className="block border border-gray-200 rounded-xl p-4 hover:border-brand-orange hover:shadow-sm transition-all"
                  >
                    <span className="text-xs text-gray-400">{rp.date}</span>
                    <p className="text-sm font-medium text-gray-900 mt-1 line-clamp-2">
                      {rp.title}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* 底部 CTA */}
          <div className="mt-12">
            <div className="bg-orange-50 border border-orange-200 rounded-xl p-6 text-center">
              <p className="text-gray-700 font-medium mb-3">
                Want to chat about indie dev or collaborate? Let&apos;s talk →
              </p>
              <Link
                href="/about"
                className="inline-block px-6 py-2.5 rounded-lg bg-brand-orange text-white font-medium hover:bg-brand-orange-dark transition-colors"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </article>

        {/* TOC 侧边栏（仅桌面端） */}
        <aside className="hidden lg:block w-56 flex-shrink-0">
          <TableOfContents items={tocItems} />
        </aside>
      </div>
    </div>
  );
}
