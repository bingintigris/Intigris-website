/* AI implementations page (/ai-implementations, Bing 2026-12-08).
   TEMP: three full-page variations to pick sections from: ?v=1 'Agent at work' (default),
   ?v=2 'Blueprint', ?v=3 'Control room'. Compare page: /compare-implementations.html */
import React, { useEffect, useState } from 'react';
import { ImplV1 } from './ImplV1.jsx';
import { ImplV2 } from './ImplV2.jsx';
import { ImplV3 } from './ImplV3.jsx';

export function SiteAIImplementationsPage({ onCta }) {
  const [v, setV] = useState(1);
  useEffect(() => { const n = +new URLSearchParams(location.search).get('v'); if (n >= 1 && n <= 3) setV(n); }, []);
  const V = [ImplV1, ImplV2, ImplV3][v - 1];
  return <V key={v} onCta={onCta} />;
}
