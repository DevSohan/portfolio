'use client';

import { useState } from 'react';

export type CertificateFilterBy = 'stack' | 'language';

export function useCertificateFilters() {
  const [filters, setFilters] = useState<{ filterBy: CertificateFilterBy; filterByValue: string }>({
    filterBy: 'stack',
    filterByValue: '',
  });
  return { filters, setFilters };
}
