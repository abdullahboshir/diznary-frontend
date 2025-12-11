
import { useState, useEffect } from 'react';

interface GeoLocation {
    countryCode: string; // 'BD' or 'US' etc
    currency: 'BDT' | 'USD';
    symbol: '৳' | '$';
    isLoading: boolean;
}

export const useGeoLocation = () => {
    const [geo, setGeo] = useState<GeoLocation>({
        countryCode: 'BD', // Default to BD for now
        currency: 'BDT',
        symbol: '৳',
        isLoading: true,
    });

    useEffect(() => {
        const fetchGeo = async () => {
            try {
                // Use a free IP API or your own backend endpoint if available.
                // For client-side simplicity, using ipapi.co
                const res = await fetch('https://ipapi.co/json/');
                const data = await res.json();

                const country = data.country_code; // 'BD', 'US', etc.
                const isBD = country === 'BD';

                setGeo({
                    countryCode: country,
                    currency: isBD ? 'BDT' : 'USD',
                    symbol: isBD ? '৳' : '$',
                    isLoading: false,
                });
            } catch (error) {
                console.error('Geo detection failed:', error);
                // Fallback to BD or US based on preference. 
                // Let's fallback to International (USD) if check fails, or BD if local dev.
                setGeo({
                    countryCode: 'US',
                    currency: 'USD',
                    symbol: '$',
                    isLoading: false,
                });
            }
        };

        fetchGeo();
    }, []);

    return geo;
};
