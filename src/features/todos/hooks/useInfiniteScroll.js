import { useEffect, useRef } from "react";

import { loadMore } from "../../scroll/scrollSlice";

export const useInfiniteScroll = ({
  dispatch,
  displayMode,
  visibleCount,
  totalCount,
}) => {
  const loaderRef = useRef(null);

  useEffect(() => {
    if (displayMode !== "infinite") return;
    if (!loaderRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        if (visibleCount >= totalCount) return;
        dispatch(loadMore());
      },
      {
        rootMargin: "150px",
        threshold: 0,
      },
    );

    const node = loaderRef.current;
    observer.observe(node);

    return () => observer.disconnect();
  }, [dispatch, displayMode, visibleCount, totalCount]);

  return loaderRef;
};
