"use client";

const PrintButton = () => {
  return (
    <button type="button" className="btn btn-primary no-print" onClick={() => window.print()}>
      Print or save PDF
    </button>
  );
};

export default PrintButton;
