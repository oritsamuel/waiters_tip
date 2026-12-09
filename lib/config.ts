export const HULUBEJE_AUTH_URL =
  process.env.HULUBEJE_AUTH_URL ||
  'http://196.191.244.136:8090/api/auth/login';

export const HULUBEJE_API_URL =
  process.env.HULUBEJE_API_URL ||
  'http://196.191.244.136:8090/api/waiter-tips';

export const HULUBEJE_PUBLIC_API_URL =
  process.env.HULUBEJE_PUBLIC_API_URL ||
  `${HULUBEJE_API_URL}/public`;

export const HULUBEJE_API_KEY =
  process.env.HULUBEJE_API_KEY ||
  '5D5EAFF4-D29A-485B-BDB9-785EF86FFFAE';

export const HULUBEJE_TIP_URL =
  process.env.HULUBEJE_TIP_URL ||
  'http://196.191.244.136:8090/api/waiter/tip';

