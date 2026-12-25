const paths = [
  'M0 28C160 6 300 44 480 26S800 4 980 24 1290 44 1440 18V60H0Z',
  'M0 16C210 40 330 8 560 22S930 46 1130 20 1350 12 1440 30V60H0Z',
  'M0 34C120 18 280 12 430 30S760 42 900 18 1260 14 1440 36V60H0Z',
];

// Contorno irregular entre camadas. `className` recebe a cor da camada de baixo.
const Edge = ({ shape, className }: { shape: number; className: string }) => (
  <svg aria-hidden viewBox="0 0 1440 60" preserveAspectRatio="none" className={`block h-8 w-full sm:h-14 ${className}`} style={{ marginBottom: -1 }}>
    <path fill="currentColor" d={paths[shape % paths.length]} />
  </svg>
);

export default Edge;
