"use client";

const PrintButton = () => {
  return (
    <button type="button" className="btn btn-ghost no-print" onClick={() => window.print()}>
      Print CV
    </button>
  );
};

export default PrintButton;
