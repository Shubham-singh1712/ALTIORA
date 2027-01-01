'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SectionHeading } from '@/components/ui/SectionHeading';

export default function RoiCalculator() {
  const [rooms, setRooms] = useState<number>(25);
  const [adr, setAdr] = useState<number>(6500);
  const [occupancy, setOccupancy] = useState<number>(70);
  const [otaShare, setOtaShare] = useState<number>(60);
  const [otaCommission, setOtaCommission] = useState<number>(20);

  const totalAnnualRooms = rooms * 365 * (occupancy / 100);
  const otaRooms = totalAnnualRooms * (otaShare / 100);
  const annualOtaRevenue = otaRooms * adr;
  const annualCommissionPaid = annualOtaRevenue * (otaCommission / 100);

  // Illustrative scenario: shifting 50% of OTA bookings to direct channels
  const directShiftSavings = Math.round(annualCommissionPaid * 0.5);
  const monthlySavings = Math.round(directShiftSavings / 12);

  return (
    <div id="roi-calculator" className="space-y-10">
      <div className="max-w-2xl space-y-4">
        <SectionLabel>Interactive Hospitality Estimator</SectionLabel>
        <SectionHeading as="h2" size="md" editorialAccent="Commission Recovery.">
          Estimate Your OTA
        </SectionHeading>
        <p className="text-sm leading-relaxed text-[#B8B3A8]">
          Model how much annual commission flows to third-party OTAs and how shifting a portion of bookings to direct channels impacts retained revenue.
        </p>
      </div>

      <div className="grid items-center gap-10 rounded-2xl border border-[#F1EEE8]/10 bg-[#101010] p-7 sm:p-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div>
            <label
              htmlFor="roi-rooms"
              className="mb-2 block text-xs uppercase tracking-wider text-[#B8B3A8]"
            >
              Number of Keys / Rooms:{' '}
              <span className="font-semibold text-[#C5A66A]">{rooms} Keys</span>
            </label>
            <input
              id="roi-rooms"
              type="range"
              min={5}
              max={150}
              step={1}
              value={rooms}
              onChange={(e) => setRooms(Number(e.target.value))}
              className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-[#F1EEE8]/15 accent-[#C5A66A]"
            />
          </div>

          <div>
            <label
              htmlFor="roi-adr"
              className="mb-2 block text-xs uppercase tracking-wider text-[#B8B3A8]"
            >
              Average Room Rate (ADR):{' '}
              <span className="font-semibold text-[#C5A66A]">
                ₹{adr.toLocaleString('en-IN')}/night
              </span>
            </label>
            <input
              id="roi-adr"
              type="range"
              min={2500}
              max={35000}
              step={500}
              value={adr}
              onChange={(e) => setAdr(Number(e.target.value))}
              className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-[#F1EEE8]/15 accent-[#C5A66A]"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor="roi-occupancy"
                className="mb-2 block text-xs uppercase tracking-wider text-[#B8B3A8]"
              >
                Avg Occupancy:{' '}
                <span className="font-semibold text-[#C5A66A]">{occupancy}%</span>
              </label>
              <input
                id="roi-occupancy"
                type="range"
                min={30}
                max={95}
                step={5}
                value={occupancy}
                onChange={(e) => setOccupancy(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-[#F1EEE8]/15 accent-[#C5A66A]"
              />
            </div>

            <div>
              <label
                htmlFor="roi-ota-share"
                className="mb-2 block text-xs uppercase tracking-wider text-[#B8B3A8]"
              >
                OTA Booking Share:{' '}
                <span className="font-semibold text-[#C5A66A]">{otaShare}%</span>
              </label>
              <input
                id="roi-ota-share"
                type="range"
                min={20}
                max={90}
                step={5}
                value={otaShare}
                onChange={(e) => setOtaShare(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-[#F1EEE8]/15 accent-[#C5A66A]"
              />
            </div>
          </div>

          <div>
            <span className="mb-2 block text-xs uppercase tracking-wider text-[#B8B3A8]">
              Typical OTA Commission Fee:{' '}
              <span className="font-semibold text-[#C5A66A]">{otaCommission}%</span>
            </span>
            <div className="grid grid-cols-4 gap-2">
              {[15, 18, 20, 25].map((rate) => (
                <button
                  key={rate}
                  type="button"
                  aria-pressed={otaCommission === rate}
                  onClick={() => setOtaCommission(rate)}
                  className={`rounded-lg border py-2 text-xs transition-colors ${
                    otaCommission === rate
                      ? 'border-[#C5A66A] bg-[#C5A66A]/15 text-[#F1EEE8]'
                      : 'border-[#F1EEE8]/10 bg-[#080808] text-[#B8B3A8] hover:border-[#F1EEE8]/30'
                  }`}
                >
                  {rate}%
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between space-y-6 rounded-xl border border-[#C5A66A]/30 bg-[#080808] p-7 lg:col-span-5">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C5A66A]/30 bg-[#C5A66A]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#C5A66A]">
              <Sparkles size={12} aria-hidden="true" />
              Illustrative Projection
            </div>

            <div>
              <span className="mb-1 block text-xs uppercase tracking-widest text-[#8A857C]">
                Estimated Annual OTA Commission Outflow
              </span>
              <div className="text-2xl font-medium text-[#F1EEE8]">
                ₹{Math.round(annualCommissionPaid).toLocaleString('en-IN')}
              </div>
            </div>

            <div className="border-t border-[#F1EEE8]/10 pt-4">
              <span className="mb-1 block text-xs font-semibold uppercase tracking-widest text-[#B8B3A8]">
                Illustrative Annual Retention (50% Direct Shift)
              </span>
              <div className="font-[family-name:var(--v2-font-editorial)] text-4xl text-[#C5A66A]">
                ₹{directShiftSavings.toLocaleString('en-IN')}
              </div>
              <span className="mt-1 block text-[11px] text-[#8A857C]">
                Approx. ₹{monthlySavings.toLocaleString('en-IN')} / month retained commission
              </span>
            </div>
          </div>

          <Link
            href="/contact"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C5A66A] py-3.5 text-xs font-semibold uppercase tracking-widest text-[#080808] transition-colors hover:bg-[#DFC793]"
          >
            <span>Request Custom Scoping</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
