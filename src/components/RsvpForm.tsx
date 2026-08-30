import { useState, type FormEvent } from 'react'
import { event } from '../data/event'

type Attendance = 'yes' | 'no' | ''
type Accommodation = 'yes' | 'no' | ''
type Status = 'idle' | 'sending' | 'success' | 'error'

const MAX_PEOPLE = 20

const emptyForm = {
  phone: '',
  attendance: '' as Attendance,
  accommodation: '' as Accommodation,
  totalPeople: 1,
  people: [''],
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
    if (!form.phone.trim() || !form.attendance || form.people.some((person) => !person.trim())) {
      setStatus('error')
      setMessage('Te rugăm să completezi numele persoanelor, numărul de telefon și confirmarea.')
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
      name: form.people[0].trim(),
      phone: form.phone.trim(),
      attendance: form.attendance === 'yes' ? 'Da' : 'Nu',
      accommodation: attending ? (form.accommodation === 'yes' ? 'Da' : 'Nu') : '',
      totalPeople: attending ? form.totalPeople : 0,
      people: form.people.map((person) => person.trim()),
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
    <section id="rsvp" className="bg-cream px-6 py-16 md:px-8 md:py-20">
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
            <label className="flex items-center gap-3 rounded-xl border border-gold/30 bg-ivory px-4 py-3">
              <input
                type="radio"
                name="attendance"
                checked={form.attendance === 'yes'}
                onChange={() => setForm((current) => ({ ...current, attendance: 'yes' }))}
              />
              Vin cu mare drag!
            </label>
            <label className="flex items-center gap-3 rounded-xl border border-gold/30 bg-ivory px-4 py-3">
              <input
                type="radio"
                name="attendance"
                checked={form.attendance === 'no'}
                onChange={() =>
                  setForm((current) => ({
                    ...current,
                    attendance: 'no',
                    totalPeople: 1,
                    people: [current.people[0] ?? ''],
                  }))
                }
              />
              Din păcate nu pot ajunge, dar sunt alături de voi cu gândul.
            </label>
          </fieldset>

          {attending ? (
            <NumberField
              label="Total persoane"
              value={form.totalPeople}
              min={1}
              max={MAX_PEOPLE}
              onChange={(totalPeople) =>
                setForm((current) => ({
                  ...current,
                  totalPeople,
                  people: Array.from(
                    { length: totalPeople },
                    (_, index) => current.people[index] ?? '',
                  ),
                }))
              }
            />
          ) : null}

          <div className="space-y-3">
            <p className="text-sm font-medium">
              {attending ? 'Persoanele care vor participa' : 'Nume și prenume'}
            </p>
            {form.people.map((person, index) => (
              <label key={index} className="block">
                {attending ? (
                  <span className="mb-2 block text-sm text-muted">Persoana {index + 1}</span>
                ) : null}
                <input
                  required
                  value={person}
                  onChange={(e) =>
                    setForm((current) => ({
                      ...current,
                      people: current.people.map((name, personIndex) =>
                        personIndex === index ? e.target.value : name,
                      ),
                    }))
                  }
                  className="w-full rounded-xl border border-gold/30 bg-ivory px-4 py-3 outline-none focus:border-ink"
                  placeholder="Nume și prenume"
                />
              </label>
            ))}
          </div>

          <label className="block">
            <span className="mb-2 block text-sm font-medium">Număr de telefon</span>
            <input
              required
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={form.phone}
              onChange={(e) => setForm((current) => ({ ...current, phone: e.target.value }))}
              className="w-full rounded-xl border border-gold/30 bg-ivory px-4 py-3 outline-none focus:border-ink"
              placeholder="07xx xxx xxx"
            />
          </label>

          {attending ? (
            <>

              <fieldset className="space-y-3">
                <legend className="mb-2 text-sm font-medium">Ai nevoie de cazare?</legend>
                <div className="flex gap-3">
                  {(['yes', 'no'] as const).map((value) => (
                    <label
                      key={value}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gold/30 bg-ivory px-4 py-3"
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
              className="min-h-28 w-full rounded-xl border border-gold/30 bg-ivory px-4 py-3 outline-none focus:border-ink"
              placeholder="Ai vreo alergie alimentară sau o dietă specifică? Te rugăm să ne scrii aici."
            />
          </label>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full rounded-full bg-ink px-8 py-3 text-sm uppercase tracking-widest text-ivory hover:bg-gold hover:text-ink disabled:opacity-60"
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
  min = 0,
  max,
  onChange,
}: {
  label: string
  value: number
  min?: number
  max?: number
  onChange: (value: number) => void
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-gold/30 bg-ivory px-4 py-3">
      <span>{label}</span>
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="h-8 w-8 rounded-full border border-gold/40"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label={`Scade ${label}`}
        >
          −
        </button>
        <span className="w-6 text-center tabular-nums">{value}</span>
        <button
          type="button"
          className="h-8 w-8 rounded-full border border-gold/40"
          onClick={() => onChange(max === undefined ? value + 1 : Math.min(max, value + 1))}
          disabled={max !== undefined && value >= max}
          aria-label={`Adaugă ${label}`}
        >
          +
        </button>
      </div>
    </div>
  )
}
