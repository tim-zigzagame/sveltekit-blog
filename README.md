# SvelteKit 3.5.3 blog with Pages CMS

Four Markdown stories and local cover images, ready to edit in [Pages CMS](https://app.pagescms.org/). The content and configuration live in your GitHub repository.

## Start a project

1. [Use this template](https://github.com/pagescms/sveltekit-blog-template/generate) to create a GitHub repository.
2. Open [Pages CMS](https://app.pagescms.org/), sign in with GitHub and grant the GitHub App access to the new repository.
3. Choose the repository and open **Posts**. Edit **Swimming before sunrise** and save. Check the commit in `src/lib/posts/`.

## Run locally

Use Node.js 24.22.2 or a newer 24.x release and npm. Clone your repository and run these commands from its root.

```sh
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173/). Pull the latest commit after saving in Pages CMS.

## Edit content

- [`.pages.yml`](.pages.yml) defines the editor fields and upload locations.
- [`src/lib/posts/`](src/lib/posts/) contains the posts and their YAML front matter.
- [`static/uploads/`](static/uploads/) stores images. Select a cover in the editor.

`src/lib/server/posts.js` discovers Markdown files and renders them with raw HTML disabled. The static adapter in `vite.config.js` follows links to `/posts/` at build time. Each filename becomes a slug.

## Build and deploy

Run `npm run build`, check the result with `npm run preview`, then publish the contents of `build/` at your domain root. Configure your host to build from your publishing branch after each push. Pages CMS commits the files to GitHub. Your host runs the build and deploys the result.

[SvelteKit setup guide](https://pagescms.org/docs/integrations/sveltekit/) · [Pages CMS configuration](https://pagescms.org/docs/configuration/) · [MIT license](LICENSE)
