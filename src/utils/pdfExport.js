/**
 * PDF Export Utility for ResumeCraft
 *
 * The browser lays out an off-screen copy of the preview pages, then every line of text is drawn at
 * its measured position with an embedded font. The PDF therefore contains real text that can be
 * selected, searched and read by applicant tracking systems, and each preview page becomes exactly
 * one A4 page.
 *
 * Gelasio is used in the PDF because it is an open font with the same character widths as Georgia,
 * the font used in the preview.
 */
import gelasioRegular from '@expo-google-fonts/gelasio/400Regular/Gelasio_400Regular.ttf';
import gelasioItalic from '@expo-google-fonts/gelasio/400Regular_Italic/Gelasio_400Regular_Italic.ttf';
import gelasioBold from '@expo-google-fonts/gelasio/700Bold/Gelasio_700Bold.ttf';
import gelasioBoldItalic from '@expo-google-fonts/gelasio/700Bold_Italic/Gelasio_700Bold_Italic.ttf';
import { A4_PAGE_WIDTH_PX } from './pageFit';

const PDF_FONT = 'Gelasio';
const FONT_FILES = {
  normal: gelasioRegular,
  italic: gelasioItalic,
  bold: gelasioBold,
  bolditalic: gelasioBoldItalic,
};

const A4_WIDTH_PT = 595.28;
const PT_PER_PX = A4_WIDTH_PT / A4_PAGE_WIDTH_PX;
const RASTER_SCALE = 6; // Resolution of icons and of characters the PDF font does not have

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

/** Fetches a font file as the binary string jsPDF expects. */
async function fetchFont(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Could not load the PDF font (HTTP ${response.status}).`);

  const bytes = new Uint8Array(await response.arrayBuffer());
  let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return binary;
}

async function createDocument(fullName) {
  const [{ jsPDF }, ...fonts] = await Promise.all([
    import('jspdf'),
    ...Object.entries(FONT_FILES).map(async ([style, url]) => ({ style, data: await fetchFont(url) })),
  ]);

  const doc = new jsPDF({ unit: 'pt', format: 'a4', orientation: 'portrait', compress: true });
  fonts.forEach(({ style, data }) => {
    const file = `${PDF_FONT}-${style}.ttf`;
    doc.addFileToVFS(file, data);
    doc.addFont(file, PDF_FONT, style);
  });

  const name = typeof fullName === 'string' ? fullName.trim() : '';
  doc.setProperties({ title: name ? `${name} - Resume` : 'Resume', author: name, creator: 'ResumeCraft' });
  return doc;
}

function getPdfFontStyle(style) {
  const bold = Number(style.fontWeight) >= 600;
  const italic = style.fontStyle !== 'normal';
  if (bold) return italic ? 'bolditalic' : 'bold';
  return italic ? 'italic' : 'normal';
}

const getCssFont = (style) =>
  `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;

/** Parses a computed "rgb(r, g, b)" color into its three channels. */
const parseColor = (color) => (color.match(/[\d.]+/g) || [0, 0, 0]).slice(0, 3).map(Number);

const createCanvas = (width, height) => {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.ceil(width * RASTER_SCALE));
  canvas.height = Math.max(1, Math.ceil(height * RASTER_SCALE));
  const ctx = canvas.getContext('2d');
  ctx.scale(RASTER_SCALE, RASTER_SCALE);
  return { canvas, ctx };
};

/** Returns a function that tells whether the embedded font can draw a character. */
function createGlyphChecker(doc) {
  const cache = new Map();
  return (char, fontStyle) => {
    if (/\s/.test(char)) return true;
    const key = fontStyle + char;
    if (!cache.has(key)) {
      const { metadata } = doc.getFont(PDF_FONT, fontStyle);
      // jsPDF cannot encode characters above U+FFFF, such as emoji
      cache.set(key, char.length === 1 && metadata.characterToGlyph(char.charCodeAt(0)) > 0);
    }
    return cache.get(key);
  };
}

/**
 * Splits the text of a page into runs: neighbouring characters on one line that share a style.
 * Runs are returned in reading order.
 */
