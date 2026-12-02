# Deploy v2 to a VPS

GitHub Actions validates v2, builds an amd64/arm64 Docker image, publishes it to GHCR with the commit SHA, smoke-tests it, and deploys it over SSH. The VPS pulls the same tag and runs a dedicated `portfolio-v2` Compose project. Deployments are serialized. A failed health check attempts to restore the previous image; the first deployment has no previous image to restore.

## Workflow jobs and artifacts

The workflow runs three dependent jobs: `validate`, `image`, and `deploy`. Validation uploads the checked-out commit as `v2-source`; the image job downloads it, publishes and smoke-tests the image, and uploads `v2-release` containing the image tag and deployment files. The deploy job downloads that artifact and uses production environment secrets to update the VPS. The image itself is stored in GHCR so the VPS can pull it. Artifacts expire after seven days; rerun the full workflow if they have expired.

## One-time VPS preparation

1. Check the VPS architecture (`uname -m`), existing proxy, active sites, and available ports. The image supports `x86_64` and `aarch64`. Keep the existing proxy and TLS configuration intact. Install Docker Engine and the Compose plugin if needed; verify `docker compose version` and `curl --version`.
2. Use your existing VPS SSH user. Ensure its SSH key is authorized, it can create `~/portfolio-v2`, and it can run `docker` and `docker compose` without an interactive password. Docker access is effectively root-equivalent. Do not put a private key in the repository.
3. Point the domain's DNS to the VPS and add a site block to your existing Caddy configuration. See **Caddy configuration** below. Keep the existing sites and HTTPS configuration intact; do not expose the app port publicly.
4. Confirm GHCR pull access as that same VPS user. Images in a private GHCR package require a GitHub token with `read:packages` and access to the package. Run `docker login ghcr.io -u YOUR_GITHUB_USER` interactively on the VPS and enter the token through the password prompt; Docker stores credentials for this user. For a public package, no login is needed. The first Actions run creates the package; grant access or make it public before the deploy step pulls it. A failed first deployment can be retried with **Run workflow** on `main`.
5. In GitHub, create an environment named `production`. Add environment secrets `VPS_HOST` (hostname or IP), `VPS_USER`, `VPS_SSH_KEY` (the existing VPS user's private key, including header and footer), and `VPS_KNOWN_HOSTS` (the complete verified known_hosts line for the host and SSH port). Add environment variables `VPS_SSH_PORT` and `VPS_APP_PORT` if they differ from `22` and `3002`.
6. Obtain the server's SSH host key fingerprint through a trusted channel, then compare it to the output of `ssh-keyscan -p PORT HOST` and `ssh-keygen -lf` locally before storing the matching known_hosts line. For a non-default port, the line must use `[hostname]:port`. The workflow rejects unknown or changed host keys.

The `production` environment can be restricted to the `main` branch and optionally protected by an approval rule. The workflow itself only deploys `main`, including manual runs. `GITHUB_TOKEN` publishes the package; the VPS does not receive that token.

## Caddy configuration

For Caddy running directly on the VPS, add a new site block to its existing Caddyfile (commonly `/etc/caddy/Caddyfile`). Replace the example domain and use the same port as `VPS_APP_PORT`:

```caddyfile
portfolio.example.com {
    reverse_proxy 127.0.0.1:3002
}
```

Keep all existing site blocks. If this domain already has a block, add or update its `reverse_proxy` directive instead of creating a duplicate. Ensure the domain's A record points to the VPS, any AAAA record points to a working IPv6 address on the VPS, and ports 80 and 443 can reach Caddy. Caddy normally obtains and renews HTTPS certificates automatically for a public domain and redirects HTTP to HTTPS, subject to your existing configuration and certificate challenge setup. The app container binds only to host loopback.

For a typical systemd installation, validate the full configuration before reloading:

```bash
sudo caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile
sudo systemctl reload caddy
```

Use your installation's actual configuration path and reload method if different. Once the app is deployed, check `curl -I http://127.0.0.1:3002/` on the VPS and then visit the HTTPS domain. A 502 before the first successful deployment is expected because the upstream is not running yet.

If Caddy runs in Docker rather than directly on the host, `127.0.0.1` refers to the Caddy container, not the VPS. The current loopback-only Compose binding is not reachable through Docker's host gateway; use an intentionally configured shared Docker network and proxy to the app service, or another verified private networking setup. Do not change the app port to a public binding as a shortcut.

## Operation and rollback

Push to `main` or run **Deploy v2** manually on `main`. Inspect the Actions log, then verify the site over HTTPS. On the VPS, inspect `docker compose -p portfolio-v2 -f ~/portfolio-v2/compose.yaml ps` and container logs. Set `PORTFOLIO_IMAGE` to the desired image tag and `PORTFOLIO_PORT` to the configured port for Compose commands that evaluate the file.

For a manual rollback, use a previously deployed full commit SHA (the image must still exist in GHCR and be pullable):

```bash
cd ~/portfolio-v2
bash deploy.sh ghcr.io/devsohan/portfolio/v2:FULL_40_CHARACTER_COMMIT_SHA 3002
```

The script validates that the tag is a lowercase 40-character commit SHA, pulls before replacing the container, and checks container health and the local HTTP response. Image retention in GHCR must keep prior tags available. For first deployment failure, inspect logs and fix the issue before retrying. Do not use a tag from an untrusted source.

Public `NEXT_PUBLIC_*` values are embedded at build time by Next.js. The current app requires no deployment secrets in its runtime environment; if that changes, use a separate VPS-managed environment file and do not commit it.
