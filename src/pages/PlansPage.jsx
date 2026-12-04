import { Link } from 'react-router'
import PlanForm from '../components/PlanForm.jsx'
import PlanList from '../components/PlanList.jsx'
import { quests } from '../data/quests.js'

export default function PlansPage({ favoriteIds, plans, onToggle, onAdd, onRemove }) {
  const favoriteQuests = quests.filter((quest) => favoriteIds.includes(quest.id))

  return (
    <>
      <h1 className="page-title">Мои планы</h1>
      <section className="panel stack" aria-labelledby="personal-plans">
        <h2 id="personal-plans">Личный список</h2>
        <PlanForm onAdd={onAdd} />
        <PlanList plans={plans} onRemove={onRemove} />
      </section>
      <section className="panel stack" aria-labelledby="favorites-heading">
        <h2 id="favorites-heading">Избранные квесты</h2>
        {favoriteQuests.length === 0 ? (
          <p className="muted">Сохрани идею в <Link to="/">каталоге квестов</Link>.</p>
        ) : (
          <ul className="item-list">
            {favoriteQuests.map((quest) => (
              <li key={quest.id}>
                <div className="item-copy">
                  <p><strong>{quest.title}</strong></p>
                  <p className="muted">{quest.city} · {quest.minutes} мин</p>
                </div>
                <button
                  className="button button--outline"
                  type="button"
                  aria-label={`Убрать из избранного «${quest.title}»`}
                  onClick={() => onToggle(quest.id)}
                >
                  Убрать
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  )
}
