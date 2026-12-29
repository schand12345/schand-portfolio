import { useState } from 'react'

// Click or tap a component to pin it; hovering or focusing previews one.
export default function InteractiveDiagram({ design }) {
  const { nodes, links, cloud, cloudLabel } = design
  const [selected, setSelected] = useState(nodes[0].id)
  const [preview, setPreview] = useState(null)
  const activeId = preview ?? selected
  const all = [...nodes, ...cloud]
  const active = all.find((node) => node.id === activeId)
  const byId = (id) => nodes.find((node) => node.id === id)
  const connected = new Set(links.filter((link) => link.includes(activeId)).flat())

  const handlers = (id) => ({
    type: 'button',
    'aria-pressed': selected === id,
    onClick: () => setSelected(id),
    onPointerEnter: (event) => event.pointerType === 'mouse' && setPreview(id),
    onPointerLeave: () => setPreview(null),
    onFocus: () => setPreview(id),
    onBlur: () => setPreview(null),
  })

  const look = (id) =>
    id === activeId
      ? 'border-forest bg-forest text-white shadow-lg'
      : connected.has(id)
        ? 'border-(--accent) bg-(--soft)'
        : 'border-(--line) bg-(--surface)'

  return (
    <div>
      <p className="mb-3 text-sm text-(--muted)">Click or hover a component to follow the flow.</p>
      <div className="relative h-[26rem]">
        <svg className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {links.map(([from, to]) => {
            const on = from === activeId || to === activeId
            const a = byId(from)
            const b = byId(to)
            return (
              <path
                key={from + to}
                d={`M${a.x} ${a.y} C${a.x} ${(a.y + b.y) / 2} ${b.x} ${(a.y + b.y) / 2} ${b.x} ${b.y}`}
                fill="none"
                stroke={on ? 'var(--accent)' : 'var(--line)'}
                strokeWidth={on ? 3 : 1.5}
                vectorEffect="non-scaling-stroke"
                className={on ? 'flow-line' : undefined}
              />
            )
          })}
        </svg>
        {nodes.map((node) => (
          <button
            key={node.id}
            {...handlers(node.id)}
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
            className={`absolute flex min-h-14 w-[44%] max-w-52 -translate-1/2 cursor-pointer items-center justify-center rounded-2xl border-2 px-2 py-2 text-center text-sm font-medium transition-colors ${look(node.id)}`}
          >
            {node.name}
          </button>
        ))}
      </div>

      <h3 className="mt-5 text-sm font-semibold text-(--muted)">{cloudLabel}</h3>
      <div className="mt-2 flex flex-wrap gap-2">
        {cloud.map((service) => (
          <button key={service.id} {...handlers(service.id)} className={`cursor-pointer rounded-full border-2 px-3 py-1 text-sm font-medium transition-colors ${look(service.id)}`}>
            {service.name}
          </button>
        ))}
      </div>

      <div aria-live="polite" className="mt-4 min-h-28 rounded-2xl bg-(--soft) p-4">
        <p className="font-semibold">{active.name}</p>
        <p className="mt-1">{active.text}</p>
      </div>
    </div>
  )
}
