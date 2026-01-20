import React from 'react';
import { BarChart3 } from 'lucide-react';
import { ServiceFormData, Service, ServiceStats } from '../types';
import { THEME_COLOR } from '@/lib/constants';

interface StatsSectionProps {
  formData: ServiceFormData | Service;
  onNestedChange: (category: string, field: string, value: string | number) => void;
}

export const StatsSection: React.FC<StatsSectionProps> = ({
  formData,
  onNestedChange,
}) => {
  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-2xl border border-gray-200 mb-8 animate-in fade-in zoom-in duration-300">
      <h3
        className="text-2xl font-bold mb-8 border-b pb-2 flex items-center gap-2"
        style={{ color: THEME_COLOR }}
      >
        <BarChart3 className="w-6 h-6" /> Statistics
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {["interiorProjects", "designAwards", "clientSatisfaction"].map(
          (statKey) => (
            <div key={statKey} className="space-y-6">
              <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest border-l-4 border-green-500 pl-2">
                {statKey.replace(/([A-Z])/g, " $1")}
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <input
                    type="number"
                    min={statKey === 'clientSatisfaction' ? "0" : "0"}
                    max={statKey === 'clientSatisfaction' ? "100" : undefined}
                    value={
                      statKey === 'clientSatisfaction' 
                        ? (formData.stats.clientSatisfaction.percentage || 0)
                        : (formData.stats[statKey as 'interiorProjects' | 'designAwards'].count || 0)
                    }
                    onChange={(e) =>
                      onNestedChange(
                        statKey,
                        statKey === "clientSatisfaction"
                          ? "percentage"
                          : "count",
                        e.target.value
                      )
                    }
                    className={`block py-2.5 px-0 w-full text-sm bg-transparent border-0 border-b-2 appearance-none focus:outline-none peer ${
                      (statKey === 'clientSatisfaction' && 
                       (formData.stats.clientSatisfaction.percentage < 0 || formData.stats.clientSatisfaction.percentage > 100)) ||
                      (statKey !== 'clientSatisfaction' && 
                       (formData.stats[statKey as 'interiorProjects' | 'designAwards'].count < 0))
                        ? "border-red-300 focus:border-red-500"
                        : "border-gray-300 focus:border-green-500"
                    }`}
                    placeholder=" "
                  />
                  <label className="absolute text-[10px] text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 origin-[0]">
                    VALUE
                  </label>
                </div>
                <div className="relative">
                  <input
                    type="text"
                    value={formData.stats[statKey as keyof ServiceStats].suffix || ''}
                    onChange={(e) =>
                      onNestedChange(statKey, "suffix", e.target.value)
                    }
                    className="block py-2.5 px-0 w-full text-sm bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:border-green-500 peer"
                    placeholder=" "
                  />
                  <label className="absolute text-[10px] text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 origin-[0]">
                    SYMBOL
                  </label>
                </div>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
};

