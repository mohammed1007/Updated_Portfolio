import React, { useState } from 'react';

export default function InteractivePlaygrounds({ project }) {
  const [gymWeight, setGymWeight] = useState(85);
  const [gymReps, setGymReps] = useState(8);
  const [ltBudget, setLtBudget] = useState(74);
  const [lbNodes, setLbNodes] = useState([true, true, true]);
  const [lbCounts, setLbCounts] = useState([4, 4, 4]);
  const [lbNext, setLbNext] = useState(0);
  const [compilerText, setCompilerText] = useState('if x < 10 then write x end');
  const [ruleToggles, setRuleToggles] = useState({ auth: true, quota: true, schema: true });
  const [astarWalls, setAstarWalls] = useState(() => new Set(['1,2', '2,2', '3,2', '3,4', '4,4', '2,5']));
  const [astarPath, setAstarPath] = useState(() => new Set());
  const [astarVisited, setAstarVisited] = useState(() => new Set());

  if (project.media) {
    return <img src={project.media} alt={project.title} className="max-h-[380px] w-full rounded-xl object-contain" />;
  }

  if (project.id === 'gymlog') {
    const est1RM = Math.round(gymWeight * (1 + gymReps / 30));
    return (
      <div className="flex h-full flex-col justify-between">
        <div className="flex items-center justify-between border-b border-[#E4E0D8] pb-3">
          <span className="font-mono-tech text-xs font-semibold text-[#111110]">LIVE PWA SANDBOX · GYMLOG</span>
          <span className="rounded-full bg-[#FF4D2E]/12 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-[#FF4D2E]">INDEXEDDB LOCAL</span>
        </div>
        <div className="my-4 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-[#E4E0D8] bg-[#FAF8F3] p-4">
            <p className="font-mono-tech text-[10px] uppercase text-[#5C5852]">Bench Press Load</p>
            <p className="mt-1 text-3xl font-bold text-[#111110]">{gymWeight} <span className="text-sm font-normal text-[#5C5852]">kg</span></p>
            <div className="mt-3 flex gap-2">
              <button type="button" onClick={() => setGymWeight((w) => Math.max(20, w - 2.5))} className="rounded-lg border border-[#D4CFC5] bg-white px-2.5 py-1 text-xs font-bold hover:border-[#111110]">-2.5</button>
              <button type="button" onClick={() => setGymWeight((w) => Math.min(200, w + 2.5))} className="rounded-lg bg-[#111110] px-2.5 py-1 text-xs font-bold text-white hover:bg-[#FF4D2E]">+2.5</button>
            </div>
          </div>
          <div className="rounded-2xl border border-[#E4E0D8] bg-[#FAF8F3] p-4">
            <p className="font-mono-tech text-[10px] uppercase text-[#5C5852]">Target Reps</p>
            <p className="mt-1 text-3xl font-bold text-[#FF4D2E]">{gymReps} <span className="text-sm font-normal text-[#5C5852]">reps</span></p>
            <div className="mt-3 flex gap-2">
              <button type="button" onClick={() => setGymReps((r) => Math.max(1, r - 1))} className="rounded-lg border border-[#D4CFC5] bg-white px-2.5 py-1 text-xs font-bold hover:border-[#111110]">-1</button>
              <button type="button" onClick={() => setGymReps((r) => Math.min(20, r + 1))} className="rounded-lg bg-[#111110] px-2.5 py-1 text-xs font-bold text-white hover:bg-[#FF4D2E]">+1</button>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-[#E4E0D8] bg-[#FAF8F3] p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-[10px] uppercase text-[#5C5852]">Estimated 1RM (Epley)</span>
            <span className="font-mono-tech text-sm font-bold text-[#111110]">{est1RM} kg</span>
          </div>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#E4E0D8]">
            <div className="h-full rounded-full bg-[#FF4D2E] transition-all duration-300" style={{ width: `${Math.min(100, Math.round((est1RM / 160) * 100))}%` }} />
          </div>
        </div>
        <p className="mt-3 font-mono-tech text-[11px] text-[#5C5852]">Try adjusting weight &amp; reps—calculates progressive overload in real time.</p>
      </div>
    );
  }

  if (project.id === 'life-transformer') {
    const tier = ltBudget >= 80 ? 'Dream Tier Ready' : ltBudget >= 45 ? 'Board Tier Active' : 'Inventory Building';
    return (
      <div className="flex h-full flex-col justify-between">
        <div className="flex items-center justify-between border-b border-[#E4E0D8] pb-3">
          <span className="font-mono-tech text-xs font-semibold text-[#111110]">FASTAPI + POSTGRES SIMULATOR</span>
          <span className="rounded-full bg-[#0F766E]/12 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-[#0F766E]">200 OK</span>
        </div>
        <div className="my-5 rounded-2xl border border-[#E4E0D8] bg-[#FAF8F3] p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-xs uppercase text-[#5C5852]">Goal Allocation</span>
            <span className="text-2xl font-bold text-[#0F766E]">{ltBudget}%</span>
          </div>
          <input type="range" min="10" max="100" value={ltBudget} onChange={(e) => setLtBudget(Number(e.target.value))} className="mt-4 w-full cursor-pointer accent-[#0F766E]" />
          <div className="mt-4 flex items-center justify-between text-xs">
            <span className="font-semibold text-[#111110]">Status: {tier}</span>
            <span className="font-mono-tech text-[#5C5852]">${ltBudget * 25} / $2,500</span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2.5 text-center">
          {[
            { name: 'Inventory', sub: 'Core Needs', active: ltBudget < 45 },
            { name: 'Board', sub: 'Room / Gym', active: ltBudget >= 45 && ltBudget < 80 },
            { name: 'Dream', sub: 'Long-Term', active: ltBudget >= 80 },
          ].map((t) => (
            <div key={t.name} className={`rounded-xl border p-3 ${t.active ? 'border-[#0F766E] bg-[#0F766E]/10' : 'border-[#E4E0D8] bg-[#FAF8F3]'}`}>
              <p className="text-xs font-bold text-[#111110]">{t.name}</p>
              <p className="font-mono-tech text-[10px] text-[#5C5852]">{t.sub}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 font-mono-tech text-[11px] text-[#5C5852]">Drag the slider to simulate tier funding updates.</p>
      </div>
    );
  }

  if (project.id === 'cpp-lb') {
    const burst = () => {
      const alive = lbNodes.map((v, i) => (v ? i : -1)).filter((i) => i !== -1);
      if (!alive.length) return;
      const nextCounts = [...lbCounts];
      let ptr = lbNext;
      for (let k = 0; k < 5; k++) {
        nextCounts[alive[ptr % alive.length]]++;
        ptr++;
      }
      setLbCounts(nextCounts);
      setLbNext(ptr);
    };
    return (
      <div className="flex h-full flex-col justify-between">
        <div className="flex items-center justify-between border-b border-[#E4E0D8] pb-3">
          <span className="font-mono-tech text-xs font-semibold text-[#111110]">ROUND-ROBIN SOCKET SIMULATOR</span>
          <button type="button" onClick={burst} className="rounded-full bg-[#2563EB] px-3 py-1 font-mono-tech text-[10px] font-semibold text-white hover:opacity-90">+ Burst 5 Requests</button>
        </div>
        <div className="my-4 grid grid-cols-3 gap-3">
          {lbNodes.map((up, i) => (
            <button key={i} type="button" onClick={() => setLbNodes((prev) => prev.map((v, idx) => (idx === i ? !v : v)))} className={`rounded-2xl border p-4 text-left transition ${up ? 'border-[#2563EB] bg-[#FAF8F3]' : 'border-red-300 bg-red-50 opacity-70'}`}>
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-xs font-bold text-[#111110]">Node 0{i + 1}</span>
                <span className={`h-2 w-2 rounded-full ${up ? 'bg-emerald-500' : 'bg-red-500'}`} />
              </div>
              <p className="mt-3 text-2xl font-bold text-[#2563EB]">{lbCounts[i]}</p>
              <p className="font-mono-tech text-[10px] text-[#5C5852]">{up ? 'HEALTHY · Click to kill' : 'OFFLINE · Click to boot'}</p>
            </button>
          ))}
        </div>
        <div className="rounded-2xl border border-[#E4E0D8] bg-[#FAF8F3] p-3.5 font-mono-tech text-[11px] text-[#111110]">
          Active Pool: {lbNodes.filter(Boolean).length} / 3 nodes · Total Routed: {lbCounts.reduce((a, b) => a + b, 0)} reqs
        </div>
        <p className="mt-2 font-mono-tech text-[11px] text-[#5C5852]">Click a node to take it offline, then burst requests to watch failover.</p>
      </div>
    );
  }

  if (project.id === 'tiny-compiler') {
    const keywords = new Set(['if', 'then', 'else', 'end', 'repeat', 'until', 'read', 'write']);
    const tokens = compilerText.trim().split(/\s+/).filter(Boolean).map((tok) => {
      if (keywords.has(tok.toLowerCase())) return { type: 'KW', val: tok };
      if (/^\d+$/.test(tok)) return { type: 'NUM', val: tok };
      if (/^[<>=+\-*/:=]+$/.test(tok)) return { type: 'OP', val: tok };
      return { type: 'ID', val: tok };
    });
    return (
      <div className="flex h-full flex-col justify-between">
        <div className="flex items-center justify-between border-b border-[#E4E0D8] pb-3">
          <span className="font-mono-tech text-xs font-semibold text-[#111110]">LIVE TINY LEXER</span>
          <span className="rounded-full bg-[#7C3AED]/12 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-[#7C3AED]">{tokens.length} TOKENS</span>
        </div>
        <div className="my-4">
          <label className="font-mono-tech text-[10px] uppercase text-[#5C5852]">Edit TINY Source</label>
          <input type="text" value={compilerText} onChange={(e) => setCompilerText(e.target.value)} className="mt-1.5 w-full rounded-xl border border-[#D4CFC5] bg-[#FAF8F3] px-3.5 py-2.5 font-mono-tech text-xs text-[#111110] outline-none focus:border-[#7C3AED]" />
        </div>
        <div className="flex min-h-[120px] flex-wrap content-start gap-2 rounded-2xl border border-[#E4E0D8] bg-[#FAF8F3] p-4">
          {tokens.map((t, idx) => (
            <span key={idx} className="inline-flex items-center gap-1.5 rounded-lg border border-[#E4E0D8] bg-white px-2.5 py-1 font-mono-tech text-[11px]">
              <span className="font-bold text-[#7C3AED]">{t.type}</span>
              <span className="text-[#111110]">{t.val}</span>
            </span>
          ))}
        </div>
        <p className="mt-3 font-mono-tech text-[11px] text-[#5C5852]">Type TINY syntax above to tokenize live.</p>
      </div>
    );
  }

  if (project.id === 'java-rules') {
    const allPass = ruleToggles.auth && ruleToggles.quota && ruleToggles.schema;
    return (
      <div className="flex h-full flex-col justify-between">
        <div className="flex items-center justify-between border-b border-[#E4E0D8] pb-3">
          <span className="font-mono-tech text-xs font-semibold text-[#111110]">STRATEGY PIPELINE EVALUATOR</span>
          <span className={`rounded-full px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold ${allPass ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
            {allPass ? 'PAYLOAD VALIDATED' : 'BLOCKED BY RULE'}
          </span>
        </div>
        <div className="my-4 space-y-2.5">
          {[
            { key: 'auth', name: 'AuthSignatureRule.java', desc: 'Verifies signed caller token' },
            { key: 'quota', name: 'RateQuotaRule.java', desc: 'Checks tier burst threshold' },
            { key: 'schema', name: 'PayloadSchemaRule.java', desc: 'Validates strict field types' },
          ].map((r) => (
            <button key={r.key} type="button" onClick={() => setRuleToggles((prev) => ({ ...prev, [r.key]: !prev[r.key] }))} className={`flex w-full items-center justify-between rounded-2xl border p-3.5 text-left transition ${ruleToggles[r.key] ? 'border-[#D97706] bg-[#FAF8F3]' : 'border-red-300 bg-red-50'}`}>
              <div>
                <p className="font-mono-tech text-xs font-bold text-[#111110]">{r.name}</p>
                <p className="text-[11px] text-[#5C5852]">{r.desc}</p>
              </div>
              <span className={`rounded-full px-2.5 py-1 font-mono-tech text-[10px] font-bold text-white ${ruleToggles[r.key] ? 'bg-[#D97706]' : 'bg-red-600'}`}>
                {ruleToggles[r.key] ? 'PASS' : 'FAIL'}
              </span>
            </button>
          ))}
        </div>
        <p className="font-mono-tech text-[11px] text-[#5C5852]">Click any Strategy rule to toggle PASS / FAIL.</p>
      </div>
    );
  }

  // Playable A* Grid
  const rows = 6, cols = 8;
  const runAStar = () => {
    const start = '0,0';
    const goal = `${rows - 1},${cols - 1}`;
    const h = (k) => {
      const [r, c] = k.split(',').map(Number);
      return Math.abs(r - (rows - 1)) + Math.abs(c - (cols - 1));
    };
    const open = new Set([start]);
    const cameFrom = {};
    const gScore = { [start]: 0 };
    const fScore = { [start]: h(start) };
    const visited = new Set();

    while (open.size > 0) {
      let current = null, best = Infinity;
      for (const k of open) {
        const val = fScore[k] ?? Infinity;
        if (val < best) { best = val; current = k; }
      }
      if (current === goal) {
        const path = new Set();
        let cur = goal;
        while (cur && cur !== start) { path.add(cur); cur = cameFrom[cur]; }
        setAstarVisited(visited);
        setAstarPath(path);
        return;
      }
      open.delete(current);
      visited.add(current);
      const [r, c] = current.split(',').map(Number);
      for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nr = r + dr, nc = c + dc;
        if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
        const nk = `${nr},${nc}`;
        if (astarWalls.has(nk)) continue;
        const tentative = (gScore[current] ?? Infinity) + 1;
        if (tentative < (gScore[nk] ?? Infinity)) {
          cameFrom[nk] = current;
          gScore[nk] = tentative;
          fScore[nk] = tentative + h(nk);
          open.add(nk);
        }
      }
    }
    setAstarVisited(visited);
    setAstarPath(new Set());
  };

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-center justify-between border-b border-[#E4E0D8] pb-3">
        <span className="font-mono-tech text-xs font-semibold text-[#111110]">PLAYABLE A* GRID SOLVER</span>
        <div className="flex gap-2">
          <button type="button" onClick={() => { setAstarWalls(new Set()); setAstarPath(new Set()); setAstarVisited(new Set()); }} className="rounded-full border border-[#D4CFC5] bg-white px-3 py-1 font-mono-tech text-[10px] font-semibold hover:border-[#111110]">Clear</button>
          <button type="button" onClick={runAStar} className="rounded-full bg-[#16A34A] px-3 py-1 font-mono-tech text-[10px] font-semibold text-white hover:opacity-90">Run A*</button>
        </div>
      </div>
      <div className="my-4 grid grid-cols-8 gap-1.5">
        {Array.from({ length: rows * cols }).map((_, idx) => {
          const r = Math.floor(idx / cols), c = idx % cols, key = `${r},${c}`;
          const isStart = r === 0 && c === 0, isEnd = r === rows - 1 && c === cols - 1;
          const isWall = astarWalls.has(key), isPath = astarPath.has(key), isVis = astarVisited.has(key);
          let bg = 'bg-[#FAF8F3] border-[#E4E0D8]';
          if (isStart) bg = 'bg-[#16A34A] border-[#16A34A] text-white';
          else if (isEnd) bg = 'bg-[#111110] border-[#111110] text-white';
          else if (isWall) bg = 'bg-[#111110] border-[#111110]';
          else if (isPath) bg = 'bg-[#16A34A] border-[#16A34A]';
          else if (isVis) bg = 'bg-[#DCFCE7] border-[#86EFAC]';
          return (
            <button key={key} type="button" onClick={() => {
              if (isStart || isEnd) return;
              setAstarWalls((prev) => {
                const next = new Set(prev);
                next.has(key) ? next.delete(key) : next.add(key);
                return next;
              });
              setAstarPath(new Set());
              setAstarVisited(new Set());
            }} className={`h-9 w-full rounded-lg border font-mono-tech text-[10px] font-bold transition ${bg}`}>
              {isStart ? 'S' : isEnd ? 'E' : ''}
            </button>
          );
        })}
      </div>
      <p className="font-mono-tech text-[11px] text-[#5C5852]">Click cells to toggle walls, then hit <strong>Run A*</strong> to compute the shortest path.</p>
    </div>
  );
}
