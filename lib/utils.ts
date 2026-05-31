const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://uklbewisata-production.up.railway.app';

/**
 * Converts a backend image value (filename or full URL) into a full accessible URL.
 * Backend stores only the filename (e.g. "1779871985607.webp"), served at /upload/<filename>
 */
export function getImageUrl(image: string | null | undefined): string | null {
  if (!image) return null;
  // Already a full URL
  if (image.startsWith('http://') || image.startsWith('https://')) return image;
  // Relative path already starts with /
  if (image.startsWith('/')) return `${BASE_URL}${image}`;
  // Just a filename — backend serves at /upload/<filename>
  return `${BASE_URL}/upload/${image}`;
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}