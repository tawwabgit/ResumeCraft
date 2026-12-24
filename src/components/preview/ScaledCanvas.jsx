import React, { useLayoutEffect, useRef, useState } from 'react';
import { A4_PAGE_HEIGHT_PX, A4_PAGE_WIDTH_PX } from '../../utils/pageFit';

/**
 * Shows A4 pages scaled to the width of the column they are in.
 * At 100% zoom a page fills the column, up to its real size, so its sides are never cut off. When it
 * is zoomed in further than that, the column scrolls sideways.
 */
export default function ScaledCanvas({ zoom = 100, children }) {
  const columnRef = useRef(null);
  const contentRef = useRef(null);
  const [columnWidth, setColumnWidth] = useState(A4_PAGE_WIDTH_PX);
  const [contentHeight, setContentHeight] = useState(A4_PAGE_HEIGHT_PX);

  useLayoutEffect(() => {
    const column = columnRef.current;
    const content = contentRef.current;

    const measure = () => {
      const width = Math.floor(column.getBoundingClientRect().width);
      if (!width) return; // The preview is hidden
      setColumnWidth(width);
      setContentHeight(content.offsetHeight);
    };

    measure();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(measure);
      ro.observe(column);
      ro.observe(content);
      return () => ro.disconnect();
    }
  }, []);

  const scale = Math.min(1, columnWidth / A4_PAGE_WIDTH_PX) * (zoom / 100);

  return (
    <div ref={columnRef} className="w-full overflow-x-auto pb-8 pt-1">
      {/* A transform does not change the space an element takes up, so this box reserves the scaled size */}
      <div
        className="mx-auto"
        style={{ width: `${A4_PAGE_WIDTH_PX * scale}px`, height: `${contentHeight * scale}px` }}
      >
        <div
          ref={contentRef}
          style={{
            width: `${A4_PAGE_WIDTH_PX}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
