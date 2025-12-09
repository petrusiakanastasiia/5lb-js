import React, { useState } from 'react'

export default function DiaryForm({ onSaved }) {
    const [title, setTitle] = useState('')
    const [rating, setRating] = useState(7)
    const [review, setReview] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    async function handleSubmit(e) {
        e.preventDefault()
        setError(null)
        setLoading(true)

        try {
            const res = await fetch(import.meta.env.VITE_API_URL + '/api/entries', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, rating: Number(rating), review })
            })

            if (!res.ok) {
                const err = await res.json()
                throw new Error(err.error || 'Failed to save')
            }

            setTitle('')
            setRating(7)
            setReview('')
            if (onSaved) onSaved()
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <form className="diary-form" onSubmit={handleSubmit}>
            <label>
                Назва книги
                <input value={title} onChange={e => setTitle(e.target.value)} required />
            </label>

            <label>
                Оцінка (1-10)
                <input type="number" min="1" max="10" value={rating} onChange={e => setRating(e.target.value)} required />
            </label>

            <label>
                Відгук
                <textarea value={review} onChange={e => setReview(e.target.value)} required />
            </label>

            <button type="submit" disabled={loading}>{loading ? 'Збереження...' : 'Зберегти'}</button>

            {error && <p className="error">{error}</p>}
        </form>
    )
}