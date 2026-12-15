// The Cloudflare Worker: the handler, the schema, the playground, the data.
import { createHandler } from "./server.ts";
import playground from "./playground.html";
import sdl from "./schema.graphql";

type Env = { DATA_URL: string };

let data: Promise<any> | undefined; // loaded once per Worker instance

export default {
  fetch(request: Request, env: Env) {
    const load = () => (data ??= fetch(env.DATA_URL).then((r) => r.json()));
    return createHandler(sdl, playground, load)(request);
  },
};
