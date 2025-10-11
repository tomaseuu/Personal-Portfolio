/* eslint-disable @typescript-eslint/no-explicit-any */
import BlogPreview from "@/components/blogPreview";
import React from "react";
import styles from "./blog.module.css";
import connectDB from "@/database/db";
import Blog from "@/database/blogSchema";

type PageProps = { searchParams?: { page?: string } };

const PAGE_SIZE = 5;

export default async function Blogs({ searchParams }: PageProps) {
  const pageParam = searchParams?.page ?? "1";
  const page = Math.max(1, parseInt(pageParam, 10) || 1);

  await connectDB();

  // Get total count + current page of blogs (newest first)
  const [total, list_of_blogs] = await Promise.all([
    Blog.countDocuments(),
    Blog.find()
      .sort({ posted: -1 })
      .skip((page - 1) * PAGE_SIZE)
      .limit(PAGE_SIZE)
      .lean()
      .exec(),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const hasPrev = page > 1;
  const hasNext = page < totalPages;

  if (!list_of_blogs || list_of_blogs.length === 0) {
    return <div>Video Not Found</div>;
  }

  return (
    <div className={styles.blogPage}>
      <section className={styles.intro}>
        <h1 className={styles.pageTitle}>My Videos</h1>
      </section>

      <div className={styles.blogContainer}>
        {list_of_blogs.map((blog: any, index: number) => (
          <div key={blog._id?.toString?.() ?? index} className={styles.blogPreview}>
            <BlogPreview
              name={blog.name}
              posted={blog.posted}
              slug={blog.slug}
              description={blog.description}
              image={blog.image}
              comments={blog.comments}
            />
          </div>
        ))}
      </div>

      {/* Page controls (bottom-right) */}
      <div className={styles.pageControls}>
        <a
          href={hasPrev ? `/blogs?page=${page - 1}` : "#"}
          className={`${styles.pageButton} ${!hasPrev ? styles.disabled : ""}`}
          aria-disabled={!hasPrev}
        >
          ‹
        </a>

        <span className={styles.pageNumber}>
          {page}/{totalPages}
        </span>

        <a
          href={hasNext ? `/blogs?page=${page + 1}` : "#"}
          className={`${styles.pageButton} ${!hasNext ? styles.disabled : ""}`}
          aria-disabled={!hasNext}
        >
          ›
        </a>
      </div>

      <section className={styles.subscribe}>
        <h2>Subscribe to Stay Updated</h2>
        <p>Hope you enjoy!</p>
        <a
          href="https://www.youtube.com/@tomaseuu"
          target="_blank"
          className={styles.button}
          rel="noopener noreferrer"
        >
          Subscribe!
        </a>
      </section>
    </div>
  );
}
