import React from "react";

interface PKLogoProps {
  className?: string;
  size?: number;
}

export function PKLogo({ className = "", size = 44 }: PKLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none ${className}`}
    >
      {/* Outer soft glowing circle/plate backdrop (light blueish-white glow) */}
      <circle cx="50" cy="50" r="46" fill="url(#pk-logo-glow)" />
      
      {/* Outer circular blue border */}
      <circle cx="50" cy="50" r="45" stroke="#1A56DB" strokeWidth="3" />

      {/* Inner circular frame for "PK" */}
      <circle cx="50" cy="58" r="23" stroke="#1A56DB" strokeWidth="2.5" fill="none" />

      {/* Chef's Hat on top of inner circle */}
      {/* Chef's hat base band */}
      <path
        d="M34 35 C 34 32.5, 66 32.5, 66 35 C 66 37.5, 34 37.5, 34 35 Z"
        fill="#FFFFFF"
        stroke="#1A56DB"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Chef's hat puff */}
      <path
        d="M36 33 
           C 28 26, 32 14, 43 17 
           C 46 10, 54 10, 57 17 
           C 68 14, 72 26, 64 33 
           Z"
        fill="#FFFFFF"
        stroke="#1A56DB"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Details/lines in the chef hat puff */}
      <path
        d="M44 33 C 44 26, 46 22, 50 22 C 54 22, 56 26, 56 33"
        stroke="#1A56DB"
        strokeWidth="2"
        fill="none"
      />

      {/* PK Letters in center of inner circle */}
      <text
        x="50"
        y="65"
        textAnchor="middle"
        fill="#C2272D"
        fontSize="17"
        fontWeight="900"
        fontFamily="'Poppins', sans-serif"
        letterSpacing="0.5"
      >
        PK
      </text>

      <defs>
        <radialGradient
          id="pk-logo-glow"
          cx="50%"
          cy="50%"
          r="50%"
          fx="50%"
          fy="50%"
        >
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="85%" stopColor="#F2F8FF" />
          <stop offset="100%" stopColor="#D9E9FF" />
        </radialGradient>
      </defs>
    </svg>
  );
}