function collectTextRuns(pageEl, scale, hasGlyph) {
  const runs = [];
  const range = document.createRange();
  const walker = document.createTreeWalker(pageEl, NodeFilter.SHOW_TEXT);
  let run = null;

  while (walker.nextNode()) {
    const node = walker.currentNode;
    const element = node.parentElement;
    const style = getComputedStyle(element);
    const fontStyle = getPdfFontStyle(style);
    const cssFont = getCssFont(style);
    const styleKey = `${cssFont}|${style.color}`;
    let offset = 0;

    for (const sourceChar of node.data) {
      range.setStart(node, offset);
      offset += sourceChar.length;
      range.setEnd(node, offset);

      const isSpace = /\s/.test(sourceChar);
      const rect = range.getClientRects()[0];
      if (!rect || rect.width === 0) {
        // Collapsed whitespace is not drawn, but combining marks belong to the previous character
        if (!isSpace && run) {
          run.text += sourceChar;
          run.supported = run.supported && hasGlyph(sourceChar, fontStyle);
        }
        continue;
      }

      let char = isSpace ? ' ' : sourceChar;
      if (style.textTransform === 'uppercase') char = char.toUpperCase();

      const supported = isSpace && run ? run.supported : hasGlyph(char, fontStyle);
      const continuesRun =
        run &&
        run.styleKey === styleKey &&
        run.supported === supported &&
        Math.abs(run.top - rect.top) < 1 &&
        // Unsupported text may run right to left, so only its line has to match
        (!supported || Math.abs(run.right - rect.left) < 1);

      if (continuesRun) {
        run.text += char;
        run.left = Math.min(run.left, rect.left);
        run.right = Math.max(run.right, rect.right);
      } else {
        run = {
          text: char,
          left: rect.left,
          right: rect.right,
          top: rect.top,
          height: rect.height,
          fontSize: parseFloat(style.fontSize) * scale,
          scale,
          color: style.color,
          fontStyle,
          cssFont,
          styleKey,
          supported,
          listItem: element.closest('li'),
        };
        runs.push(run);
      }
    }
  }

  return runs.filter((r) => r.text.trim());
}

/** Measures where the baseline sits inside a line of text, as a fraction of its height. */
function createBaselineMeasurer() {
  const ctx = document.createElement('canvas').getContext('2d');
  const cache = new Map();
  return (cssFont) => {
    if (!cache.has(cssFont)) {
      ctx.font = cssFont;
      const { fontBoundingBoxAscent: ascent, fontBoundingBoxDescent: descent } = ctx.measureText('x');
      cache.set(cssFont, ascent / (ascent + descent) || 0.8);
    }
    return cache.get(cssFont);
  };
}

/** Draws characters the PDF font does not have (for example Hindi or emoji) as a small image. */
function drawRasterRun(doc, run, x, y, baseline) {
  // Marks above, below or beside the letters can reach outside the measured text box
  const pad = run.height / 2;
  const textWidth = run.right - run.left;
  const width = textWidth + pad * 2;
  const height = run.height + pad * 2;

  const { canvas, ctx } = createCanvas(width, height);
  ctx.translate(pad, pad + baseline);
  ctx.scale(run.scale, run.scale); // The CSS font is the size before "Fit to 1 Page" scaling
  ctx.font = run.cssFont;
  ctx.fillStyle = run.color;
  ctx.fillText(run.text.trimEnd(), 0, 0, textWidth / run.scale);
  doc.addImage(
    canvas,
    'PNG',
    (x - pad) * PT_PER_PX,
    (y - pad) * PT_PER_PX,
    width * PT_PER_PX,
    height * PT_PER_PX
  );
}

function drawTextRun(doc, run, x, baselineY) {
  // Stretch or tighten letter spacing slightly so the line ends exactly where the browser ended it
  const targetWidth = (run.right - run.left) * PT_PER_PX;
  const gaps = [...run.text].length - 1;
  const charSpace = gaps > 0 ? (targetWidth - doc.getTextWidth(run.text)) / gaps : 0;
  doc.text(run.text, x * PT_PER_PX, baselineY * PT_PER_PX, { charSpace });
}

function drawBullet(doc, run, origin, baselineY) {
  // Matches where browsers place the marker of a "list-style: disc" item
  const centerX = run.listItem.getBoundingClientRect().left - origin.left - run.fontSize * 1.15;
  const width = doc.getTextWidth('•');
  doc.text('•', centerX * PT_PER_PX - width / 2, baselineY * PT_PER_PX, { charSpace: 0 });
}

/** Draws the text of a page. Returns whether any of it was left out because the page is full. */
function drawText(doc, pageEl, origin, hasGlyph, getBaselineRatio) {
  const markedItems = new Set();
  let isCutOff = false;

  collectTextRuns(pageEl, origin.scale, hasGlyph).forEach((run) => {
    const x = run.left - origin.left;
    const y = run.top - origin.top;
    if (run.top + run.height > origin.bottom) {
      isCutOff = true;
      return;
    }

    const baseline = run.height * getBaselineRatio(run.cssFont);
    doc.setFont(PDF_FONT, run.fontStyle);
    doc.setFontSize(run.fontSize * PT_PER_PX);
    doc.setTextColor(...parseColor(run.color));

    if (run.listItem && !markedItems.has(run.listItem)) {
      markedItems.add(run.listItem);
      drawBullet(doc, run, origin, y + baseline);
    }

    if (run.supported) drawTextRun(doc, run, x, y + baseline);
    else drawRasterRun(doc, run, x, y, baseline);
  });

  return isCutOff;
}

