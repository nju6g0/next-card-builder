"use client";

export default function PrintButton() {
  return (
    <button
      className="rounded-full border border-soft-beige bg-white/80 px-4 py-2 text-sm font-bold text-deep-brown hover:bg-white"
      onClick={() => window.print()}
      type="button"
    >
      ⇩ 列印 / 另存 PDF
    </button>
  );
}
