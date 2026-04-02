import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export interface RatesData {
  rbaCashRate: number;
  averageVariableRate: number;
  averageFixedRate: number;
  lastUpdated: string;
}

export function useRates() {
  const { data, error, isLoading } = useSWR<RatesData>('/api/rates', fetcher, {
    revalidateOnFocus: false,     // Avoid fetching if the user leaves and returns to the tab.
    dedupingInterval: 3600000,    // Only fetch once an hour per client.
  });

  return {
    rates: data,
    isLoading,
    isError: error,
  };
}
