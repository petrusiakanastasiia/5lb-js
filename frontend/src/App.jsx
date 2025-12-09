import React, { useEffect, useState } from 'react'
import DiaryForm from './components/DiaryForm'

export default function App() {
    const [entries, setEntries] = useState([])

    async function fetchEntries() {
        try {
            const res = await fetch(import.meta.env.VITE_API_URL + '/api/entries')
            const data = await res.json()
            setEntries(data)
        } catch (err) {
            console.error(err)
        }
    }

    useEffect(() => { fetchEntries() }, [])

    return (
        <div className="app">
            <h1>Читацький щоденник</h1>
            <DiaryForm onSaved={fetchEntries} />

            <section className="entries">
                <h2>Мої записи</h2>
                {entries.length === 0 ? <p>Записів поки що немає.</p> : (
                    <ul>
                        {entries.map(e => (
                            <li key={e._id} className="entry">
                                <strong>{e.title}</strong> — оцінка: {e.rating}
                                <p>{e.review}</p>
                                <small>{new Date(e.createdAt).toLocaleString()}</small>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </div>
    )
}