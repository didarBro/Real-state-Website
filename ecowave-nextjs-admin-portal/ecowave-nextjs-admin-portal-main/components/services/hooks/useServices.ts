import { useState, useCallback } from 'react';
import { getData } from '@/services/userService';
import { Service } from '../types';

export const useServices = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [isFetchingServices, setIsFetchingServices] = useState(false);

  const fetchServices = useCallback(async () => {
    setIsFetchingServices(true);
    try {
      console.log("📥 Fetching services...");
      const response = await getData("/services") as { data?: Service[] | unknown } | Service[];
      console.log("📦 Services response:", response);
      
      // Handle response format: { data: [...] }
      if (response && typeof response === 'object' && 'data' in response && Array.isArray(response.data)) {
        setServices(response.data as Service[]);
        console.log("✅ Loaded services:", response.data.length);
      } else if (Array.isArray(response)) {
        // Fallback if response is directly an array
        setServices(response as Service[]);
        console.log("✅ Loaded services:", response.length);
      } else {
        console.warn("⚠️ Unexpected response format:", response);
        setServices([]);
      }
    } catch (error) {
      console.error("Error fetching services:", error);
      setServices([]);
      throw error;
    } finally {
      setIsFetchingServices(false);
    }
  }, []);

  return {
    services,
    isFetchingServices,
    fetchServices,
    setServices,
  };
};

