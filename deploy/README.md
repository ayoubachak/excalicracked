# Deploy ExcaliCracked

## On-prem editor

From the repository root, run `docker compose up --build --wait` and open `http://127.0.0.1:8080`. Set `EXCALICRACKED_PORT` to change the local port. `/healthz` reports whether the web server is ready.

The image serves the drawing editor. Drawings and preferences stay in the user's browser. Export `.excalidraw` files for backup or transfer. The container allows same-origin browser connections and has no upstream sharing, collaboration, or AI backend. Some inherited controls for online features may still be visible. For disconnected sites, build and transfer the image from a machine with access to the dependency and base image registries.

For an internal network deployment, place the loopback listener behind an internal HTTPS reverse proxy. Keep the same origin for the UI and any future local API. Give the codebase service explicit read access to repository directories when it is added. Keep indexes and provider settings on the deployment host.

## Hosted edition

Serve the same editor and codebase API behind HTTPS. Use an OpenID Connect provider for sign-in and resolve each session to a workspace on the server. Enforce workspace access in the API for every drawing, index, and job. Keep credentials on the service side.

Store workspace metadata in a database and drawing assets in object storage. Scope background indexing and generation jobs to a workspace. A hosted request can use server-accessible repositories or a separately authorized local connector. The hosted browser cannot reach a user's filesystem without that connection.

Use separate identity registrations, databases, storage, and secrets for staging and production. Deploy staging from `staging`. Promote a tested image by digest from `main`. Before enabling public access, verify sign-in and logout, workspace isolation, drawing persistence, and rollback.

The hosted identity provider, data services, domains, and codebase backend are still to be configured. The editor container is available independently.
