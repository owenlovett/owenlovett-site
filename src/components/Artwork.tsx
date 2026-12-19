// Axonometric tiles share a 2:1 grid. Each layer is drawn back to front.
function Tile({ x, y, depth = 12, pale = false }: {
  x: number; y: number; depth?: number; pale?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y})`} stroke="var(--edge)" strokeLinejoin="round">
      <path fill="var(--side)" d={`M-32 0 0 16v${depth}l-32 -16Z`} />
      <path fill="var(--edge)" d={`M32 0 0 16v${depth}l32 -16Z`} />
      <path fill={pale ? "var(--ice)" : "var(--top)"} d="M0 -16 32 0 0 16 -32 0Z" />
    </g>
  );
}

const cells = Array.from({ length: 9 }, (_, i) => ({
  x: (i % 3 - Math.floor(i / 3)) * 32,
  y: (i % 3 + Math.floor(i / 3)) * 16,
}));

export function Assembly() {
  return (
    <svg aria-hidden="true" className="assembly" viewBox="0 0 396 316" fill="none">
      <g stroke="currentColor" opacity=".42" strokeDasharray="3 5">
        <path d="M12 113l360 180M24 293l360-180M12 209 372 29M24 29l360 180"/>
        <path d="M102 54v214M294 54v214M198 4v308"/>
      </g>
      <g stroke="currentColor" strokeWidth="1.5">
        {[[42,98],[354,98],[42,254],[354,254],[198,16],[198,304]].map(([x,y]) =>
          <path key={x + "-" + y} d={`M${x-5} ${y}h10m-5 -5v10`} />)}
      </g>
      <path d="M102 208l96 48 96-48v22l-96 48-96-48z" fill="var(--edge)" opacity=".12"/>
      {[193, 130, 67].map((offset, layer) => (
        <g key={offset}>
          {cells.map(({ x, y }, i) => (
            <Tile key={i} x={198+x} y={offset+y-(layer === 2 && i === 4 ? 32 : 0)}
              depth={layer === 2 && i === 4 ? 44 : 12} pale={layer === 1 || (layer === 2 && i !== 4)} />
          ))}
        </g>
      ))}
    </svg>
  );
}

export function Cover({ index }: { index: number }) {
  const mint = index % 2 === 1;
  return (
    <div className={mint ? "cover mint" : "cover"} aria-hidden="true">
      <svg viewBox="0 0 300 170">
        {mint ? (
          <g transform="translate(150 84) rotate(-12)" stroke="var(--edge)" strokeWidth="1.6">
            <rect x="-72" y="-50" width="144" height="114" rx="15" fill="var(--edge)" />
            <rect x="-72" y="-58" width="144" height="114" rx="15" fill="var(--ice)" />
            {[-46,0,46].map(x => <rect key={x} x={x-4} y="-66" width="8" height="20" rx="4" fill="var(--side)" />)}
            {Array.from({length: 15}, (_, i) => (
              <rect key={i} x={i%5*26-61} y={Math.floor(i/5)*26-32} width="18" height="18" rx="4"
                fill={[2,5,9,13,14].includes(i) ? "none" : "var(--top)"} />
            ))}
          </g>
        ) : (
          <g transform="translate(150 34)">
            {cells.map(({x,y},i) => <Tile key={i} x={x} y={y} depth={32} pale={i%3 === 1} />)}
            {[0,1,3,4].map(i => <Tile key={i} x={cells[i].x} y={cells[i].y-32+16} depth={16} pale={i===3} />)}
          </g>
        )}
      </svg>
    </div>
  );
}
