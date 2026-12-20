import Image from "next/image";
import { CategoryTile } from "@/components/blog/CategoryTile";

type CoverProps = {
  post: { cover: string; category: string; readingTime: string };
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/** Listing images sit in named links. Keep their lettering clear of labels and crops. */
export function BlogCover({
  post,
  className = "",
  sizes = "(max-width: 767px) 94vw, (max-width: 1023px) 45vw, (max-width: 1200px) 31vw, 370px",
  priority = false,
}: CoverProps) {
  return (
    <div className={`relative aspect-[3/2] w-full shrink-0 self-center overflow-hidden ${className}`}>
      {post.cover.startsWith("/") && !post.cover.startsWith("//") ? (
        <Image src={post.cover} alt="" fill sizes={sizes} priority={priority} className="object-contain" />
      ) : (
        <CategoryTile category={post.category} readingTime={post.readingTime} fill />
      )}
    </div>
  );
}
