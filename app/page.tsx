import { Suspense } from 'react'
import Celebration from './celebration'

export const dynamic = 'force-dynamic'

async function getPublishedCount(): Promise<number | null> {
  try {
    const response = await fetch(
      'https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1',
      { cache: 'no-store', signal: AbortSignal.timeout(8000) },
    )
    if (!response.ok) return null

    const total = response.headers.get('x-pagination-total-rows')
    if (total === null || !/^\d+$/.test(total)) return null

    const count = Number(total)
    return Number.isSafeInteger(count) ? count : null
  } catch {
    return null
  }
}

async function PublishedCount() {
  const total = await getPublishedCount()

  if (total === null) {
    return <p>Não foi possível consultar o total de conteúdos agora. Tente novamente mais tarde.</p>
  }

  return (
    <>
      <strong>{total.toLocaleString('pt-BR')}</strong>
      <p>conteúdos publicados no TabNews</p>
    </>
  )
}

export default function Home() {
  return (
    <main className="construction">
      <Celebration />
      <section className="construction-card" aria-labelledby="title">
        <span className="brand">TabNews</span>
        <p className="status"><span aria-hidden="true" /> Uma nova versão está chegando</p>
        <h1 id="title">Em construção<span>.</span></h1>
        <p className="description">
          Esamos neste exato momento reconstruindo o TabNews, um lugar na internet para quem trabalha com tecnologia e precisa consumir conteúdos com o valor concreto
        </p>
        <div className="stat" aria-live="polite">
          <Suspense fallback={
            <>
              <strong aria-label="Carregando total de conteúdos">…</strong>
              <p>conteúdos publicados no TabNews</p>
            </>
          }>
            <PublishedCount />
          </Suspense>
        </div>
        <a className="official-link" href="https://www.tabnews.com.br/">
          Visitar o TabNews oficial <span aria-hidden="true">↗</span>
        </a>
      </section>
    </main>
  )
}
