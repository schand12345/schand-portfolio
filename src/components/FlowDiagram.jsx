import { FiArrowDown } from 'react-icons/fi'

export default function FlowDiagram({ steps, label }) {
  return (
    <ol aria-label={label} className="flex flex-col items-center gap-2">
      {steps.map((step, index) => (
        <li key={step.join()} className="flex w-full flex-col items-center gap-2">
          {index > 0 && <FiArrowDown className="text-(--accent)" aria-hidden="true" />}
          {step.length === 1 ? (
            <div className="w-full max-w-sm rounded-2xl border border-(--line) bg-(--surface) px-4 py-3 text-center font-medium">
              {step[0]}
            </div>
          ) : (
            <ul
              aria-label="In parallel"
              className="grid w-full grid-cols-2 gap-2 rounded-2xl border border-dashed border-(--accent) p-2 md:auto-cols-fr md:grid-flow-col md:grid-cols-none"
            >
              {step.map((item) => (
                <li key={item} className="rounded-xl bg-(--soft) px-3 py-3 text-center text-sm font-medium">
                  {item}
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  )
}
