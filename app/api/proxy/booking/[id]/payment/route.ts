import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  'https://uklbewisata-production.up.railway.app';

// PUT /api/proxy/booking/[id]/payment
// Forward multipart/form-data ke Railway dari server-side (no CORS)
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    // Ambil FormData dari request browser
    const formData = await req.formData();

    // Forward ke Railway — server-side tidak kena CORS
    const backendRes = await fetch(`${BACKEND_URL}/booking/${id}/payment`, {
      method: 'PUT',
      body: formData,
      // Jangan set Content-Type — biarkan fetch set boundary otomatis
    });

    const contentType = backendRes.headers.get('content-type') || '';
    const body = contentType.includes('application/json')
      ? await backendRes.json()
      : await backendRes.text();

    if (!backendRes.ok) {
      return NextResponse.json(
        { message: typeof body === 'string' ? body : body?.message || 'Upload gagal' },
        { status: backendRes.status }
      );
    }

    return NextResponse.json(body, { status: 200 });
  } catch (err: any) {
    console.error('[proxy/booking/payment] Error:', err);
    return NextResponse.json(
      { message: err?.message || 'Internal server error' },
      { status: 500 }
    );
  }
}