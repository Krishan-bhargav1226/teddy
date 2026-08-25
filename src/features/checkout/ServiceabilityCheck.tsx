import React from 'react';
import { AlertTriangle, Truck, Info } from 'lucide-react';
import type { Address } from '../../types';

export interface ServiceabilityCheckProps {
  address: Address | null;
}

export const ServiceabilityCheck: React.FC<ServiceabilityCheckProps> = ({ address }) => {
  return (
    <div className="space-y-4 animate-slide-up">
      {/* Serviceability Fail Warning Banner */}
      <div className="p-5 bg-amber-50 border-2 border-amber-300 rounded-3xl shadow-sm space-y-3">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-2xl bg-amber-100 text-amber-800 shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-heading font-bold text-amber-950">
              Standard Direct Serviceability Check Status
            </h3>
            {/* EXACT REQUIRED MESSAGE FROM SPEC */}
            <p className="text-xs font-semibold text-amber-900 leading-relaxed bg-amber-100/80 p-2.5 rounded-xl border border-amber-200">
              "Delivery not possible in this area due to courier company restrictions"
            </p>
          </div>
        </div>

        <div className="text-xs text-amber-900/90 pl-11 space-y-1 leading-relaxed">
          <p>
            Standard seller direct dispatch is currently unavailable for pincode <strong>{address?.pincode || 'entered location'}</strong> ({address?.city}, {address?.state}).
          </p>
          <div className="flex items-center gap-1.5 text-honey-700 font-semibold pt-1">
            <Truck className="w-4 h-4" />
            <span>Good news! Alternative third-party courier partner options are available below:</span>
          </div>
        </div>
      </div>

      {/* TODO Developer Notice Comment Placeholder */}
      {/* 
        TODO: Replace with real pincode/courier API later.
        Current implementation is a mock UI placeholder returning false to demo the fallback 
        Courier Selector workflow seamlessly.
      */}
      <div className="text-[11px] text-chocolate-500 bg-cream-50 p-2.5 rounded-xl border border-blush-200/80 flex items-center gap-2">
        <Info className="w-4 h-4 text-honey-600 shrink-0" />
        <span>
          <strong>Demo Notice:</strong> This serviceability alert is a mock UI placeholder. Select any courier partner below to complete your checkout flow.
        </span>
      </div>
    </div>
  );
};
