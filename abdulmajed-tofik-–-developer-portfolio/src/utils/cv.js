import { portfolioConfig } from '../data/portfolioConfig.js';

let cachedCheckUrl = null;
let cachedCheckResult = null;

export async function verifyCvPdfAvailable(pdfUrl = portfolioConfig.cv.pdfUrl) {
  const cleanUrl = typeof pdfUrl === 'string' ? pdfUrl.trim() : '';
  if (!cleanUrl) {
    return false;
  }

  if (cachedCheckUrl === cleanUrl && typeof cachedCheckResult === 'boolean') {
    return cachedCheckResult;
  }

  try {
    const response = await fetch(cleanUrl, { method: 'HEAD' });
    const contentType = (response.headers.get('content-type') || '').toLowerCase();
    const isValidPdf =
      response.ok &&
      (contentType.includes('application/pdf') ||
        contentType.includes('application/octet-stream'));
    cachedCheckUrl = cleanUrl;
    cachedCheckResult = isValidPdf;
    return isValidPdf;
  } catch {
    return false;
  }
}

export async function openOrDownloadCv(onOpenCv) {
  const hasValidFile = await verifyCvPdfAvailable(portfolioConfig.cv.pdfUrl);
  if (hasValidFile) {
    const link = document.createElement('a');
    link.href = portfolioConfig.cv.pdfUrl.trim();
    link.download = portfolioConfig.cv.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  }
  if (onOpenCv) {
    onOpenCv();
  }
  return false;
}
