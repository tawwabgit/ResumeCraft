import React, { useState, useRef, useLayoutEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import ModernTemplate from '../../templates/ModernTemplate';
import PageFitControls from './PageFitControls';
import { 
  A4_PAGE_HEIGHT_PX,
  A4_PAGE_WIDTH_PX,
  computePageFit, 
  estimateResumeHeight,
  extractResumeBlocks,
  findOnePageScale,
  partitionBlocksIntoPages
} from '../../utils/pageFit';

const PAGE_PADDING = {
  normal: 'p-8 sm:p-10',
  compact: 'p-6 sm:p-8',
};

const PAGE_BORDER_PX = 1;

const MEASURE_CONTAINER_STYLE = {
  position: 'fixed',
  left: '-9999px',
  top: '0',
  width: `${A4_PAGE_WIDTH_PX}px`,
  visibility: 'hidden',
  pointerEvents: 'none',
  zIndex: -9999,
  fontFamily: 'Georgia, "Times New Roman", Times, serif',
};

/** Records the total height of a measurement container and the height of each block inside it. */
function measureLayout(el) {
  const blockHeights = {};
  el.querySelectorAll('[data-block-id]').forEach((blockEl) => {
    blockHeights[blockEl.getAttribute('data-block-id')] = blockEl.getBoundingClientRect().height;
  });
  return { height: el.scrollHeight, blockHeights };
}

/** Returns the room for content on a "Fit to 1 Page" page with the padding of a measurement container. */
function getPageContentSize(el) {
  const style = getComputedStyle(el);
  const paddingX = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
  const paddingY = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
  return {
    width: A4_PAGE_WIDTH_PX - paddingX - PAGE_BORDER_PX * 2,
    height: A4_PAGE_HEIGHT_PX - paddingY - PAGE_BORDER_PX * 2,
  };
}

/**
 * Live Resume Preview Component
 * Features:
 * - True independent A4 page containers with strict physical boundaries
 * - Zero overlap: page-break dividers sit in normal flow BETWEEN page containers
 * - Real-time DOM height measurement for precise block-level page allocation
 * - Orphan-heading prevention & natural multi-page section continuation
 * - Smart A4 Page Fit detection with 'auto' (default), 'one_page', and 'multi_page' modes
 * - Interactive zoom scaling (70% to 130%)
 */
export default function ResumePreview({ 
  data, 
  zoom = 100,
  onChangePageMode,
}) {
  if (!data) return null;

  const normalMeasureRef = useRef(null);
  const compactMeasureRef = useRef(null);
  const pageMode = data.pageMode || 'auto';

  // Natural height of the resume in each density (baseline from estimate). Both are always measured,
  // so the chosen density can never change the measurements it was chosen from.
  const [measured, setMeasured] = useState(() => {
    const height = estimateResumeHeight(data);
    return {
      normal: { height, blockHeights: {} },
      compact: { height, blockHeights: {} },
      onePage: { scale: 1, fits: true },
    };
  });

  // Extract atomic blocks from centralized resume data
  const allBlocks = useMemo(() => extractResumeBlocks(data), [data]);

  // Compute layout fit details
  const pageFitInfo = useMemo(() => {
    return computePageFit({
      normalHeight: measured.normal.height,
      compactHeight: measured.compact.height,
      onePageFits: measured.onePage.fits,
      pageMode,
    });
  }, [measured, pageMode]);

  const { density } = pageFitInfo;
  const contentScale = pageMode === 'one_page' ? measured.onePage.scale : 1;

  // Measure rendered DOM heights using the off-screen measurement sandboxes
  useLayoutEffect(() => {
    const normalEl = normalMeasureRef.current;
    const compactEl = compactMeasureRef.current;
    if (!normalEl || !compactEl) return;

    const measure = () => {
      setMeasured({
        normal: measureLayout(normalEl),
        compact: measureLayout(compactEl),
        onePage:
          pageMode === 'one_page'
            ? findOnePageScale(compactEl.firstElementChild, getPageContentSize(compactEl))
            : { scale: 1, fits: true },
      });
    };

    measure();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => {
        measure();
      });
      ro.observe(normalEl);
      ro.observe(compactEl);
      return () => ro.disconnect();
    }
  }, [data, pageMode]);

  // Partition atomic blocks into physical A4 pages
  const pages = useMemo(() => {
    return partitionBlocksIntoPages({
      blocks: allBlocks,
      measuredHeights: measured[density].blockHeights,
      density,
      pageMode,
    });
  }, [allBlocks, measured, density, pageMode]);

  const effectivePages = Math.max(pages.length, pageFitInfo.effectivePages);
  const scale = zoom / 100;

  const handlePageModeSelect = (newMode) => {
    if (onChangePageMode) {
      onChangePageMode(newMode);
    }
  };

  return (
    <div className="space-y-4">
      {/* Smart Page Fit Layout Controls */}
      <PageFitControls
        pageMode={pageMode}
        onChangePageMode={handlePageModeSelect}
        pageFitInfo={{
          ...pageFitInfo,
          effectivePages,
        }}
      />

      {/* Hidden Off-Screen Measurement Containers (one per density). They sit directly in the body so
          they can still be measured while the preview is hidden, for example in the form-only view. */}
      {createPortal(
        <>
          <div ref={normalMeasureRef} aria-hidden="true" style={MEASURE_CONTAINER_STYLE} className={PAGE_PADDING.normal}>
            <div className="flow-root">
              <ModernTemplate data={data} density="normal" isMeasuring={true} />
            </div>
          </div>
          <div ref={compactMeasureRef} aria-hidden="true" style={MEASURE_CONTAINER_STYLE} className={PAGE_PADDING.compact}>
            <div className="flow-root">
              <ModernTemplate data={data} density="compact" isMeasuring={true} />
            </div>
          </div>
        </>,
        document.body
      )}

      {/* Preview Canvas Area */}
      <div className="w-full flex justify-center overflow-x-auto pb-8 pt-1">
        {/* Scalable Container for Zoom */}
        <div 
          style={{
            transform: `scale(${scale})`,
            transformOrigin: 'top center',
            transition: 'transform 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
          className="w-full max-w-[794px] flex-shrink-0"
        >
          {/* A4 Multi-Page Resume Canvas */}
          <div 
            id="resume-preview-canvas"
            data-page-mode={pageMode}
            data-effective-pages={pages.length}
            data-density={density}
            style={{ fontFamily: 'Georgia, "Times New Roman", Times, serif' }}
            className="w-full flex flex-col items-center space-y-6 select-text"
          >
            {pages.map((pageBlocks, pageIdx) => (
              <React.Fragment key={`page-${pageIdx}`}>
                {/* Physical Page Break Indicator (Preview Only — sits BETWEEN page containers) */}
                {pageIdx > 0 && (
                  <div
                    data-preview-only="true"
                    className="w-full my-4 flex items-center justify-center select-none"
                  >
                    <div className="flex items-center space-x-2 px-3.5 py-1.5 bg-neutral-100 border border-neutral-300 text-neutral-800 text-xs font-mono font-medium rounded shadow-xs">
                      <span>--- End of Page {pageIdx} ---</span>
                      <span className="px-2 py-0.5 rounded bg-neutral-800 text-white font-sans text-[10px] font-bold tracking-wide">
                        A4 Page Break
                      </span>
                      <span>--- Page {pageIdx + 1} Starts ---</span>
                    </div>
                  </div>
                )}

                {/* Independent Physical A4 Page Container */}
                <div 
                  data-page-index={pageIdx}
                  className={`resume-page relative w-[794px] bg-white text-neutral-900 shadow-lg shadow-neutral-400/30 border border-neutral-300 rounded-none flex flex-col justify-between transition-all duration-150 ${PAGE_PADDING[density]}`}
                  style={{ 
                    width: `${A4_PAGE_WIDTH_PX}px`,
                    minHeight: `${A4_PAGE_HEIGHT_PX}px`,
                    height: `${A4_PAGE_HEIGHT_PX}px`,
                    maxHeight: `${A4_PAGE_HEIGHT_PX}px`,
                    boxSizing: 'border-box',
                    overflow: 'hidden',
                  }}
                >
                  {/* Contained Page Content */}
                  <div className="flex-1 w-full overflow-hidden">
                    {/* "Fit to 1 Page" lays long content out wider, then scales it down to the page width */}
                    <div
                      data-content-scale={contentScale}
                      className="flow-root"
                      style={contentScale < 1 ? {
                        width: `${100 / contentScale}%`,
                        transform: `scale(${contentScale})`,
                        transformOrigin: 'top left',
                      } : undefined}
                    >
                      <ModernTemplate
                        data={data}
                        density={density}
                        blocks={pageBlocks}
                        pageIndex={pageIdx}
                        totalPages={pages.length}
                      />
                    </div>
                  </div>

                  {/* Standard A4 Footer Indicator. The PDF has no footer, so with "Fit to 1 Page" it sits in the
                      bottom margin to leave the content as much room as it has in the PDF. */}
                  <footer
                    data-preview-only="true"
                    className={`preview-only-footer pt-2 border-t border-neutral-200 flex items-center justify-between text-[10px] text-neutral-400 select-none font-sans ${
                      pageMode === 'one_page' ? 'absolute inset-x-6 bottom-0 sm:inset-x-8 sm:bottom-1' : 'mt-auto'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-neutral-600">ResumeCraft</span>
                      <span>•</span>
                      <span className="capitalize font-mono">
                        {pageMode === 'auto' ? 'Auto Fit' : pageMode === 'one_page' ? 'Fit to 1 Page' : 'Multi-Page'}
                      </span>
                    </div>
                    <span className="font-mono text-neutral-500 font-semibold">
                      Page {pageIdx + 1} of {pages.length}
                    </span>
                  </footer>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
