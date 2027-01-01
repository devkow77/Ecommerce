import { Container } from "../components";

const tops = [
  { size: "XS", chest: "86-90", length: "66" },
  { size: "S", chest: "91-96", length: "68" },
  { size: "M", chest: "97-102", length: "70" },
  { size: "L", chest: "103-108", length: "72" },
  { size: "XL", chest: "109-116", length: "74" },
];

const bottoms = [
  { size: "XS", waist: "70-74", inseam: "78" },
  { size: "S", waist: "75-79", inseam: "80" },
  { size: "M", waist: "80-84", inseam: "82" },
  { size: "L", waist: "85-90", inseam: "82" },
  { size: "XL", waist: "91-97", inseam: "84" },
];

const SizeGuidePage = () => {
  return (
    <main className="min-h-screen py-12">
      <Container className="max-w-3xl space-y-10">
        <div className="space-y-3">
          <p className="text-sm font-medium tracking-wider uppercase md:text-base">
            Help
          </p>
          <h1 className="text-2xl font-bold md:text-4xl">Size guide</h1>
          <p className="text-neutral-600">
            Measurements are in centimeters. If you are between sizes, choose
            the larger one for a more relaxed fit.
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold uppercase">Tops</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-neutral-200">
                  <th className="py-2 pr-4 font-medium">Size</th>
                  <th className="py-2 pr-4 font-medium">Chest</th>
                  <th className="py-2 font-medium">Length</th>
                </tr>
              </thead>
              <tbody>
                {tops.map((row) => (
                  <tr key={row.size} className="border-b border-neutral-100">
                    <td className="py-2 pr-4">{row.size}</td>
                    <td className="py-2 pr-4">{row.chest}</td>
                    <td className="py-2">{row.length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold uppercase">Bottoms</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-neutral-200">
                  <th className="py-2 pr-4 font-medium">Size</th>
                  <th className="py-2 pr-4 font-medium">Waist</th>
                  <th className="py-2 font-medium">Inseam</th>
                </tr>
              </thead>
              <tbody>
                {bottoms.map((row) => (
                  <tr key={row.size} className="border-b border-neutral-100">
                    <td className="py-2 pr-4">{row.size}</td>
                    <td className="py-2 pr-4">{row.waist}</td>
                    <td className="py-2">{row.inseam}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </Container>
    </main>
  );
};

export default SizeGuidePage;
