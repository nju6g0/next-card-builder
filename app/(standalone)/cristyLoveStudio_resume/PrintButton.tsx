"use client";

export default function PrintButton() {
  return (
    <button
      className="rounded-full bg-[#414a36] px-[18px] py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#626b4f]"
      onClick={() => window.print()}
      type="button"
    >
      列印 / 另存為 PDF
    </button>
  );
}
