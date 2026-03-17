import React from 'react';
import { motion } from 'framer-motion';

/**
 * NFA M accepting L = {1^i : i ≡ 0 mod 3} ∪ {1^i : i ≡ 0 mod 5}
 *
 * States  : q0 (start, accept), q1, q2  [mod-3 cycle]
 *           r1, r2, r3, r4              [mod-5 cycle]
 * Alphabet: {1}
 * Nondeterminism: from q0 on input 1 the machine branches to BOTH q1 and r1
 */

const STATE_R = 32; // circle radius px
const W = 700;
const H = 420;

// ── position map ────────────────────────────────────────────────────────────
const pos = {
  q0: { x: 350, y: 200 },
  q1: { x: 175, y:  70 },
  q2: { x:  60, y: 200 },
  r1: { x: 235, y: 340 },
  r2: { x: 350, y: 390 },
  r3: { x: 465, y: 340 },
  r4: { x: 580, y: 200 },
};

const stateLabel = { q0:'q₀', q1:'q₁', q2:'q₂', r1:'r₁', r2:'r₂', r3:'r₃', r4:'r₄' };
const acceptStates = new Set(['q0']);

// ── curved arrow between two states ─────────────────────────────────────────
function CurvedArrow({ from, to, bend = 30, labelSide = 1 }) {
  const p1 = pos[from];
  const p2 = pos[to];
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  const cx = (p1.x + p2.x) / 2 + (-uy) * bend * labelSide;
  const cy = (p1.y + p2.y) / 2 + ux * bend * labelSide;
  // shrink endpoints to circle surface
  const s1x = p1.x + ux * STATE_R;
  const s1y = p1.y + uy * STATE_R;
  const s2x = p2.x - ux * STATE_R;
  const s2y = p2.y - uy * STATE_R;
  const path = `M ${s1x} ${s1y} Q ${cx} ${cy} ${s2x} ${s2y}`;
  // midpoint on curve for label (t=0.5 bezier)
  const lx = 0.25 * s1x + 0.5 * cx + 0.25 * s2x;
  const ly = 0.25 * s1y + 0.5 * cy + 0.25 * s2y;
  return (
    <g>
      <path d={path} fill="none" stroke="#2c3e50" strokeWidth="2"
            markerEnd="url(#arrow)" />
      <rect x={lx - 9} y={ly - 10} width="18" height="18" rx="3"
            fill="white" opacity="0.9" />
      <text x={lx} y={ly + 4} textAnchor="middle"
            fontSize="13" fontWeight="bold" fill="#e74c3c">1</text>
    </g>
  );
}

function State({ id }) {
  const { x, y } = pos[id];
  const isAccept = acceptStates.has(id);
  const isStart  = id === 'q0';
  const isMod3   = ['q1', 'q2'].includes(id);
  const isMod5   = ['r1','r2','r3','r4'].includes(id);
  const fill = isAccept ? '#d4edda' : isMod3 ? '#dbeafe' : isMod5 ? '#fef3c7' : '#f0f4f8';
  return (
    <g>
      {isStart && (
        <line x1={x - STATE_R - 40} y1={y} x2={x - STATE_R - 2} y2={y}
              stroke="#2c3e50" strokeWidth="2" markerEnd="url(#arrow)" />
      )}
      <circle cx={x} cy={y} r={STATE_R} fill={fill} stroke="#2c3e50" strokeWidth="2.5" />
      {isAccept && (
        <circle cx={x} cy={y} r={STATE_R - 6} fill="none" stroke="#2c3e50" strokeWidth="1.5" />
      )}
      <text x={x} y={y + 6} textAnchor="middle"
            fontSize="16" fontWeight="bold" fill="#2c3e50">
        {stateLabel[id]}
      </text>
    </g>
  );
}

