import type { VercelRequest, VercelResponse } from '@vercel/node';
import * as geoip from 'geoip-lite';

export default function handler(req: VercelRequest, res: VercelResponse): void {
  const ip = (req.query.ip as string) ?? '';

  if (!ip || ip === '0.0.0.0' || ip.startsWith('10.') || ip.startsWith('127.') || ip.startsWith('192.168.')) {
    res.status(400).json({ error: 'Invalid or private IP address' });
    return;
  }

  const geo = geoip.lookup(ip);

  if (!geo) {
    res.json({
      countryCode: null,
      country: 'Unknown',
      city: null,
      regionName: null,
    });
    return;
  }

  res.json({
    countryCode: geo.country,
    country: geo.country,
    city: geo.city,
    regionName: geo.region,
  });
}