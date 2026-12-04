import { useState } from 'react'
import Hero from '../components/Hero.jsx'
import QuestCard from '../components/QuestCard.jsx'
import { cities } from '../data/cities.js'
import { quests } from '../data/quests.js'

export default function CatalogPage({ favoriteIds, plans, onToggle, onAddPlan }) {
  const [selectedCity, setSelectedCity] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [planNotice, setPlanNotice] = useState('')

  const normalizedQuery = searchQuery.trim().toLowerCase()

  const visibleQuests = quests.filter((quest) => {
    const matchesCity = selectedCity === 'all' || quest.cityId === selectedCity
    const matchesSearch =
      normalizedQuery === '' || quest.title.toLowerCase().includes(normalizedQuery)
    return matchesCity && matchesSearch
  })

  function handleAddFromCard(title, cityId) {
    onAddPlan(title, cityId)
    setPlanNotice(`Квест «${title}» добавлен в раздел «Мои планы».`)
  }

  function handleResetFilters() {
    setSelectedCity('all')
    setSearchQuery('')
  }

  return (
    <>
      <Hero />
      <section className="stack" aria-labelledby="quests-heading">
        <div className="section-heading">
          <h2 id="quests-heading">Каталог квестов</h2>
          <p className="count" aria-live="polite">Избранное · {favoriteIds.length}</p>
        </div>

        <div className="panel catalog-controls">
          <div className="field-grid">
            <label className="field" htmlFor="catalog-city">
              Город
              <select
                id="catalog-city"
                value={selectedCity}
                onChange={(event) => setSelectedCity(event.target.value)}
              >
                <option value="all">Все города</option>
                {cities.map((city) => (
                  <option key={city.id} value={city.id}>{city.name}</option>
                ))}
              </select>
            </label>

            <label className="field" htmlFor="catalog-search">
              Поиск по названию
              <input
                id="catalog-search"
                type="search"
                placeholder="Например: охота"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
              />
            </label>
          </div>

          {(selectedCity !== 'all' || searchQuery !== '') && (
            <div className="catalog-controls-footer">
              <p className="muted" aria-live="polite">
                Показано квестов: {visibleQuests.length} из {quests.length}
              </p>
              <button
                type="button"
                className="button button--outline"
                onClick={handleResetFilters}
              >
                Очистить фильтры
              </button>
            </div>
          )}
        </div>

        {planNotice && (
          <p className="notice" role="status" aria-live="polite">{planNotice}</p>
        )}

        {visibleQuests.length === 0 ? (
          <div className="panel stack">
            <p className="muted">По вашему запросу квесты не найдены.</p>
            <div>
              <button
                type="button"
                className="button button--outline"
                onClick={handleResetFilters}
              >
                Показать все квесты
              </button>
            </div>
          </div>
        ) : (
          <div className="quest-grid">
            {visibleQuests.map((quest) => (
              <QuestCard
                key={quest.id}
                quest={quest}
                isFavorite={favoriteIds.includes(quest.id)}
                isPlanned={plans.some((plan) => plan.title === quest.title && plan.cityId === quest.cityId)}
                onToggle={onToggle}
                onAddPlan={handleAddFromCard}
              />
            ))}
          </div>
        )}
      </section>
    </>
  )
}
