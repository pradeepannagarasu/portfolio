type WorkflowProps = {
  steps: string[];
};

const Workflow = ({ steps }: WorkflowProps) => {
  return (
    <ol className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {steps.map((step, index) => (
        <li key={step} className="relative panel p-4">
          <p className="font-mono text-[11px] text-[var(--lime)]">
            {String(index + 1).padStart(2, "0")}
          </p>
          <p className="mt-2 text-sm leading-6">{step}</p>
          {index < steps.length - 1 ? (
            <span className="pointer-events-none absolute -right-2 top-1/2 hidden h-px w-4 bg-[var(--lime)]/40 xl:block" />
          ) : null}
        </li>
      ))}
    </ol>
  );
};

export default Workflow;
