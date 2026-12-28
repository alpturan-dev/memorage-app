import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

export const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Newest words first, shuffled within small groups so the order still varies.
// ObjectId strings start with their creation time, so they sort by age.
export const shuffleNewestFirst = (words, groupSize = 10) => {
  const newestFirst = [...words].sort((a, b) =>
    a._id < b._id ? 1 : a._id > b._id ? -1 : 0
  );
  const ordered = [];
  for (let i = 0; i < newestFirst.length; i += groupSize) {
    ordered.push(...shuffleArray(newestFirst.slice(i, i + groupSize)));
  }
  return ordered;
}
