# Deploying this app — guide for coding agents

The files in this folder (`services.<env>.yaml`) describe what this app runs on the Mimir cluster. The cluster itself is configured in a separate repository, `bjornnorgaard/mimir`.

This app today (`cookiebookie` in the cluster repository):

| File here | Environment | Services | Sizing in `mimir` |
| --- | --- | --- | --- |
| `services.test.yaml` | test | `web` | `gitops/workloads/cookiebookie/values-test.yaml` |
| `services.yaml` | prod | `web` | `gitops/workloads/cookiebookie/values-prod.yaml` |

## What the cluster offers

Before designing a feature that needs something from the cluster (a database, file storage, a public URL, a secret, telemetry, a background worker, a helper container), read **`docs/app-capabilities.md` in the `mimir` repository**. It lists what is available, what is not, and whether you can do it here or need the cluster repo first.

- Sibling checkout: `../mimir/docs/app-capabilities.md` (adjust the path to where `mimir` is cloned)
- GitHub (private repo): https://github.com/bjornnorgaard/mimir/blob/main/docs/app-capabilities.md
- CLI: `gh api repos/bjornnorgaard/mimir/contents/docs/app-capabilities.md -H 'Accept: application/vnd.github.raw'`

If you cannot read it, ask the cluster operator rather than guessing.

## What you can change here

Anything about a service that already runs: image, ports, probes, non-secret `env`, `singleton`. Keep `tag:` directly under `image:` so CI can pin it.

## Adding a service or dependency

**Do not just add it here.** Every service must first be listed in the cluster repo, with its replica count and CPU / memory requests and limits. This includes internal helpers such as an image proxy, a cache or a worker. If you add one here first, deploys of this whole app stop until the cluster repo has it.

The same applies to anything the app needs from the cluster: a database, a storage bucket, a secret, a public hostname, access to something outside the app.

**If you can open the `mimir` repository:** open a pull request there.

1. Follow `docs/runbooks/app-operator-onboarding.md`.
2. For a new service, add `operator.services.<key>` with `replicaCount` and `resources` in `gitops/workloads/cookiebookie/values-<env>.yaml`, using the same `<key>` as here, for every environment that will run it. If its image is not from this app's own registry path, it must also be added to the allowed images.
3. Say in the pull request what the service does and why the app needs it.
4. Wait until it is merged, then change the files in this folder.

**If you cannot open the `mimir` repository:** contact the cluster operator. Tell them the service name, the image, its ports, which environments need it, what it needs to talk to and your best estimate of CPU and memory. Wait for their confirmation before changing the files in this folder.

Never put secret values in this repository.
