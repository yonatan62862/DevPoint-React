import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

export interface CampaignParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  ref?: string;
  source?: string;
}

const CAMPAIGN_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'ref',
  'source',
] as const;

/** Read campaign / UTM params from the URL for tracking (e.g. ?utm_source=facebook&utm_campaign=winter) */
export function useCampaignParams(): CampaignParams {
  const [searchParams] = useSearchParams();
  return useMemo(() => {
    const params: CampaignParams = {};
    for (const key of CAMPAIGN_KEYS) {
      const value = searchParams.get(key);
      if (value) (params as Record<string, string>)[key] = value;
    }
    return params;
  }, [searchParams]);
}
