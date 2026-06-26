import Image from "next/image";

const BLOG_POSTS = [
  {
    title: "Building Self-Healing Data Pipelines with Neural Mesh",
    excerpt:
      "Learn how Armory's Neural Mesh architecture automatically reroutes traffic around failing nodes to maintain 99.99% uptime.",
    category: "Engineering",
    readTime: "8 min read",
  },
  {
    title: "How We Achieved Sub-Millisecond P99 Latency at Scale",
    excerpt:
      "A deep dive into the edge-optimized deployment strategies that power Armory's Zero Latency promise.",
    category: "Performance",
    readTime: "6 min read",
  },
  {
    title: "Multi-Cloud Automation: A Cost Reduction Case Study",
    excerpt:
      "See how FinCore reduced infrastructure costs by $240K per quarter by leveraging Armory's Cloud Scale burst capacity.",
    category: "Case Study",
    readTime: "5 min read",
  },
];

export default function BlogCards() {
  return (
    <section id="blog" className="py-24 bg-white border-t border-[var(--color-mystic)]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="reveal inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--color-mystic)] glass text-[var(--color-nocturnal)] text-sm font-semibold mb-6">
            <Image src="/assets/link.svg" alt="Blog" width={14} height={14} className="opacity-60" />
            Resources
          </div>
          <h2 className="reveal reveal-delay-1 text-4xl md:text-6xl font-bold font-mono text-[var(--color-oceanic)] mb-6">
            Latest from Armory
          </h2>
          <p className="reveal reveal-delay-2 text-xl text-[var(--color-nocturnal)] max-w-2xl mx-auto">
            Engineering insights, case studies, and platform updates.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {BLOG_POSTS.map((post, index) => (
            <article
              key={index}
              className={`reveal ${index === 0 ? 'reveal-delay-1' : index === 1 ? 'reveal-delay-2' : 'reveal-delay-3'} group border border-[var(--color-mystic)] rounded-2xl overflow-hidden bg-white hover:shadow-xl hover:border-[var(--color-nocturnal)]/20 hover:-translate-y-1 transition-all duration-[200ms] ease-out flex flex-col gradient-border`}
            >
              {/* Colored header bar */}
              <div
                className={`h-2 w-full ${
                  index === 0
                    ? "bg-[var(--color-saffron)]"
                    : index === 1
                      ? "bg-[var(--color-forsythia)]"
                      : "bg-[var(--color-nocturnal)]"
                }`}
              ></div>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs font-mono font-bold text-[var(--color-nocturnal)] bg-[var(--color-mystic)] px-2 py-1 rounded">
                    {post.category}
                  </span>
                  <span className="text-xs text-[var(--color-nocturnal)]">
                    {post.readTime}
                  </span>
                </div>

                <h3 className="text-lg font-bold font-mono text-[var(--color-oceanic)] mb-3 leading-tight group-hover:text-[var(--color-nocturnal)] transition-colors duration-[150ms] ease-out cursor-pointer">
                  {post.title}
                </h3>

                <p className="text-sm text-[var(--color-nocturnal)] mb-6 flex-1">
                  {post.excerpt}
                </p>

                <div className="flex items-center gap-2 text-[var(--color-saffron)] font-bold text-sm group-hover:gap-3 transition-all duration-[150ms] ease-out cursor-pointer">
                  <span>Read Article</span>
                  <Image
                    src="/assets/link.svg"
                    alt="Read more"
                    width={16}
                    height={16}
                    className="group-hover:translate-x-1 transition-transform duration-[150ms] ease-out cursor-pointer"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
