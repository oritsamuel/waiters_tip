import { NextResponse } from 'next/server';
import { setAuthCookie } from '@/lib/auth';
import { HULUBEJE_AUTH_URL, HULUBEJE_API_KEY } from '@/lib/config';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const rawPhone = (body.phoneNumber ?? body.phone ?? body.username ?? body.code ?? '').toString().trim();
    const password = (body.password ?? '').toString().trim();

    if (!rawPhone || !password) {
      return NextResponse.json({ error: 'Phone number and password are required.' }, { status: 400 });
    }

    const authResponse = await fetch(HULUBEJE_AUTH_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': HULUBEJE_API_KEY,
      },
      body: JSON.stringify({
        code: rawPhone,
        password,
      }),
    });
    const lastResponseStatus = authResponse.status;
    const lastPayload = await authResponse.json().catch(() => null);

    const authSucceeded = lastPayload?.isSuccessful === true || lastPayload?.success === true;
    if (!authSucceeded) {
      const message = Array.isArray(lastPayload?.errorMessages)
        ? lastPayload.errorMessages[0]
        : lastPayload?.message || 'Incorrect phone number or password.';

      return NextResponse.json({ error: message }, { status: lastResponseStatus === 200 ? 401 : lastResponseStatus || 401 });
    }

    const token = lastPayload?.data?.token || lastPayload?.token;
    if (!token) {
      return NextResponse.json({ error: 'Authentication succeeded but no token was returned.' }, { status: 500 });
    }

    const response = NextResponse.json({ success: true });
    setAuthCookie(response, token);
    return response;
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
