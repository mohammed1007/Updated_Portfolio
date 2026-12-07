import React from 'react';

export default function ProjectVisuals({ project }) {
  if (project.media) {
    return (
      <img
        src={project.media}
        alt={project.title}
        className="max-h-[340px] w-full rounded-xl object-contain"
      />
    );
  }

  switch (project.id) {
    case 'gymlog':
      return (
        <svg viewBox="0 0 360 280" className="w-full h-auto max-h-[340px]" fill="none">
          <rect x="45" y="16" width="270" height="248" rx="28" fill="#FAF9F6" stroke="#121212" strokeWidth="2" />
          <rect x="145" y="28" width="70" height="6" rx="3" fill="#D6D2C9" />
          <text x="68" y="62" fill="#121212" fontSize="14" fontWeight="700">PUSH DAY · SESSION 14</text>
          <rect x="68" y="76" width="106" height="64" rx="12" fill="#FFFFFF" stroke="#E5E2DC" />
          <text x="80" y="98" fill="#57534E" fontSize="9">BENCH PRESS</text>
          <text x="80" y="122" fill="#FF4D2E" fontSize="20" fontWeight="700">85 kg × 8</text>
          <rect x="184" y="76" width="108" height="64" rx="12" fill="#FFFFFF" stroke="#E5E2DC" />
          <text x="196" y="98" fill="#57534E" fontSize="9">REST TIMER</text>
          <text x="196" y="122" fill="#121212" fontSize="20" fontWeight="700">01:45</text>
          <rect x="68" y="152" width="224" height="90" rx="14" fill="#FFFFFF" stroke="#E5E2DC" />
          <text x="80" y="172" fill="#57534E" fontSize="9">OVERLOAD TREND (6 WKS)</text>
          <path d="M84 224 L124 214 L164 218 L204 198 L244 192 L276 178" stroke="#FF4D2E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="276" cy="178" r="5" fill="#FF4D2E" />
          <circle cx="204" cy="198" r="4" fill="#121212" />
        </svg>
      );
    case 'life-transformer':
      return (
        <svg viewBox="0 0 360 280" className="w-full h-auto max-h-[340px]" fill="none">
          <rect x="24" y="28" width="312" height="224" rx="20" fill="#FAF9F6" stroke="#121212" strokeWidth="2" />
          <rect x="44" y="48" width="130" height="80" rx="14" fill="#FFFFFF" stroke="#E5E2DC" />
          <text x="56" y="70" fill="#57534E" fontSize="9">GOAL FUNDING</text>
          <text x="56" y="96" fill="#0F766E" fontSize="22" fontWeight="700">74% Funded</text>
          <rect x="56" y="108" width="106" height="6" rx="3" fill="#E5E2DC" />
          <rect x="56" y="108" width="78" height="6" rx="3" fill="#0F766E" />
          <rect x="186" y="48" width="130" height="80" rx="14" fill="#FFFFFF" stroke="#E5E2DC" />
          <text x="198" y="70" fill="#57534E" fontSize="9">API PIPELINE</text>
          <text x="198" y="94" fill="#121212" fontSize="11">FastAPI → Postgres</text>
          <text x="198" y="112" fill="#0F766E" fontSize="10">200 OK · Docker</text>
          <rect x="44" y="142" width="272" height="90" rx="14" fill="#FFFFFF" stroke="#E5E2DC" />
          <text x="58" y="164" fill="#57534E" fontSize="9">TIERS · INVENTORY / BOARD / DREAM</text>
          <rect x="58" y="178" width="74" height="34" rx="8" fill="#0F766E" fillOpacity="0.12" />
          <text x="72" y="199" fill="#0F766E" fontSize="11" fontWeight="600">Inventory</text>
          <rect x="142" y="178" width="74" height="34" rx="8" fill="#FAF9F6" stroke="#E5E2DC" />
          <text x="163" y="199" fill="#121212" fontSize="11" fontWeight="600">Board</text>
          <rect x="226" y="178" width="74" height="34" rx="8" fill="#FAF9F6" stroke="#E5E2DC" />
          <text x="245" y="199" fill="#121212" fontSize="11" fontWeight="600">Dream</text>
        </svg>
      );
    case 'cpp-lb':
      return (
        <svg viewBox="0 0 360 280" className="w-full h-auto max-h-[340px]" fill="none">
          <rect x="24" y="88" width="84" height="104" rx="14" fill="#FAF9F6" stroke="#121212" strokeWidth="2" />
          <text x="41" y="135" fill="#121212" fontSize="11" fontWeight="600">CLIENT</text>
          <text x="41" y="152" fill="#57534E" fontSize="9">TCP:8080</text>
          <path d="M108 140 H148" stroke="#2563EB" strokeWidth="2.5" strokeDasharray="4 4" />
          <rect x="148" y="98" width="80" height="84" rx="16" fill="#2563EB" />
          <text x="166" y="137" fill="#FFFFFF" fontSize="11" fontWeight="700">C++ LB</text>
          <text x="163" y="154" fill="#DBEAFE" fontSize="9">Worker Pool</text>
          <path d="M228 122 L264 70" stroke="#121212" strokeWidth="2" />
          <path d="M228 140 H264" stroke="#2563EB" strokeWidth="2.5" />
          <path d="M228 158 L264 210" stroke="#121212" strokeWidth="2" />
          <rect x="264" y="42" width="76" height="52" rx="12" fill="#FFFFFF" stroke="#121212" strokeWidth="1.5" />
          <text x="278" y="72" fill="#121212" fontSize="10">Node 01</text>
          <rect x="264" y="114" width="76" height="52" rx="12" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
          <text x="278" y="144" fill="#2563EB" fontSize="10" fontWeight="700">Node 02</text>
          <rect x="264" y="186" width="76" height="52" rx="12" fill="#FFFFFF" stroke="#121212" strokeWidth="1.5" />
          <text x="278" y="216" fill="#121212" fontSize="10">Node 03</text>
        </svg>
      );
    case 'tiny-compiler':
      return (
        <svg viewBox="0 0 360 280" className="w-full h-auto max-h-[340px]" fill="none">
          <rect x="26" y="28" width="308" height="72" rx="14" fill="#FAF9F6" stroke="#121212" strokeWidth="2" />
          <text x="42" y="54" fill="#57534E" fontSize="10">SOURCE → TOKENS</text>
          <text x="42" y="78" fill="#7C3AED" fontSize="12" fontWeight="600">[IF] [ID:x] [LT] [NUM:10] [THEN]</text>
          <path d="M180 100 V126" stroke="#7C3AED" strokeWidth="2.5" />
          <circle cx="180" cy="146" r="22" fill="#7C3AED" />
          <text x="164" y="150" fill="#FFFFFF" fontSize="11" fontWeight="700">AST</text>
          <path d="M164 164 L96 208" stroke="#121212" strokeWidth="2" />
          <path d="M196 164 L264 208" stroke="#121212" strokeWidth="2" />
          <rect x="44" y="208" width="104" height="44" rx="10" fill="#FFFFFF" stroke="#121212" strokeWidth="1.5" />
          <text x="64" y="234" fill="#121212" fontSize="11">CondOp(&lt;)</text>
          <rect x="212" y="208" width="104" height="44" rx="10" fill="#FFFFFF" stroke="#121212" strokeWidth="1.5" />
          <text x="232" y="234" fill="#121212" fontSize="11">AssignStmt</text>
        </svg>
      );
    case 'java-rules':
      return (
        <svg viewBox="0 0 360 280" className="w-full h-auto max-h-[340px]" fill="none">
          <rect x="40" y="34" width="280" height="54" rx="12" fill="#FAF9F6" stroke="#121212" strokeWidth="2" />
          <text x="108" y="66" fill="#121212" fontSize="12" fontWeight="700">RuleContext.evaluate()</text>
          <path d="M180 88 V116" stroke="#D97706" strokeWidth="2.5" />
          <rect x="30" y="116" width="90" height="72" rx="12" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
          <text x="48" y="148" fill="#D97706" fontSize="11" fontWeight="700">Rule A</text>
          <text x="48" y="166" fill="#57534E" fontSize="9">PASS ✓</text>
          <rect x="135" y="116" width="90" height="72" rx="12" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
          <text x="153" y="148" fill="#D97706" fontSize="11" fontWeight="700">Rule B</text>
          <text x="153" y="166" fill="#57534E" fontSize="9">PASS ✓</text>
          <rect x="240" y="116" width="90" height="72" rx="12" fill="#FFFFFF" stroke="#121212" strokeWidth="1.5" />
          <text x="258" y="148" fill="#121212" fontSize="11" fontWeight="700">Rule N</text>
          <text x="258" y="166" fill="#57534E" fontSize="9">Extensible</text>
          <rect x="85" y="212" width="190" height="40" rx="20" fill="#D97706" />
          <text x="128" y="236" fill="#FFFFFF" fontSize="12" fontWeight="700">Validated Payload</text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 360 280" className="w-full h-auto max-h-[340px]" fill="none">
          <rect x="52" y="22" width="256" height="236" rx="18" fill="#FAF9F6" stroke="#121212" strokeWidth="2" />
          <rect x="76" y="46" width="38" height="38" rx="6" fill="#16A34A" />
          <rect x="120" y="46" width="38" height="38" rx="6" fill="#FFFFFF" stroke="#E5E2DC" />
          <rect x="164" y="46" width="38" height="38" rx="6" fill="#121212" />
          <rect x="76" y="90" width="38" height="38" rx="6" fill="#DCFCE7" stroke="#16A34A" />
          <rect x="120" y="90" width="38" height="38" rx="6" fill="#DCFCE7" stroke="#16A34A" />
          <rect x="164" y="90" width="38" height="38" rx="6" fill="#121212" />
          <rect x="120" y="134" width="38" height="38" rx="6" fill="#DCFCE7" stroke="#16A34A" />
          <rect x="164" y="134" width="38" height="38" rx="6" fill="#DCFCE7" stroke="#16A34A" />
          <rect x="208" y="134" width="38" height="38" rx="6" fill="#DCFCE7" stroke="#16A34A" />
          <rect x="208" y="178" width="38" height="38" rx="6" fill="#DCFCE7" stroke="#16A34A" />
          <rect x="252" y="178" width="38" height="38" rx="6" fill="#16A34A" />
          <path d="M95 65 V109 H139 V153 H227 V197 H271" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
