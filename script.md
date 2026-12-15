# Narration script

Working title: Setting Up a GraphQL Server: A Minimal Demo with graphql-js and Cloudflare Workers
Target length: about 4 minutes, roughly 600 spoken words. Voiceover by Erik, no on-camera footage.
Status: draft 2 (after first take: AI sentence removed from section 7, repo and data file mentioned in section 1).

Each step below is one section of the README. The narration says what happens, the README says how to do it.

## 1. The result (0:00 to 0:30)

On screen: a cut from recording A, the playground at localhost with the stats query and the guest query. About 25 seconds.

> This is a GraphQL API for every video and guest of this channel. You ask for the fields you need, and you get exactly those back. It runs at api.gettingapistowork.dev, and in this video I'll show you how small a server like that can be. Everything you see is in a public repo, so you can follow along and build it yourself. Besides the repo, all you need is the data file, which is openly available. This is the first video in a short series on API management at scale. GraphQL on its own is not the point. The point is that GraphQL federation is a way to govern and integrate a large API landscape, and the next video is about that. First you need a server of your own, and this is the simplest way I know to get one. There are other ways.

## 2. The data (0:30 to 1:00)

On screen: the data page on gettingapistowork.dev, then the top of the JSON file in an editor, collapsed to videos, guests, guides.

> There's no database here. The channel's website publishes all of its data as one JSON file, under a Creative Commons license: videos, guests, and how they connect. The server loads that file once and keeps it in memory. For a dataset of this size, that is all the infrastructure you need. If your data lives in a database or behind another API, the server looks the same, only the resolvers fetch from somewhere else.

## 3. The schema (1:00 to 1:45)

On screen: `schema.graphql`, scrolling slowly, highlighting `Query`, then `Guest`.

> A GraphQL server starts with a schema, and this one is about thirty lines. The Query type lists the entry points: stats, one guest by id, and a list of videos you can search. Guest and Video describe what you can ask for, and how they connect. A guest has videos, and a video has guests. Everything a client can do is written down here, and the descriptions in the file show up as documentation in the playground.

## 4. The server (1:45 to 2:45)

On screen: `server.ts`, highlighting `buildSchema`, then the root value, then the `graphql` call. Then `package.json` with its single dependency.

> The server is one file, under ninety lines. It uses graphql-js, the reference implementation, and nothing else. It builds the schema from the file, and the resolvers are plain objects and functions named like the schema: stats, guest, videos. A guest knows how to find its videos, a video knows how to find its guests. The handler takes a request, runs the query against the schema, and returns JSON. That's a standard fetch handler, so it runs anywhere that speaks Request and Response. No framework, no code generation.

## 5. Run it (2:45 to 3:15)

On screen: terminal with `npm install` and `npm run dev`, then the browser at localhost:8787/graphql, the playground, the stats query, then the guest query.

> To run it, install the dependencies and start the dev server. Open the address in a browser and you get a playground. Ask for stats, and you get the number of videos and guests. Now ask for a guest, here Mike Amundsen, with his name, how many videos he's in, and his latest three, with title and date. Add the url and it comes back too. Leave the date out and it's gone. The shape of the answer matches the shape of the question, and that is the whole idea. You can do the same from a terminal with curl, since it's just an HTTP request with a JSON body.

## 6. Deploy it (3:15 to 3:50)

On screen: `wrangler.toml`, terminal with `npm run deploy`, the browser at the deployed address.

> Deploying it is one command. I use Cloudflare Workers, which runs the same kind of handler and has a free plan that is plenty for this. You could host it somewhere else, and that's fine. The handler doesn't care, and neither does the schema. The repository has the exact steps, and the tests run in Node without any account, so you can check your changes before you deploy anything.

## 7. What this is and isn't (3:50 to 4:15)

On screen: the end card.

> This is the simplest case. No authentication, no limits, no caching strategy. The real API grew from this: it has schema versions, query limits, and it's a subgraph in a federated setup, which is what the next video is about. A GraphQL server is a schema, some resolvers and a fetch handler. Everything else is what you add when you need it.