/** Draws the horizontal rules under section headings. */
function drawRules(doc, pageEl, origin) {
  pageEl.querySelectorAll('*').forEach((el) => {
    const style = getComputedStyle(el);
    const thickness = parseFloat(style.borderBottomWidth) * origin.scale;
    if (!thickness || style.borderBottomStyle === 'none') return;

    const rect = el.getBoundingClientRect();
    if (rect.bottom > origin.bottom) return;
    doc.setFillColor(...parseColor(style.borderBottomColor));
    doc.rect(
      (rect.left - origin.left) * PT_PER_PX,
      (rect.bottom - origin.top - thickness) * PT_PER_PX,
      rect.width * PT_PER_PX,
      thickness * PT_PER_PX,
      'F'
    );
  });
}

async function drawIcons(doc, pageEl, origin) {
  for (const svg of pageEl.querySelectorAll('svg')) {
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) continue;

    const copy = svg.cloneNode(true);
    copy.setAttribute('width', rect.width * RASTER_SCALE);
    copy.setAttribute('height', rect.height * RASTER_SCALE);
    copy.style.color = getComputedStyle(svg).color;

    const image = new Image();
    image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(copy))}`;
    await image.decode();

    const { canvas, ctx } = createCanvas(rect.width, rect.height);
    ctx.drawImage(image, 0, 0, rect.width, rect.height);
    doc.addImage(
      canvas,
      'PNG',
      (rect.left - origin.left) * PT_PER_PX,
      (rect.top - origin.top) * PT_PER_PX,
      rect.width * PT_PER_PX,
      rect.height * PT_PER_PX
    );
  }
}

function addLinks(doc, pageEl, origin) {
  pageEl.querySelectorAll('a[href]').forEach((anchor) => {
    [...anchor.getClientRects()].forEach((rect) => {
      if (rect.bottom > origin.bottom) return;
      doc.link(
        (rect.left - origin.left) * PT_PER_PX,
        (rect.top - origin.top) * PT_PER_PX,
        rect.width * PT_PER_PX,
        rect.height * PT_PER_PX,
        { url: anchor.href }
      );
    });
  });
}

/**
 * Returns the top-left corner of a page, the bottom of its content area and the scale "Fit to 1 Page"
 * applied to its content. Like the preview, the PDF leaves out content that does not fit above the
 * bottom margin.
 */
function getPageOrigin(pageEl) {
  const { left, top, bottom } = pageEl.getBoundingClientRect();
  return {
    left,
    top,
    bottom: bottom - parseFloat(getComputedStyle(pageEl).paddingBottom) + 1,
    scale: Number(pageEl.querySelector('[data-content-scale]')?.dataset.contentScale) || 1,
  };
}

/**
 * Copies the preview pages into an off-screen container at their true size, so preview zoom and
 * screen size do not affect the PDF. Preview-only labels and footers are left out.
 */
function createSandbox(source) {
  const sandbox = document.createElement('div');
  sandbox.id = 'pdf-export-sandbox';
  sandbox.setAttribute('aria-hidden', 'true');
  Object.assign(sandbox.style, {
    position: 'fixed',
    left: '-9999px',
    top: '0',
    width: `${A4_PAGE_WIDTH_PX}px`,
    fontFamily: source.style.fontFamily,
  });

  const pages = [...source.querySelectorAll('.resume-page')].map((page) => {
    const copy = page.cloneNode(true);
    copy.querySelectorAll('[data-preview-only="true"]').forEach((el) => el.remove());
    copy.style.border = 'none';
    sandbox.appendChild(copy);
    return copy;
  });

  return { sandbox, pages };
}

/**
 * Exports the resume preview as an A4 PDF with selectable text and clickable links.
 *
 * @param {string} sourceElementId - ID of the resume canvas container (default: 'resume-preview-canvas')
 * @param {string} fullName - Full name for filename generation
 * @returns {Promise<{ success: boolean, filename: string, effectivePages: number, isCutOff: boolean }>}
 */
export async function exportResumeToPdf(sourceElementId = 'resume-preview-canvas', fullName = '') {
  const source = document.getElementById(sourceElementId);
  if (!source) {
    throw new Error(`Resume preview canvas element #${sourceElementId} was not found.`);
  }

  const filename = generateResumeFilename(fullName);
  const { sandbox, pages } = createSandbox(source);
  if (pages.length === 0) {
    throw new Error('The resume preview has no pages to export.');
  }

  document.body.appendChild(sandbox);

  try {
    const doc = await createDocument(fullName);
    const hasGlyph = createGlyphChecker(doc);
    const getBaselineRatio = createBaselineMeasurer();
    let isCutOff = false;

    for (const [index, pageEl] of pages.entries()) {
      if (index > 0) doc.addPage('a4', 'portrait');
      const origin = getPageOrigin(pageEl);

      drawRules(doc, pageEl, origin);
      await drawIcons(doc, pageEl, origin);
      isCutOff = drawText(doc, pageEl, origin, hasGlyph, getBaselineRatio) || isCutOff;
      addLinks(doc, pageEl, origin);
    }

    await doc.save(filename, { returnPromise: true });

    return { success: true, filename, effectivePages: pages.length, isCutOff };
  } catch (error) {
    console.error('PDF generation failed:', error);
    throw error;
  } finally {
    sandbox.remove();
  }
}
