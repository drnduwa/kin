// Shows which address-related headers this server receives, to check the kinshasaflow.online switch.
export const dynamic = 'force-dynamic';
export async function GET(req: Request) {
  const keys = ['host', 'x-forwarded-host', 'x-forwarded-proto', 'forwarded', 'x-original-host', 'x-fah-host'];
  const h: Record<string, string | null> = {};
  for (const k of keys) h[k] = req.headers.get(k);
  return Response.json({ url: req.url, headers: h, names: [...req.headers.keys()].filter(k => !/cookie|authorization/i.test(k)) });
}
