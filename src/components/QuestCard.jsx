export default function QuestCard({ quest, isFavorite, isPlanned, onToggle, onAddPlan }) {
  return (
    <article className={`quest-card quest-card--${quest.tone}`}>
      <p className="card-meta">{quest.city} <span aria-hidden="true">·</span> {quest.minutes} мин</p>
      <h3>{quest.title}</h3>
      <p>{quest.description}</p>
      <div className="card-actions">
        <button
          type="button"
          className="button button--outline"
          aria-label={`В избранное: ${quest.title}`}
          aria-pressed={isFavorite}
          onClick={() => onToggle(quest.id)}
        >
          {isFavorite ? 'В избранном' : 'В избранное'}
        </button>
        {onAddPlan && (
          <button
            type="button"
            className="button"
            aria-label={`Добавить в мой план: ${quest.title}`}
            onClick={() => onAddPlan(quest.title, quest.cityId)}
          >
            {isPlanned ? 'Ещё раз в план' : 'В мой план'}
          </button>
        )}
      </div>
    </article>
  )
}
