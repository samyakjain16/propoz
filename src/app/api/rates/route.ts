import { NextResponse } from 'next/server';

// Simulated RBA Cash Rate and common mortgage rates
// In a real application, this would fetch from a reliable financial data provider (e.g., Bloomberg, RBA directly if they offer an API, or a specialized aggregator).
const MOCK_RATES = {
  rbaCashRate: 4.35, // Example 2026 rate
  averageVariableRate: 6.24,
  averageFixedRate: 5.99,
  lastUpdated: new Date().toISOString(),
};

export async function GET() {
  try {
    // Return the mocked rates with appropriate cache headers
    return NextResponse.json(MOCK_RATES, {
      status: 200,
      headers: {
        // Cache aggressively for 1 hour (3600 seconds)
        // Stale-while-revalidate for 24 hours (86400 seconds)
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    });
  } catch (error) {
    console.error('Failed to fetch rates:', error);
    return NextResponse.json(
      { error: 'Failed to fetch current interest rates' },
      { status: 500 }
    );
  }
}
