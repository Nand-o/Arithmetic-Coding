export default function Footer() {
  return (
    <div className="mt-12 p-6 bg-slate-100 rounded-lg border border-slate-300">
      <p className="text-sm text-slate-600 text-center">
        <span className="font-semibold">Arithmetic Coding</span> is a lossless data
        compression technique that assigns a single number within an interval [0, 1)
        to represent an entire input sequence. This calculator demonstrates the core
        concepts used in information theory for optimal prefix-free coding.
      </p>
    </div>
  );
}
