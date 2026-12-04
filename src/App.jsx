import { useEffect, useState } from 'react'
import { Link, Route, Routes } from 'react-router'
import Header from './components/Header.jsx'
import WeatherPanel from './components/WeatherPanel.jsx'
import CatalogPage from './pages/CatalogPage.jsx'
import PlansPage from './pages/PlansPage.jsx'
import { readList, saveList } from './storage.js'

const favoritesKey = 'qalaquest-favorites-v1'
const plansKey = 'qalaquest-plans-v1'

export default function App() {
  const [favoriteIds, setFavoriteIds] = useState(() => readList(favoritesKey))
  const [plans, setPlans] = useState(() => readList(plansKey))
  const [storageError, setStorageError] = useState(false)

  useEffect(() => {
    const favoritesSaved = saveList(favoritesKey, favoriteIds)
    const plansSaved = saveList(plansKey, plans)
    setStorageError(!favoritesSaved || !plansSaved)
  }, [favoriteIds, plans])

  function toggleFavorite(id) {
    setFavoriteIds((previous) =>
      previous.includes(id)
        ? previous.filter((favoriteId) => favoriteId !== id)
        : [...previous, id],
    )
  }

  function addPlan(title, cityId) {
    const plan = { id: crypto.randomUUID(), title, cityId }
    setPlans((previous) => [...previous, plan])
  }

  function removePlan(id) {
    setPlans((previous) => previous.filter((plan) => plan.id !== id))
  }

  return (
    <>
      <Header />
      <main className="container main-content">
        {storageError && (
          <p role="status" className="error">Браузер не сохранил изменения. Сейчас они доступны в этой вкладке.</p>
        )}
        <Routes>
          <Route
            path="/"
            element={
              <CatalogPage
                favoriteIds={favoriteIds}
                plans={plans}
                onToggle={toggleFavorite}
                onAddPlan={addPlan}
              />
            }
          />
          <Route path="/weather" element={
            <>
              <h1 className="page-title">Погода</h1>
              <WeatherPanel />
            </>
          } />
          <Route path="/plans" element={
            <PlansPage
              favoriteIds={favoriteIds}
              plans={plans}
              onToggle={toggleFavorite}
              onAdd={addPlan}
              onRemove={removePlan}
            />
          } />
          <Route path="*" element={
            <section className="panel stack">
              <h1 className="page-title">Страница не найдена</h1>
              <div><Link className="button" to="/">К каталогу квестов</Link></div>
            </section>
          } />
        </Routes>
      </main>
    </>
  )
}
