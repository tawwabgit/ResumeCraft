import React, { useState, useRef, useLayoutEffect, useMemo } from 'react';
import ModernTemplate from '../../templates/ModernTemplate';
import PageFitControls from './PageFitControls';
import { 
  A4_PAGE_HEIGHT_PX,
  A4_PAGE_WIDTH_PX,
  computePageFit, 
  estimateResumeHeight,
  extractResumeBlocks,
  partitionBlocksIntoPages
} from '../../utils/pageFit';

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

  const measureContainerRef = useRef(null);
  const pageMode = data.pageMode || 'auto';

  // Measured natural unconstrained height (baseline from estimate)
  const [measuredHeight, setMeasuredHeight] = useState(() => estimateResumeHeight(data));
  const [measuredBlockHeights, setMeasuredBlockHeights] = useState({});

  // Extract atomic blocks from centralized resume data
  const allBlocks = useMemo(() => extractResumeBlocks(data), [data]);

  // Compute layout fit details
  const pageFitInfo = useMemo(() => {
    return computePageFit({
      unconstrainedHeight: measuredHeight,
      pageMode,
    });
  }, [measuredHeight, pageMode]);

  const { density } = pageFitInfo;

  // Measure rendered DOM heights using the off-screen measurement sandbox
  useLayoutEffect(() => {
    const el = measureContainerRef.current;
    if (!el) return;

    const measure = () => {
      const scrollH = el.scrollHeight;
      if (scrollH > 0) {
        setMeasuredHeight(scrollH);
      }

      // Query and record individual rendered block heights
      const blockEls = el.querySelectorAll('[data-block-id]');
      const heights = {};
      blockEls.forEach((blockEl) => {
        const id = blockEl.getAttribute('data-block-id');
        if (id) {
          const rect = blockEl.getBoundingClientRect();
          heights[id] = rect.height || blockEl.offsetHeight;
        }
      });
      setMeasuredBlockHeights(heights);
    };

    measure();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => {
        measure();
      });
      ro.observe(el);
      return () => ro.disconnect();
    }
  }, [data, pageMode, density]);

  // Partition atomic blocks into physical A4 pages
  const pages = useMemo(() => {
    return partitionBlocksIntoPages({
      blocks: allBlocks,
      measuredHeights: measuredBlockHeights,
      density,
      pageMode,
    });
  }, [allBlocks, measuredBlockHeights, density, pageMode]);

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

      {/* Hidden Off-Screen Measurement Container */}
      <div
        ref={measureContainerRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: '-9999px',
          top: '0',
          width: `${A4_PAGE_WIDTH_PX}px`,
          visibility: 'hidden',
          pointerEvents: 'none',
          zIndex: -9999,
          fontFamily: 'Georgia, "Times New Roman", Times, serif',
        }}
        className={density === 'compact' ? 'p-6 sm:p-8' : 'p-8 sm:p-10'}
      >
        <ModernTemplate 
          data={data} 
          density={density} 
          isMeasuring={true} 
        />
      </div>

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
                  className={`resume-page relative w-[794px] bg-white text-neutral-900 shadow-lg shadow-neutral-400/30 border border-neutral-300 rounded-none flex flex-col justify-between transition-all duration-150 ${
                    density === 'compact' ? 'p-6 sm:p-8' : 'p-8 sm:p-10'
                  }`}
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
                    <ModernTemplate 
                      data={data} 
                      density={density} 
                      blocks={pageBlocks}
                      pageIndex={pageIdx}
                      totalPages={pages.length}
                    />
                  </div>

                  {/* Standard A4 Footer Indicator */}
                  <footer 
                    data-preview-only="true" 
                    className="preview-only-footer mt-auto pt-2 border-t border-neutral-200 flex items-center justify-between text-[10px] text-neutral-400 select-none font-sans"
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
