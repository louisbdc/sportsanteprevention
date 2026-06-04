import { useState } from 'react'

/**
 * Bande « contact rapide » orange — un des 3 manques pointés dans le brief
 * (formulaire de rappel accessible en haut de page).
 */
export default function QuickContact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    // Maquette : à brancher sur un vrai endpoint (email / CRM).
    setSent(true)
  }

  return (
    <section className="qc" id="contact2">
      <div className="wrap">
        <div className="qt">
          {sent ? '✓ Merci, on vous rappelle très vite !' : 'Un besoin ? On vous rappelle.'}
        </div>
        {!sent && (
          <form onSubmit={handleSubmit}>
            <input required placeholder="Votre nom" aria-label="Votre nom" />
            <input required type="tel" placeholder="Téléphone" aria-label="Téléphone" />
            <select aria-label="Vous êtes">
              <option>Je suis une entreprise</option>
              <option>Je suis un particulier</option>
            </select>
            <button className="btn" type="submit">
              Être rappelé →
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
