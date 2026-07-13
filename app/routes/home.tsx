export function meta() {
  return [{ title: 'SetCloud React Router Starter' }];
}

export default function Home() {
  return (
    <main style={{ maxWidth: 760, margin: '0 auto', padding: '72px 24px' }}>
      <p style={{ color: '#0969da', fontWeight: 700 }}>SETCLOUD TEMPLATE</p>
      <h1 style={{ fontSize: 48, margin: '12px 0' }}>Full-stack React without platform lock-in.</h1>
      <p style={{ color: '#57606a', fontSize: 20, lineHeight: 1.6 }}>
        React Router 7 handles routes, server rendering, loaders, and actions. Vite handles development and builds.
      </p>
    </main>
  );
}
