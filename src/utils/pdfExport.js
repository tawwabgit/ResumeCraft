/**
 * PDF Export Utility for ResumeCraft
 * Features:
 * - A4 Print dimensions calibrated to 794px @ 96 DPI (210mm x 297mm)
 * - True multi-page container export: converts discrete A4 page containers directly to PDF pages
 * - Completely removes preview-only markers and guidelines before rendering
 * - Explicit pagebreak triggers prevent awkward section severing and content overlaps
 */

/**
 * Generates a clean, sanitized filename based on the user's full name.
 * Example: "Tawwab Naitey" -> "Tawwab_Naitey_Resume.pdf"
 * 
 * @param {string} fullName 
 * @returns {string}
 */
export function generateResumeFilename(fullName) {
  if (!fullName || typeof fullName !== 'string' || !fullName.trim()) {
    return 'ResumeCraft_Resume.pdf';
  }

  // Remove non-alphanumeric characters except hyphens and spaces
  const sanitized = fullName
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '_');

  return sanitized ? `${sanitized}_Resume.pdf` : 'ResumeCraft_Resume.pdf';
}

/**
 * Exports the resume preview element to an A4 PDF.
 * Uses an off-screen clone with discrete 794px x 1122px A4 page containers
 * so that screen resolution, preview zoom, and device DPR do not distort the output.
 * 
 * @param {string} sourceElementId - ID of the resume canvas container (default: 'resume-preview-canvas')
 * @param {string} fullName - Full name for filename generation
 * @returns {Promise<{ success: boolean, filename: string, effectivePages: number }>}
 */
export async function exportResumeToPdf(sourceElementId = 'resume-preview-canvas', fullName = '') {
  const source = document.getElementById(sourceElementId);
  if (!source) {
    throw new Error(`Resume preview canvas element #${sourceElementId} was not found.`);
  }

  const filename = generateResumeFilename(fullName);

  // Inspect page fit metadata from preview canvas
  const effectivePages = parseInt(source.getAttribute('data-effective-pages') || '1', 10);

  // Create an off-screen rendering sandbox with fixed A4 dimensions (210mm ≈ 794px at standard 96 DPI)
  const sandbox = document.createElement('div');
  sandbox.id = 'pdf-export-sandbox';
  sandbox.style.position = 'fixed';
  sandbox.style.left = '-9999px';
  sandbox.style.top = '0';
  sandbox.style.width = '794px';
  sandbox.style.backgroundColor = '#ffffff';
  sandbox.style.zIndex = '-9999';

  // Deep clone the preview canvas
  const clone = source.cloneNode(true);
  clone.id = 'pdf-export-clone';
  clone.style.width = '794px';
  clone.style.maxWidth = '794px';
  clone.style.minWidth = '794px';
  clone.style.boxShadow = 'none';
  clone.style.border = 'none';
  clone.style.borderRadius = '0';
  clone.style.margin = '0';
  clone.style.padding = '0';
  clone.style.gap = '0';
  clone.style.rowGap = '0';
  clone.style.fontFamily = 'Georgia, "Times New Roman", Times, serif';

  // Remove preview-only elements (between-page dividers, edit indicators, guidelines, preview footers)
  const previewOnlyElements = clone.querySelectorAll('[data-preview-only="true"], .preview-only-footer');
  previewOnlyElements.forEach((el) => el.remove());

  // Configure each independent .resume-page container for exact A4 print rendering
  const pageContainers = clone.querySelectorAll('.resume-page');
  const totalPages = pageContainers.length || 1;

  pageContainers.forEach((pageEl, idx) => {
    pageEl.style.width = '794px';
    pageEl.style.maxWidth = '794px';
    pageEl.style.minWidth = '794px';
    pageEl.style.height = '1122px';
    pageEl.style.minHeight = '1122px';
    pageEl.style.maxHeight = '1122px';
    pageEl.style.boxShadow = 'none';
    pageEl.style.border = 'none';
    pageEl.style.borderRadius = '0';
    pageEl.style.margin = '0';
    pageEl.style.overflow = 'hidden';
    pageEl.style.boxSizing = 'border-box';
    pageEl.style.breakInside = 'avoid';
    pageEl.style.pageBreakInside = 'avoid';

    if (idx < totalPages - 1) {
      pageEl.style.pageBreakAfter = 'always';
      pageEl.style.breakAfter = 'page';

      // Insert an explicit html2pdf page break marker between pages
      const pageBreakDiv = document.createElement('div');
      pageBreakDiv.className = 'html2pdf__page-break';
      pageBreakDiv.style.height = '0px';
      pageBreakDiv.style.margin = '0px';
      pageBreakDiv.style.padding = '0px';
      pageEl.parentNode.insertBefore(pageBreakDiv, pageEl.nextSibling);
    } else {
      pageEl.style.pageBreakAfter = 'avoid';
      pageEl.style.breakAfter = 'avoid';
    }
  });

  sandbox.appendChild(clone);
  document.body.appendChild(sandbox);

  try {
    // Dynamically load html2pdf for optimal bundle performance
    const html2pdfModule = await import('html2pdf.js');
    const html2pdf = html2pdfModule.default || html2pdfModule;

    // Allow DOM to lay out and compute styles
    await new Promise((resolve) => setTimeout(resolve, 150));

    const opt = {
      margin: 0,
      filename: filename,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        letterRendering: true,
        logging: false,
        scrollX: 0,
        scrollY: 0,
        windowWidth: 794,
      },
      jsPDF: {
        unit: 'mm',
        format: 'a4',
        orientation: 'portrait',
      },
      pagebreak: {
        mode: ['css', 'legacy'],
        after: '.html2pdf__page-break',
      },
    };

    // Generate and trigger download
    await html2pdf().set(opt).from(clone).save();

    return { success: true, filename, effectivePages: totalPages };
  } catch (error) {
    console.error('PDF generation failed:', error);
    throw error;
  } finally {
    // Safely remove sandbox element from DOM
    if (sandbox.parentNode) {
      sandbox.parentNode.removeChild(sandbox);
    }
  }
}
