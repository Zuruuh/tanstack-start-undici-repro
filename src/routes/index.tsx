import { createFileRoute } from '@tanstack/react-router'
import { doFetch } from '~/action'

export const Route = createFileRoute('/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <main>
      <h1>Hello world!</h1>
      <button onClick={() => doFetch()}>Test</button>
    </main>
  )
}

