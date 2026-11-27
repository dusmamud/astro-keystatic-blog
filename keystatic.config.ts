import { config, fields, collection } from '@keystatic/core';

export default config({
  // Storage mode: Keystatic Cloud handles sign-in, so editors do not need a
  // GitHub account and there is no custom GitHub App to set up.
  //
  // ⚠️ TODO — BEFORE THE ADMIN UI WILL WORK:
  // Create a project at https://keystatic.com/cloud, then replace the
  // placeholder below with your real slug, e.g. 'my-team/astro-keystatic-blog'.
  // The slug is shown as a ready-to-paste snippet on the project's settings
  // page in Keystatic Cloud. Until then the blog itself still builds and
  // lists posts from the files in src/content/posts — only sign-in to
  // /keystatic is blocked.
  //
  // Local tip: to try the admin UI without Cloud, temporarily change
  // `kind: 'cloud'` to `kind: 'local'` and remove the `cloud` block.
  // Local mode edits files on your own machine only.
  storage: {
    kind: 'cloud',
  },
  cloud: {
    project: 'YOUR_KEYSTATIC_CLOUD_PROJECT',
  },
  collections: {
    posts: collection({
      label: 'Posts',
      slugField: 'title',
      path: 'src/content/posts/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        description: fields.text({ label: 'Description', multiline: true }),
        pubDate: fields.date({ label: 'Publish date' }),
        cover: fields.image({
          label: 'Cover image',
          directory: 'public/images/posts',
          publicPath: '/images/posts/',
        }),
        content: fields.markdoc({ label: 'Content' }),
      },
    }),
  },
});
