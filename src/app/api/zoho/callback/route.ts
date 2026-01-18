// app/api/zoho/callback/route.ts
import { zohoCRM } from '@/lib/zoho';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {

  // In app/api/zoho/callback/route.ts - FIRST LINE of GET function:
if (process.env.NODE_ENV === 'development' && request.headers.get('host')?.includes('localhost')) {
  const responseL = await fetch('https://ai-qms-zeta.vercel.app/api/zoho/callback', {
    headers: request.headers,
    method: 'GET',
  });
  return NextResponse.json(await responseL.json());
}


  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');
  
  if (!code) {
    return NextResponse.json({ error: 'No code provided' }, { status: 400 });
  }

  const response = await fetch('https://accounts.zoho.com/oauth/v2/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code,
      client_id: process.env.ZOHO_CLIENT_ID!,
      client_secret: process.env.ZOHO_CLIENT_SECRET!,
      redirect_uri: process.env.ZOHO_REDIRECT_URI!,
      grant_type: 'authorization_code',
    }),
  });

  const tokens = await response.json();

  await zohoCRM.saveTokens(
    tokens.access_token,
    tokens.refresh_token,
    tokens.expires_in
    );
  
  // Store tokens securely (use a secure database/store)
  // For now, we'll return them (you should store them)
  return NextResponse.json({
    message: 'Authorization successful',
    tokens: {
      access_token: tokens.access_token,
      refresh_token: tokens.refresh_token,
      expires_in: tokens.expires_in,
    },
  });
}