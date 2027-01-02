import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Container } from "../components";

interface MeasureStep {
  label: string;
  title: string;
  text: string;
}

interface ConversionRow {
  size: string;
  eu: string;
  uk: string;
  us: string;
  jeans: string;
}

interface TopRow {
  size: string;
  chest: string;
  shoulder: string;
  sleeve: string;
  length: string;
}

interface BottomRow {
  size: string;
  waist: string;
  hips: string;
  inseam: string;
}

interface JacketRow {
  size: string;
  chest: string;
  shoulder: string;
  sleeve: string;
  length: string;
}

interface CapRow {
  size: string;
  head: string;
}

interface Column<T> {
  key: keyof T;
  label: string;
}

const conversion: ConversionRow[] = [
  { size: "XS", eu: "34", uk: "6", us: "2", jeans: "W26" },
  { size: "S", eu: "36", uk: "8", us: "4", jeans: "W28" },
  { size: "M", eu: "38-40", uk: "10-12", us: "6-8", jeans: "W30-32" },
  { size: "L", eu: "42", uk: "14", us: "10", jeans: "W34" },
  { size: "XL", eu: "44", uk: "16", us: "12", jeans: "W36" },
  { size: "XXL", eu: "46", uk: "18", us: "14", jeans: "W38" },
];

const tshirts: TopRow[] = [
  { size: "XS", chest: "86-90", shoulder: "40", sleeve: "20", length: "66" },
  { size: "S", chest: "91-96", shoulder: "42", sleeve: "21", length: "68" },
  { size: "M", chest: "97-102", shoulder: "44", sleeve: "22", length: "70" },
  { size: "L", chest: "103-108", shoulder: "46", sleeve: "23", length: "72" },
  { size: "XL", chest: "109-116", shoulder: "48", sleeve: "24", length: "74" },
  { size: "XXL", chest: "117-124", shoulder: "50", sleeve: "25", length: "76" },
];

const hoodies: TopRow[] = [
  { size: "XS", chest: "86-90", shoulder: "42", sleeve: "62", length: "66" },
  { size: "S", chest: "91-96", shoulder: "44", sleeve: "63", length: "68" },
  { size: "M", chest: "97-102", shoulder: "46", sleeve: "64", length: "70" },
  { size: "L", chest: "103-108", shoulder: "48", sleeve: "65", length: "72" },
  { size: "XL", chest: "109-116", shoulder: "50", sleeve: "66", length: "74" },
  { size: "XXL", chest: "117-124", shoulder: "52", sleeve: "67", length: "76" },
];

const jeans: BottomRow[] = [
  { size: "XS", waist: "70-74", hips: "88-92", inseam: "78" },
  { size: "S", waist: "75-79", hips: "93-97", inseam: "80" },
  { size: "M", waist: "80-84", hips: "98-103", inseam: "82" },
  { size: "L", waist: "85-90", hips: "104-109", inseam: "82" },
  { size: "XL", waist: "91-97", hips: "110-116", inseam: "84" },
  { size: "XXL", waist: "98-104", hips: "117-123", inseam: "84" },
];

const jackets: JacketRow[] = [
  { size: "XS", chest: "96-100", shoulder: "43", sleeve: "63", length: "68" },
  { size: "S", chest: "101-106", shoulder: "45", sleeve: "64", length: "70" },
  { size: "M", chest: "107-112", shoulder: "47", sleeve: "65", length: "72" },
  { size: "L", chest: "113-118", shoulder: "49", sleeve: "66", length: "74" },
  { size: "XL", chest: "119-126", shoulder: "51", sleeve: "67", length: "76" },
  { size: "XXL", chest: "127-134", shoulder: "53", sleeve: "68", length: "78" },
];

const caps: CapRow[] = [
  { size: "S/M", head: "55-57" },
  { size: "L/XL", head: "58-61" },
];

