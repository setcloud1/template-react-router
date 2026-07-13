# SetCloud React Router App

A SetCloud-maintained full-stack React starter using React Router 7 and Vite. It supports server rendering without Next.js or any Vercel application SDK.

## Run locally

```bash
npm ci
npm run dev
```

Verify the same contract used in CI:

```bash
npm run typecheck
npm test
npm run build
docker build -t setcloud-react-router .
docker run --rm -p 3000:3000 setcloud-react-router
curl http://localhost:3000/health
```

The service listens on `PORT` and defaults to `3000`. Store credentials in SetCloud Secrets Vault; do not commit `.env` files.

## SetCloud

Clone this repository from **Projects > New Project > Templates**, grant the SetCloud GitHub App access, and deploy the pending project. See the [template guide](https://setcloud.com/docs/deployments/template-react-router).

## License

MIT. See [LICENSE](LICENSE) and [NOTICE](NOTICE).