function NFADiagram() {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth: 700 }}>
      <defs>
        <marker id="arrow" markerWidth="8" markerHeight="8"
                refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#2c3e50" />
        </marker>
      </defs>

      {/* ── mod-3 cycle arrows (blue tint) ─────────────────────────────── */}
      <CurvedArrow from="q0" to="q1" bend={-25} labelSide={-1} />
      <CurvedArrow from="q1" to="q2" bend={-25} labelSide={-1} />
      <CurvedArrow from="q2" to="q0" bend={-25} labelSide={-1} />

      {/* ── mod-5 cycle arrows (amber tint) ────────────────────────────── */}
      <CurvedArrow from="q0" to="r1" bend={30}  labelSide={1} />
      <CurvedArrow from="r1" to="r2" bend={30}  labelSide={1} />
      <CurvedArrow from="r2" to="r3" bend={30}  labelSide={1} />
      <CurvedArrow from="r3" to="r4" bend={30}  labelSide={1} />
      <CurvedArrow from="r4" to="q0" bend={30}  labelSide={1} />

      {/* ── nondeterminism label on q0 ──────────────────────────────────── */}
      <text x={395} y={185} fontSize="11" fill="#7f8c8d" fontStyle="italic">
        (choose q₁ or r₁)
      </text>

      {/* ── states (drawn on top of arrows) ────────────────────────────── */}
      {Object.keys(pos).map(id => <State key={id} id={id} />)}

      {/* ── "start" label ───────────────────────────────────────────────── */}
      <text x={pos.q0.x - STATE_R - 45} y={pos.q0.y - 8}
            fontSize="12" fill="#2c3e50">start</text>

      {/* ── cycle labels ────────────────────────────────────────────────── */}
      <rect x="8"  y="8"  width="120" height="22" rx="4" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1"/>
      <text x="68" y="24" textAnchor="middle" fontSize="11" fill="#1d4ed8">mod-3 cycle (len 3)</text>
      <rect x="8"  y="36" width="120" height="22" rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="1"/>
      <text x="68" y="52" textAnchor="middle" fontSize="11" fill="#92400e">mod-5 cycle (len 5)</text>
    </svg>
  );
}

// ── transition table ─────────────────────────────────────────────────────────
const tableRows = [
  { state: 'q₀ (start, accept)', on1: '{ q₁, r₁ }',  note: 'nondeterministic branch' },
  { state: 'q₁',                 on1: '{ q₂ }',       note: '1 mod 3' },
  { state: 'q₂',                 on1: '{ q₀ }',       note: '2 mod 3  →  back to accept' },
  { state: 'r₁',                 on1: '{ r₂ }',       note: '1 mod 5' },
  { state: 'r₂',                 on1: '{ r₃ }',       note: '2 mod 5' },
  { state: 'r₃',                 on1: '{ r₄ }',       note: '3 mod 5' },
  { state: 'r₄',                 on1: '{ q₀ }',       note: '4 mod 5  →  back to accept' },
];