const measureSteps: MeasureStep[] = [
  {
    label: "01",
    title: "Chest",
    text: "Measure around the fullest part of the chest, keeping the tape level under the arms.",
  },
  {
    label: "02",
    title: "Waist",
    text: "Measure around the natural waist, just above the belly button. Keep the tape snug, not tight.",
  },
  {
    label: "03",
    title: "Hips",
    text: "Stand with feet together and measure around the fullest part of the hips.",
  },
  {
    label: "04",
    title: "Inseam",
    text: "Measure from the crotch down the inside of the leg to the ankle bone.",
  },
  {
    label: "05",
    title: "Shoulder and sleeve",
    text: "Shoulder is measured seam to seam across the back. Sleeve runs from the shoulder seam to the wrist.",
  },
  {
    label: "06",
    title: "Head",
    text: "For caps, measure around the head just above the ears and eyebrows.",
  },
];

const conversionColumns: Column<ConversionRow>[] = [
  { key: "size", label: "Size" },
  { key: "eu", label: "EU" },
  { key: "uk", label: "UK" },
  { key: "us", label: "US" },
  { key: "jeans", label: "Jeans" },
];

const tshirtColumns: Column<TopRow>[] = [
  { key: "size", label: "Size" },
  { key: "chest", label: "Body chest (cm)" },
  { key: "shoulder", label: "Shoulder (cm)" },
  { key: "sleeve", label: "Sleeve (cm)" },
  { key: "length", label: "Garment length (cm)" },
];

const hoodieColumns: Column<TopRow>[] = [
  { key: "size", label: "Size" },
  { key: "chest", label: "Body chest (cm)" },
  { key: "shoulder", label: "Shoulder (cm)" },
  { key: "sleeve", label: "Sleeve (cm)" },
  { key: "length", label: "Garment length (cm)" },
];

const jeansColumns: Column<BottomRow>[] = [
  { key: "size", label: "Size" },
  { key: "waist", label: "Body waist (cm)" },
  { key: "hips", label: "Body hips (cm)" },
  { key: "inseam", label: "Inseam (cm)" },
];

const jacketColumns: Column<JacketRow>[] = [
  { key: "size", label: "Size" },
  { key: "chest", label: "Garment chest (cm)" },
  { key: "shoulder", label: "Shoulder (cm)" },
  { key: "sleeve", label: "Sleeve (cm)" },
  { key: "length", label: "Garment length (cm)" },
];

const capColumns: Column<CapRow>[] = [
  { key: "size", label: "Size" },
  { key: "head", label: "Head circumference (cm)" },
];

const primaryButtonClass =
  "inline-flex items-center gap-2 rounded-full bg-yellow-500 px-4 py-2 text-sm font-medium tracking-wider text-white uppercase duration-200 hover:bg-yellow-600 sm:px-6 sm:py-3";

interface SizeTableProps<T extends { size: string }> {
  columns: Column<T>[];
  rows: T[];
}

