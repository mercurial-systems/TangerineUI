import React from "react";

const RIND =
  "M2.4 6.4C3.1 13.9 6.9 18.6 12 18.6S20.9 13.9 21.6 6.4C18.9 9 15.6 10.1 12 10.1S5.1 9 2.4 6.4Z";
const PITH = "M5.1 10.3C6.3 14.4 8.7 16.5 12 16.5S17.7 14.4 18.9 10.3";
const MEMBRANES =
  "M9.4 11.6C9.4 12.9 9.1 14 8.5 14.9M14.6 11.6C14.6 12.9 14.9 14 15.5 14.9";
// Solid flesh with two membrane slits, cut out by the even-odd rule.
const FLESH =
  "M5 10.1C6.2 14.4 8.6 16.6 12 16.6S17.8 14.4 19 10.1C16.8 11.2 14.5 11.7 12 11.7S7.2 11.2 5 10.1Z" +
  "M9.5 12.6C9.5 13.7 9.2 14.7 8.6 15.5C8.7 14.5 8.9 13.5 9.5 12.6Z" +
  "M14.5 12.6C14.5 13.7 14.8 14.7 15.4 15.5C15.3 14.5 15.1 13.5 14.5 12.6Z";

export default function SegmentGlyph({
  size = 18,
  filled = false,
  className = "",
}) {
  const detailed = size >= 24;
  const weight = !detailed ? (filled ? 1 : 2) : size < 40 ? 1.5 : 1.15;

  return (
    <svg
      className={className || undefined}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      // Inline because global icon rules set svg size and stroke width.
      style={{ width: size, height: size, flexShrink: 0, strokeWidth: weight }}
    >
      <path
        d={RIND}
        fill={filled ? "currentColor" : "none"}
        fillOpacity={detailed ? 0.24 : 1}
      />
      {detailed && filled && (
        <path d={FLESH} fill="currentColor" fillRule="evenodd" stroke="none" />
      )}
      {detailed && !filled && (
        <>
          <path d={PITH} opacity="0.5" />
          <path d={MEMBRANES} opacity="0.38" />
        </>
      )}
    </svg>
  );
}
