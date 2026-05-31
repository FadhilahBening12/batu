import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = 'https://uklbewisata-production.up.railway.app';

async function proxyRequest(req: NextRequest, resolvedParams: { path: string[] }) {
  const path = resolvedParams.path.join('/');
  const url = new URL(req.url);
  const backendUrl = `${BACKEND_URL}/${path}${url.search}`;

  const headers: Record<string, string> = {
    'Accept': 'application/json',
  };

  // Forward Authorization header if present
  const auth = req.headers.get('authorization');
  if (auth) headers['Authorization'] = auth;

  // Forward Content-Type if not multipart (let fetch set boundary for multipart)
  const contentType = req.headers.get('content-type');
  if (contentType && !contentType.includes('multipart/form-data')) {
    headers['Content-Type'] = contentType;
  }

  let body: BodyInit | null = null;
  if (!['GET', 'HEAD'].includes(req.method)) {
    if (contentType?.includes('multipart/form-data')) {
      body = await req.formData();
    } else {
      body = await req.text();
    }
  }

  try {
    const backendRes = await fetch(backendUrl, {
      method: req.method,
      headers,
      body,
    });

    const responseContentType = backendRes.headers.get('content-type') || 'application/json';
    let data: BodyInit;

    if (responseContentType.includes('application/json')) {
      data = await backendRes.text();
    } else {
      data = await backendRes.arrayBuffer() as unknown as BodyInit;
    }

    return new NextResponse(data, {
      status: backendRes.status,
      headers: {
        'Content-Type': responseContentType,
        'Access-Control-Allow-Origin': '*',
      },
    });
  } catch (error) {
    console.error('[Proxy Error]', error);
    return NextResponse.json({ message: 'Proxy request failed' }, { status: 500 });
  }
}

export async function GET(req: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  return proxyRequest(req, await params);
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  return proxyRequest(req, await params);
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  return proxyRequest(req, await params);
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  return proxyRequest(req, await params);
}
