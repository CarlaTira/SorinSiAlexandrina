import { useState, type FormEvent } from 'react'
import { event } from '../data/event'

type Attendance = 'yes' | 'no' | ''
type Partner = 'yes' | 'no' | ''
type Accommodation = 'yes' | 'no' | ''
type Status = 'idle' | 'sending' | 'success' | 'error'

const emptyForm = {
  name: '',
  phone: '',
  attendance: '' as Attendance,
  partner: '' as Partner,
  accommodation: '' as Accommodation,
  children: 0,
  menuStandard: 0,
  menuVegetarian: 0,
  menuLent: 0,
  notes: '',
}

export function RsvpForm() {
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')

  const attending = form.attendance === 'yes'
  const endpoint = import.meta.env.VITE_RSVP_WEBAPP_URL

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim() || !form.attendance) {
      setStatus('error')
      setMessage('Te rugăm să completezi numele, numărul de telefon și confirmarea.')
      return
    }
    if (attending && !form.accommodation) {
      setStatus('error')
      setMessage('Te rugăm să ne spui dacă ai nevoie de cazare.')
      return
    }
    if (!endpoint) {
      setStatus('error')
      setMessage('Formularul nu este încă conectat. Adaugă VITE_RSVP_WEBAPP_URL în .env')
      return
    }

    setStatus('sending')
    setMessage('')

    const payload = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      attendance: form.attendance === 'yes' ? 'Da' : 'Nu',
      partner: attending ? (form.partner === 'yes' ? 'Da' : 'Nu') : '',
      accommodation: attending ? (form.accommodation === 'yes' ? 'Da' : 'Nu') : '',
      children: attending ? form.children : 0,
      menuStandard: attending ? form.menuStandard : 0,
      menuVegetarian: attending ? form.menuVegetarian : 0,
      menuLent: attending ? form.menuLent : 0,
      notes: form.notes.trim(),
    }

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      })
      if (!response.ok) throw new Error('request failed')
      setStatus('success')
      setMessage('Mulțumim! Răspunsul tău a fost înregistrat.')
      setForm(emptyForm)
    } catch {
      setStatus('error')
      setMessage('Nu am putut trimite răspunsul. Te rugăm să încerci din nou.')
    }
  }

  return (
    <section id="rsvp" className="bg-ivory px-6 py-16 md:px-8 md:py-20">
      <div className="mx-auto max-w-xl">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold-dark">RSVP</p>
          <h2 className="metallic-title mt-3 font-serif text-4xl md:text-5xl">Confirmă prezența</h2>
          <p className="mt-4 text-muted">
            Vă rugăm să confirmați prezența până la data de {event.date.rsvpDeadline}
          </p>
        </div>

        <form onSubmit={onSubmit} className="mt-8 space-y-5">
          <fieldset className="space-y-3">
            <legend className="mb-2 text-sm font-medium">Vei fi alături de noi?</legend>
            <label className="flex items-center gap-3 rounded-xl border border-gold/30 bg-cream/50 px-4 py-3">
              <input
                type="radio"
                name="attendance"
                checked={form.attendance === 'yes'}
                onChange={() => setForm((current) => ({ ...current, attendance: 'yes' }))}
              />
              Vin cu mare drag!
            </label>
            <label className="flex items-center gap-3 rounded-xl border border-gold/30 bg-cream/50 px-4 py-3">
              <input
                type="radio"
                name="attendance"
                checked={form.attendance === 'no'}
                onChange={() => setForm((current) => ({ ...current, attendance: 'no' }))}
              />
              Din păcate nu pot ajunge, dar sunt alături de voi cu gândul.
            </label>
          </fieldset>

          <label className="block">
            <span className="mb-2 block text-sm font-medium">Numele complet</span>
            <input
              required
              value={form.name}
              onChange={(e) => setForm((current) => ({ ...current, name: e.target.value }))}
              className="w-full rounded-xl border border-gold/30 bg-white px-4 py-3 outline-none focus:border-gold"
              placeholder="Nume și prenume"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium">Număr de telefon</span>
            <input
              required
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={form.phone}
              onChange={(e) => setForm((current) => ({ ...current, phone: e.target.value }))}
              className="w-full rounded-xl border border-gold/30 bg-white px-4 py-3 outline-none focus:border-gold"
              placeholder="07xx xxx xxx"
            />
          </label>

          {attending ? (
            <>
              <fieldset className="space-y-3">
                <legend className="mb-2 text-sm font-medium">Vei veni alături de partener/parteneră?</legend>
                <div className="flex gap-3">
                  {(['yes', 'no'] as const).map((value) => (
                    <label
                      key={value}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gold/30 bg-cream/50 px-4 py-3"
                    >
                      <input
                        type="radio"
                        name="partner"
                        checked={form.partner === value}
                        onChange={() => setForm((current) => ({ ...current, partner: value }))}
                      />
                      {value === 'yes' ? 'Da' : 'Nu'}
                    </label>
                  ))}
                </div>
              </fieldset>

              <NumberField
                label="Număr copii"
                value={form.children}
                onChange={(children) => setForm((current) => ({ ...current, children }))}
              />

              <fieldset className="space-y-3">
                <legend className="mb-2 text-sm font-medium">Ai nevoie de cazare?</legend>
                <div className="flex gap-3">
                  {(['yes', 'no'] as const).map((value) => (
                    <label
                      key={value}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gold/30 bg-cream/50 px-4 py-3"
                    >
                      <input
                        type="radio"
                        name="accommodation"
                        checked={form.accommodation === value}
                        onChange={() =>
                          setForm((current) => ({ ...current, accommodation: value }))
                        }
                      />
                      {value === 'yes' ? 'Da' : 'Nu'}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div>
                <p className="mb-3 text-sm font-medium">Tip meniu</p>
                <div className="space-y-3">
                  <NumberField
                    label="Meniu standard"
                    value={form.menuStandard}
                    onChange={(menuStandard) => setForm((current) => ({ ...current, menuStandard }))}
                  />
                  <NumberField
                    label="Meniu vegetarian"
                    value={form.menuVegetarian}
                    onChange={(menuVegetarian) =>
                      setForm((current) => ({ ...current, menuVegetarian }))
                    }
                  />
                  <NumberField
                    label="Meniu de post"
                    value={form.menuLent}
                    onChange={(menuLent) => setForm((current) => ({ ...current, menuLent }))}
                  />
                </div>
              </div>
            </>
          ) : null}

          <label className="block">
            <span className="mb-2 block text-sm font-medium">Mențiuni speciale</span>
            <textarea
              value={form.notes}
              onChange={(e) => setForm((current) => ({ ...current, notes: e.target.value }))}
              className="min-h-28 w-full rounded-xl border border-gold/30 bg-white px-4 py-3 outline-none focus:border-gold"
              placeholder="Ai vreo alergie alimentară sau o dietă specifică? Te rugăm să ne scrii aici."
            />
          </label>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full rounded-full bg-gold px-8 py-3 text-sm uppercase tracking-widest text-ivory hover:bg-gold-dark disabled:opacity-60"
          >
            {status === 'sending' ? 'Se trimite…' : 'Trimite răspunsul'}
          </button>

          {message ? (
            <p className={`text-center text-sm ${status === 'success' ? 'text-gold-dark' : 'text-red-700'}`}>
              {message}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  )
}

function NumberField({
  label,
  value,
  onChange,
}: {
  label: string
  value: number
  onChange: (value: number) => void
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-gold/30 bg-cream/50 px-4 py-3">
      <span>{label}</span>
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="h-8 w-8 rounded-full border border-gold/40"
          onClick={() => onChange(Math.max(0, value - 1))}
          aria-label={`Scade ${label}`}
        >
          −
        </button>
        <span className="w-6 text-center tabular-nums">{value}</span>
        <button
          type="button"
          className="h-8 w-8 rounded-full border border-gold/40"
          onClick={() => onChange(value + 1)}
          aria-label={`Adaugă ${label}`}
        >
          +
        </button>
      </div>
    </div>
  )
}
