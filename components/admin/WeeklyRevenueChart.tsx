"use client";

import React, { useState } from "react";
import { WEEKLY_REVENUE } from "@/lib/adminStore";
import { formatRupiah } from "@/lib/cars";

export function WeeklyRevenueChart() {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const width = 520;
  const height = 220;
  const padLeft = 46;
  const padRight = 18;
  const padTop = 20;
  const padBottom = 34;

  const maxVal = 7000000;
  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;

  const points = WEEKLY_REVENUE.map((d, idx) => {
    const x = padLeft + (idx / (WEEKLY_REVENUE.length - 1)) * chartW;
    const y = padTop + chartH - (d.amount / maxVal) * chartH;
    return { ...d, x, y };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");

  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(
    padTop + chartH
  ).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padTop + chartH).toFixed(1)} Z`;

  const yTicks = [0, 2000000, 4000000, 6000000];

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-56 w-full overflow-visible"
        role="img"
        aria-label="Grafik Pendapatan Mingguan"
      >
        <defs>
          <linearGradient id="revAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B6EE8" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#3B6EE8" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Grid lines & Y Labels */}
        {yTicks.map((tick) => {
          const y = padTop + chartH - (tick / maxVal) * chartH;
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                x2={width - padRight}
                y1={y}
                y2={y}
                stroke="#E2E8F0"
                strokeDasharray="3 3"
              />
              <text
                x={padLeft - 8}
                y={y + 4}
                textAnchor="end"
                className="fill-slate-400 text-[11px] font-medium"
              >
                {tick === 0 ? "0" : `${tick / 1000000}jt`}
              </text>
            </g>
          );
        })}

        {/* Area Fill */}
        <path d={areaPath} fill="url(#revAreaGrad)" />

        {/* Line */}
        <path
          d={linePath}
          fill="none"
          stroke="#1D4ED8"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Data Points + X Labels */}
        {points.map((pt, idx) => (
          <g
            key={pt.day}
            className="cursor-pointer"
            onMouseEnter={() => setHoverIdx(idx)}
            onMouseLeave={() => setHoverIdx(null)}
          >
            <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />
            <circle
              cx={pt.x}
              cy={pt.y}
              r={hoverIdx === idx ? 5.5 : 3.8}
              fill={hoverIdx === idx ? "#1456A8" : "#1D4ED8"}
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            <text
              x={pt.x}
              y={height - 8}
              textAnchor="middle"
              className={`text-[11px] font-semibold ${
                hoverIdx === idx ? "fill-[#1456A8]" : "fill-slate-500"
              }`}
            >
              {pt.day}
            </text>
          </g>
        ))}

        {/* Tooltip */}
        {hoverIdx !== null && (
          <g
            transform={`translate(${Math.min(
              Math.max(points[hoverIdx].x - 52, padLeft),
              width - 115
            )}, ${Math.max(points[hoverIdx].y - 38, 0)})`}
          >
            <rect
              width="106"
              height="26"
              rx="6"
              fill="#0F2647"
              opacity="0.95"
            />
            <text
              x="53"
              y="17"
              textAnchor="middle"
              className="fill-white text-[11px] font-bold"
            >
              {points[hoverIdx].day}: {formatRupiah(points[hoverIdx].amount)}
            </text>
          </g>
        )}
      </svg>

      <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
        <span className="text-slate-500">
          Total minggu ini &bull;{" "}
          <strong className="text-[#0F2647]">Rp 28.6jt</strong>
        </span>
        <span className="font-bold text-emerald-600">+15.3%</span>
      </div>
    </div>
  );
}
