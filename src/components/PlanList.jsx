import { cities } from '../data/cities.js'

export default function PlanList({ plans, onRemove }) {
  if (plans.length === 0) return <p className="muted">Планов пока нет.</p>

  return (
    <ul className="item-list">
      {plans.map((plan) => (
        <li key={plan.id}>
          <div className="item-copy">
            <p><strong>{plan.title}</strong></p>
            <p className="muted">{cities.find((city) => city.id === plan.cityId)?.name ?? 'Город не указан'}</p>
          </div>
          <button
            className="button button--outline"
            type="button"
            aria-label={`Удалить план «${plan.title}»`}
            onClick={() => onRemove(plan.id)}
          >
            Удалить
          </button>
        </li>
      ))}
    </ul>
  )
}
