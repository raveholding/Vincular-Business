'use client';
import { useEffect } from 'react';
import { initHome } from './home-init';

export function Home({ html }: { html: string }) {
  useEffect(() => initHome(), []);
  return <div className="v3" dangerouslySetInnerHTML={{ __html: html }} />;
}
