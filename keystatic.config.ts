import { config, fields, collection } from '@keystatic/core';

export default config({
  // Storage mode: Keystatic Cloud handles sign-in, so editors do not need a
  // GitHub account and there is no custom GitHub App to set up.
  // Connected to the Keystatic Cloud project 'kumbuild/astro-keystatic-blog'
  // (team Kumbuild, created 2026-11-27). The project key below is shown as a
  // ready-to-paste snippet on the project's settings page in Keystatic Cloud.
  //
  // Local tip: to try the admin UI without Cloud, temporarily change
  // `kind: 'cloud'` to `kind: 'local'` and remove the `cloud` block.
  // Local mode edits files on your own machine only.
  storage: {
    kind: 'cloud',
  },
  cloud: {
    project: 'kumbuild/astro-keystatic-blog',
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