export default function AutomatonPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto"
      >
        {/* ── header ───────────────────────────────────────────────────────── */}
        <h1 className="text-2xl font-bold text-gray-800 mb-1 text-center">
          Nondeterministic Automaton — Solution
        </h1>
        <p className="text-center text-gray-500 mb-6 text-sm">
          L = &#123; 1<sup>i</sup> : i ≡ 0 mod 3 &#125; ∪ &#123; 1<sup>i</sup> : i ≡ 0 mod 5 &#125;
        </p>

        {/* ── diagram card ─────────────────────────────────────────────────── */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
          <h2 className="font-semibold text-gray-700 mb-4 text-lg">State Diagram</h2>
          <NFADiagram />
        </div>

        {/* ── formal definition ────────────────────────────────────────────── */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
          <h2 className="font-semibold text-gray-700 mb-3 text-lg">Formal Definition</h2>
          <p className="text-gray-600 mb-2">
            <strong>M = (Q, Σ, δ, q<sub>0</sub>, F)</strong> where:
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-1 ml-2">
            <li><strong>Q</strong> = &#123; q<sub>0</sub>, q<sub>1</sub>, q<sub>2</sub>, r<sub>1</sub>, r<sub>2</sub>, r<sub>3</sub>, r<sub>4</sub> &#125;</li>
            <li><strong>Σ</strong> = &#123; 1 &#125;</li>
            <li><strong>Start state</strong> = q<sub>0</sub></li>
            <li><strong>F</strong> = &#123; q<sub>0</sub> &#125;  (only accept state)</li>
            <li><strong>δ</strong> : see transition table below</li>
          </ul>
        </div>

        {/* ── transition table ─────────────────────────────────────────────── */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-6 overflow-x-auto">
          <h2 className="font-semibold text-gray-700 mb-3 text-lg">Transition Function δ</h2>
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 px-4 py-2">State</th>
                <th className="border border-gray-300 px-4 py-2">δ(state, 1)</th>
                <th className="border border-gray-300 px-4 py-2">Note</th>
              </tr>
            </thead>
            <tbody>
              {tableRows.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="border border-gray-300 px-4 py-2 font-mono font-bold">{row.state}</td>
                  <td className="border border-gray-300 px-4 py-2 font-mono">{row.on1}</td>
                  <td className="border border-gray-300 px-4 py-2 text-gray-500 italic">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ── key idea ─────────────────────────────────────────────────────── */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
          <h2 className="font-semibold text-gray-700 mb-3 text-lg">Key Idea (NFA union construction)</h2>
          <p className="text-gray-600 leading-relaxed">
            Because M is <strong>nondeterministic</strong>, from q<sub>0</sub> on the first
            input symbol <em>1</em> it simultaneously "guesses" both paths:
          </p>
          <ul className="list-disc list-inside text-gray-600 mt-2 space-y-1 ml-2">
            <li>
              <span className="text-blue-700 font-semibold">mod-3 path</span>:
              q<sub>0</sub> → q<sub>1</sub> → q<sub>2</sub> → q<sub>0</sub> (cycle of length 3).
              The machine accepts after every 3 steps on this path.
            </li>
            <li>
              <span className="text-amber-700 font-semibold">mod-5 path</span>:
              q<sub>0</sub> → r<sub>1</sub> → r<sub>2</sub> → r<sub>3</sub> → r<sub>4</sub> → q<sub>0</sub> (cycle of length 5).
              The machine accepts after every 5 steps on this path.
            </li>
          </ul>
          <p className="text-gray-600 mt-3 leading-relaxed">
            A string 1<sup>i</sup> is accepted iff <em>at least one</em> computation path
            ends in q<sub>0</sub>, i.e. i is divisible by 3 <strong>or</strong> by 5.
          </p>
        </div>

        {/* ── example traces ───────────────────────────────────────────────── */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="font-semibold text-gray-700 mb-3 text-lg">Example Traces</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 px-4 py-2">String</th>
                  <th className="border border-gray-300 px-4 py-2">Accepting path</th>
                  <th className="border border-gray-300 px-4 py-2">Result</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { s: 'ε (i=0)',  path: 'q₀ is start → already in accept', ok: true },
                  { s: '111 (i=3)',  path: 'q₀→q₁→q₂→q₀ ✓', ok: true },
                  { s: '11111 (i=5)', path: 'q₀→r₁→r₂→r₃→r₄→q₀ ✓', ok: true },
                  { s: '111111 (i=6)', path: 'q₀→q₁→q₂→q₀→q₁→q₂→q₀ ✓', ok: true },
                  { s: '1111111111 (i=10)', path: 'mod-5 path × 2 ✓', ok: true },
                  { s: '1111111111111111 (i=15)', path: 'mod-3 × 5 or mod-5 × 3 ✓', ok: true },
                  { s: '11 (i=2)',   path: 'no path ends at q₀', ok: false },
                  { s: '1111 (i=4)', path: 'no path ends at q₀', ok: false },
                  { s: '1111111 (i=7)', path: 'no path ends at q₀', ok: false },
                ].map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="border border-gray-300 px-4 py-2 font-mono">{row.s}</td>
                    <td className="border border-gray-300 px-4 py-2 text-gray-600 italic">{row.path}</td>
                    <td className={`border border-gray-300 px-4 py-2 font-semibold ${row.ok ? 'text-green-600' : 'text-red-500'}`}>
                      {row.ok ? 'ACCEPT' : 'REJECT'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