/** Renders a size chart with horizontal scroll on smaller screens. */
const SizeTable = <T extends { size: string }>({
  columns,
  rows,
}: SizeTableProps<T>) => {
  return (
    <div className="overflow-x-auto">
      <table
        className={`w-full text-left text-sm ${
          columns.length > 2 ? "min-w-xl" : ""
        }`}
      >
        <thead>
          <tr className="border-b border-neutral-200">
            {columns.map((column) => (
              <th key={String(column.key)} className="py-2 pr-4 font-medium">
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.size} className="border-b border-neutral-100">
              {columns.map((column) => (
                <td key={String(column.key)} className="py-2 pr-4">
                  {String(row[column.key])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const SizeGuidePage = () => {
  return (
    <main>
      <header className="relative border-b border-black/10 bg-black/5 py-20">
        <img
          src="/images/fashion.webp"
          alt="Fashion"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-black/70 to-black/70 sm:from-black/90 sm:to-black/20" />
        <Container className="grid items-center gap-6 py-8 md:grid-cols-2 md:gap-10 md:py-10">
          <div className="z-10 space-y-3 text-white">
            <p className="mb-1 text-sm font-medium tracking-wider uppercase">
              Help
            </p>
            <h1 className="text-3xl font-bold md:text-5xl">Size guide</h1>
            <p className="max-w-md text-sm md:text-base">
              All measurements are in centimeters. Body sizes describe you.
              Garment sizes describe the piece laid flat or as worn.
            </p>
          </div>
        </Container>
      </header>

      <section className="py-10 sm:py-16">
        <Container className="max-w-5xl space-y-6">
          <div className="space-y-2">
            <p className="text-sm font-medium tracking-wider uppercase md:text-base">
              Before you measure
            </p>
            <h2 className="text-2xl font-bold md:text-4xl">How to measure</h2>
            <p className="max-w-2xl text-sm text-neutral-600 md:text-base">
              Use a soft tape and wear light clothing. If you are between sizes,
              choose the larger one for a more relaxed fit. For oversized
              hoodies, stay with your usual size unless you want a closer cut.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {measureSteps.map((step) => (
              <article
                key={step.label}
                className="border-t border-neutral-200 pt-5"
              >
                <p className="text-xs font-medium tracking-wider text-neutral-500 uppercase">
                  {step.label}
                </p>
                <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-neutral-600">{step.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-neutral-200 bg-black/5 py-10 sm:py-16">
        <Container className="max-w-5xl space-y-4">
          <div className="space-y-2">
            <p className="text-sm font-medium tracking-wider uppercase md:text-base">
              Conversion
            </p>
            <h2 className="text-2xl font-bold md:text-4xl">Size chart</h2>
            <p className="text-sm text-neutral-600 md:text-base">
              Letter sizes match EU, UK, US, and jeans waist sizes used in the
              store.
            </p>
          </div>
          <SizeTable columns={conversionColumns} rows={conversion} />
        </Container>
      </section>

      <section className="py-10 sm:py-16">
        <Container className="max-w-5xl space-y-12">
          <div className="space-y-3">
            <h2 className="text-lg font-semibold uppercase">T-shirts</h2>
            <p className="text-sm text-neutral-600">
              Chest is a body measurement. Shoulder, sleeve, and length are
              garment measurements for a regular fit.
            </p>
            <SizeTable columns={tshirtColumns} rows={tshirts} />
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold uppercase">Hoodies</h2>
            <p className="text-sm text-neutral-600">
              Sleeve length is measured from the shoulder seam to the cuff.
              Oversized styles such as the beige hoodie already include extra
              room, so size down only if you want a closer fit.
            </p>
            <SizeTable columns={hoodieColumns} rows={hoodies} />
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold uppercase">Jeans</h2>
            <p className="text-sm text-neutral-600">
              Waist and hips are body measurements. Inseam is the garment length
              from crotch to hem.
            </p>
            <SizeTable columns={jeansColumns} rows={jeans} />
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold uppercase">Jackets</h2>
            <p className="text-sm text-neutral-600">
              Jacket chest is a garment measurement, taken to allow a layer
              underneath. Length is measured from the high point of the shoulder
              to the hem.
            </p>
            <SizeTable columns={jacketColumns} rows={jackets} />
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold uppercase">Accessories</h2>
            <p className="text-sm text-neutral-600">
              Caps use head circumference. If you are between S/M and L/XL,
              choose the larger size.
            </p>
            <SizeTable columns={capColumns} rows={caps} />
          </div>
        </Container>
      </section>

      <section className="border-t border-neutral-200 bg-black/5 py-10 sm:py-16">
        <Container className="flex max-w-5xl flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-2">
            <p className="text-sm font-medium tracking-wider uppercase md:text-base">
              Still unsure
            </p>
            <h2 className="text-2xl font-bold md:text-4xl">
              Ask us about fit
            </h2>
            <p className="max-w-lg text-sm text-neutral-600 md:text-base">
              Write with your measurements or the piece you are looking at, and
              we will help you choose a size.
            </p>
          </div>
          <Link to="/contact" className={primaryButtonClass}>
            Contact
            <ArrowRight className="size-4" />
          </Link>
        </Container>
      </section>
    </main>
  );
};

export default SizeGuidePage;
