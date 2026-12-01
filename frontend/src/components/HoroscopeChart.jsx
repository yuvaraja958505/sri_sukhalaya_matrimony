export default function HoroscopeChart({ data, title }) {
    // SVG based traditional 4x3 South Indian astrology chart
    // Cell mapping from 12 boxes clockwise starting top-left
    // 12 -> 1  -> 2  -> 3
    // 11 ->          -> 4
    // 10 ->          -> 5
    // 9  -> 8  -> 7  -> 6

    const cellsMap = [
        { id: 12, col: 0, row: 0 }, { id: 1, col: 1, row: 0 }, { id: 2, col: 2, row: 0 }, { id: 3, col: 3, row: 0 },
        { id: 11, col: 0, row: 1 }, { id: 4, col: 3, row: 1 },
        { id: 10, col: 0, row: 2 }, { id: 5, col: 3, row: 2 },
        { id: 9, col: 0, row: 3 }, { id: 8, col: 1, row: 3 }, { id: 7, col: 2, row: 3 }, { id: 6, col: 3, row: 3 },
    ];

    const svgSize = 400;
    const cellSize = svgSize / 4;

    return (
        <div className="flex flex-col items-center">
            <h3 className="text-lg font-bold mb-4 tamil-text text-primary">{title}</h3>
            <div className="relative border-4 border-primary-dark w-fit bg-[#FFF8F0]">
                <svg width={svgSize} height={svgSize} className="block">
                    {/* Inner Grid Lines */}
                    <line x1={cellSize} y1={0} x2={cellSize} y2={svgSize} stroke="#8B0000" strokeWidth="2" />
                    <line x1={cellSize * 2} y1={0} x2={cellSize * 2} y2={cellSize} stroke="#8B0000" strokeWidth="2" />
                    <line x1={cellSize * 2} y1={cellSize * 3} x2={cellSize * 2} y2={svgSize} stroke="#8B0000" strokeWidth="2" />
                    <line x1={cellSize * 3} y1={0} x2={cellSize * 3} y2={svgSize} stroke="#8B0000" strokeWidth="2" />

                    <line x1={0} y1={cellSize} x2={svgSize} y2={cellSize} stroke="#8B0000" strokeWidth="2" />
                    <line x1={0} y1={cellSize * 2} x2={cellSize} y2={cellSize * 2} stroke="#8B0000" strokeWidth="2" />
                    <line x1={cellSize * 3} y1={cellSize * 2} x2={svgSize} y2={cellSize * 2} stroke="#8B0000" strokeWidth="2" />
                    <line x1={0} y1={cellSize * 3} x2={svgSize} y2={cellSize * 3} stroke="#8B0000" strokeWidth="2" />

                    {/* Center Box Text */}
                    <text
                        x={svgSize / 2}
                        y={svgSize / 2}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="text-2xl font-bold fill-primary/20 tamil-text"
                    >
                        {title}
                    </text>

                    {/* Data Cells */}
                    {cellsMap.map(cell => {
                        const val = data ? data[cell.id] : '';
                        return val ? (
                            <foreignObject
                                key={cell.id}
                                x={cell.col * cellSize}
                                y={cell.row * cellSize}
                                width={cellSize}
                                height={cellSize}
                            >
                                <div className="w-full h-full flex items-center justify-center p-2 text-center text-xs sm:text-sm font-semibold text-gray-800 break-words tamil-text">
                                    {val}
                                </div>
                            </foreignObject>
                        ) : null;
                    })}
                </svg>
            </div>
        </div>
    );
}
