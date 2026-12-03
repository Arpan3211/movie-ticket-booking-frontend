import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { adminGetMovie, createMovie, updateMovie } from '@/modules/admin/api/movies'
import Field from '@/shared/components/Field'
import { PageHeader, Spinner } from '@/shared/components/ui'
import { MOVIE_CERTIFICATES, MOVIE_FORMATS } from '@/modules/admin/constants/movie'
import { toDateInput } from '@/shared/lib/format'

const list = (text) => [...new Set(text.split(',').map((s) => s.trim()).filter(Boolean))]

const EMPTY = {
  title: '',
  description: '',
  durationMinutes: '',
  releaseDate: '',
  certificate: 'UA',
  formats: ['2D'],
  languages: '',
  genres: '',
  director: '',
  cast: '',
  posterUrl: '',
  trailerUrl: '',
}

const fromMovie = (m) => ({
  title: m.title,
  description: m.description ?? '',
  durationMinutes: String(m.durationMinutes),
  releaseDate: toDateInput(m.releaseDate),
  certificate: m.certificate,
  formats: m.formats,
  languages: m.languages.join(', '),
  genres: m.genres.join(', '),
  director: m.director ?? '',
  cast: (m.cast ?? []).join(', '),
  posterUrl: m.posterUrl ?? '',
  trailerUrl: m.trailerUrl ?? '',
})

function Form({ movie }) {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [form, setForm] = useState(movie ? fromMovie(movie) : EMPTY)

  const mutation = useMutation({
    mutationFn: (body) => (movie ? updateMovie({ id: movie.id, ...body }) : createMovie(body)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-movies'] })
      queryClient.invalidateQueries({ queryKey: ['movies'] })
      queryClient.invalidateQueries({ queryKey: ['movie'] })
      navigate('/admin/movies')
    },
  })

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))
  const toggleFormat = (fmt) =>
    setForm((f) => ({ ...f, formats: f.formats.includes(fmt) ? f.formats.filter((x) => x !== fmt) : [...f.formats, fmt] }))
  const errors = mutation.error?.fieldErrors ?? {}

  const submit = (e) => {
    e.preventDefault()
    mutation.mutate({
      title: form.title,
      description: form.description,
      durationMinutes: Number(form.durationMinutes),
      releaseDate: form.releaseDate,
      certificate: form.certificate,
      formats: form.formats,
      languages: list(form.languages),
      genres: list(form.genres),
      director: form.director,
      cast: list(form.cast),
      posterUrl: form.posterUrl.trim(),
      trailerUrl: form.trailerUrl.trim(),
    })
  }

  return (
    <form className="panel form-grid" onSubmit={submit}>
      <Field className="span-2" label="Title" required maxLength={150} value={form.title} onChange={set('title')} error={errors.title} />
      <Field as="textarea" className="span-2" label="Description" rows={4} maxLength={2000} value={form.description} onChange={set('description')} error={errors.description} />

      <Field label="Duration (minutes)" type="number" min={1} max={600} required value={form.durationMinutes} onChange={set('durationMinutes')} error={errors.durationMinutes} />
      <Field label="Release date" type="date" required value={form.releaseDate} onChange={set('releaseDate')} error={errors.releaseDate} />

      <Field as="select" label="Certificate" value={form.certificate} onChange={set('certificate')} error={errors.certificate}>
        {MOVIE_CERTIFICATES.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </Field>
      <fieldset className="field">
        <legend className="field-label">Formats</legend>
        <div className="checks">
          {MOVIE_FORMATS.map((f) => (
            <label key={f} className="check">
              <input type="checkbox" checked={form.formats.includes(f)} onChange={() => toggleFormat(f)} /> {f}
            </label>
          ))}
        </div>
        {errors.formats && <small className="error">{errors.formats}</small>}
      </fieldset>

      <Field label="Languages" required hint="Comma separated, e.g. English, Hindi" value={form.languages} onChange={set('languages')} error={errors.languages} />
      <Field label="Genres" required hint="Comma separated, e.g. Action, Sci-Fi" value={form.genres} onChange={set('genres')} error={errors.genres} />

      <Field label="Director" maxLength={100} value={form.director} onChange={set('director')} error={errors.director} />
      <Field label="Cast" hint="Comma separated" value={form.cast} onChange={set('cast')} error={errors.cast} />

      <Field className="span-2" label="Poster image URL" type="url" placeholder="https://…" value={form.posterUrl} onChange={set('posterUrl')} error={errors.posterUrl} />
      <Field className="span-2" label="Trailer URL" type="url" placeholder="https://…" value={form.trailerUrl} onChange={set('trailerUrl')} error={errors.trailerUrl} />

      {mutation.isError && !Object.keys(errors).length && <p className="error span-2">{mutation.error.message}</p>}

      <div className="form-actions span-2">
        <Link to="/admin/movies" className="btn btn-ghost">
          Cancel
        </Link>
        <button className="btn" disabled={mutation.isPending}>
          {mutation.isPending ? 'Saving…' : movie ? 'Save changes' : 'Create movie'}
        </button>
      </div>
    </form>
  )
}

export default function MovieFormPage() {
  const { id } = useParams()
  const { data, isPending, error } = useQuery({
    queryKey: ['admin-movies', 'one', id],
    queryFn: () => adminGetMovie(id),
    enabled: Boolean(id),
  })

  return (
    <>
      <PageHeader title={id ? 'Edit movie' : 'Add movie'} />
      {id && isPending && <Spinner />}
      {id && error && <p className="error">{error.message}</p>}
      {/* key remounts the form when a different movie loads, so state resets */}
      {!id && <Form />}
      {id && data && <Form key={data.data.movie.id} movie={data.data.movie} />}
    </>
  )
}
