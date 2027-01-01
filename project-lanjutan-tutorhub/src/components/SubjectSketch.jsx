import { cn } from "@/lib/utils";

// Satu garis bolpoin. pathLength=1 dipakai animasi menggambar di index.css.
function Line({ d }) {
  return <path d={d} pathLength="1" className="sketch-line" />;
}

function Note({ x, y, size = 13, anchor = "middle", children }) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      textAnchor={anchor}
      className="sketch-note fill-foreground stroke-none"
    >
      {children}
    </text>
  );
}

function Highlight(props) {
  return <rect {...props} className="sketch-note fill-marker stroke-none" />;
}

const box = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}z`;

function ComponentTree() {
  return (
    <>
      <Highlight x="122" y="80" width="76" height="28" />
      <Line d={box(126, 18, 68, 28)} />
      <Line d="M160 46V80M62 80V63H258V80" />
      <Line d={box(24, 80, 76, 28)} />
      <Line d={box(122, 80, 76, 28)} />
      <Line d={box(220, 80, 76, 28)} />
      <Line d="M160 108V125M110 142V125H210V142" />
      <Line d={box(74, 142, 72, 28)} />
      <Line d={box(174, 142, 72, 28)} />
      <Note x="160" y="37">App</Note>
      <Note x="62" y="99">Navbar</Note>
      <Note x="160" y="99">Katalog</Note>
      <Note x="258" y="99">Footer</Note>
      <Note x="110" y="161">Kartu</Note>
      <Note x="210" y="161">Kartu</Note>
      <Note x="222" y="129" anchor="start">props</Note>
    </>
  );
}

function TableRelation() {
  return (
    <>
      <Highlight x="188" y="112" width="112" height="24" />
      <Line d={box(20, 32, 112, 112)} />
      <Line d="M20 60H132" />
      <Line d={box(188, 54, 112, 112)} />
      <Line d="M188 82H300" />
      <Line d="M132 78H160V124H188M140 71V85M176 124L188 116M176 124L188 132" />
      <Note x="30" y="51" anchor="start">mahasiswa</Note>
      <Note x="30" y="83" anchor="start">id</Note>
      <Note x="30" y="107" anchor="start">nama</Note>
      <Note x="30" y="131" anchor="start">prodi</Note>
      <Note x="198" y="73" anchor="start">krs</Note>
      <Note x="198" y="105" anchor="start">id</Note>
      <Note x="198" y="129" anchor="start">mahasiswa_id</Note>
      <Note x="198" y="153" anchor="start">mata_kuliah</Note>
    </>
  );
}

function Integral() {
  return (
    <>
      <path
        d="M144 170V147.6Q186 125.2 228 80.4V170Z"
        className="sketch-note fill-marker stroke-none"
      />
      <Line d="M40 170H300M293 164L300 170L293 176" />
      <Line d="M60 186V20M54 27L60 20L66 27" />
      <Line d="M60 170Q165 170 270 30" />
      <Line d="M144 170V147.6M228 170V80.4" />
      <Note x="144" y="187">a</Note>
      <Note x="228" y="187">b</Note>
      <Note x="276" y="34" anchor="start">x²</Note>
      <Note x="92" y="72" size={34}>∫</Note>
      <Note x="106" y="46" size={12}>b</Note>
      <Note x="100" y="86" size={12}>a</Note>
      <Note x="112" y="67" size={18} anchor="start">x² dx</Note>
    </>
  );
}

function BinarySearch() {
  const numbers = [2, 5, 8, 12, 16, 23, 38];
  return (
    <>
      <Highlight x="214" y="70" width="36" height="36" />
      <Line d={box(34, 70, 252, 36)} />
      <Line d="M70 70V106M106 70V106M142 70V106M178 70V106M214 70V106M250 70V106" />
      <Line d="M34 116V124H174V116M182 116V124H286V116" />
      <Line d="M232 42V62M226 56L232 62L238 56" />
      {numbers.map((number, i) => (
        <Note key={number} x={52 + i * 36} y="93" size={14}>
          {number}
        </Note>
      ))}
      <Note x="34" y="36" size={15} anchor="start">cari 23</Note>
      <Note x="232" y="34">ketemu</Note>
      <Note x="104" y="143">dibuang</Note>
      <Note x="234" y="143">dicek lagi</Note>
    </>
  );
}

function Circuit() {
  return (
    <>
      <Highlight x="112" y="86" width="96" height="30" />
      <Line d="M50 84V40H110l5-10 10 20 10-20 10 20 10-20 10 20 5-10H270V75l10 5-20 10 20 10-20 10 20 10-10 5V160H50V100" />
      <Line d="M32 84H68M40 100H60" />
      <Line d="M208 33L216 40L208 47" />
      <Note x="76" y="97" anchor="start">12 V</Note>
      <Note x="140" y="21">2 Ω</Note>
      <Note x="286" y="105" anchor="start">4 Ω</Note>
      <Note x="160" y="107" size={17}>I = 2 A</Note>
    </>
  );
}

// Dipakai untuk mata pelajaran yang belum punya coretan sendiri
function PlainNotes() {
  return (
    <>
      <Highlight x="40" y="82" width="150" height="20" />
      <Line d="M40 46H200M40 72H280M40 98H260M40 124H280M40 150H170" />
    </>
  );
}

const SKETCHES = [
  [/react|web|javascript/i, ComponentTree],
  [/sql|basis data/i, TableRelation],
  [/kalkulus|aljabar|matematika/i, Integral],
  [/algoritma|python/i, BinarySearch],
  [/listrik|elektronika|fisika/i, Circuit],
];

// Coretan yang mewakili mata pelajaran. Hanya hiasan, jadi disembunyikan dari pembaca layar.
export default function SubjectSketch({ subject = "", animate = false, className }) {
  const Sketch = SKETCHES.find(([pattern]) => pattern.test(subject))?.[1] ?? PlainNotes;
  return (
    <svg
      viewBox="0 0 320 200"
      aria-hidden="true"
      className={cn(
        "block w-full fill-none stroke-primary stroke-2 [stroke-linecap:round] [stroke-linejoin:round]",
        animate && "sketch-draw",
        className
      )}
    >
      <Sketch />
    </svg>
  );
}
