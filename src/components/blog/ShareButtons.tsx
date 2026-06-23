"use client";

interface ShareButtonsProps {
  slug: string;
}

export default function ShareButtons({ slug }: ShareButtonsProps) {
  const handleCopy = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      alert("Article link copied to clipboard!");
    }
  };

  return (
    <div className="flex gap-2">
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=https://carrotsagency.com/blog/${slug}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 text-center py-2 text-[10px] font-bold rounded-lg border border-neutral-200 hover:border-primary hover:bg-white transition-colors text-neutral-600 hover:text-neutral-900"
      >
        Facebook
      </a>
      
      <button
        onClick={handleCopy}
        className="flex-1 text-center py-2 text-[10px] font-bold rounded-lg border border-neutral-200 hover:border-primary hover:bg-white transition-colors text-neutral-600 hover:text-neutral-900 cursor-pointer"
      >
        Copy Link
      </button>
    </div>
  );
}
