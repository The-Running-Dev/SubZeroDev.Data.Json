const gh = "https://github.com";

export const site = {
    name: "data-json", title: "Data.Json", group: "Developer Tools",
    card: "A read-only JSON loader for TypeScript. Change where the data comes from without changing the code that reads it.",
    headline: "Read JSON From Anywhere, the Same Way",
    source: `${gh}/The-Running-Dev/SubZeroDev.Data.Json`,
    intro: "Your code asks for a JSON payload by name. Configuration says whether it comes from a bundled import, a file or an HTTP address, and whether it is read at build time or at run time.",
    status: "Published on npm, version 0.3.0. No licence is stated yet, so ask before using it.",
    picture: (h) => h.flow(["A name", "Source: inline, file or HTTP", "Check the data", "A result, not an exception"], "One pipeline for the browser and the server."),
    overview: (h) => [
      h.part("What It Does", [
        "Returns success or a named failure reason. A failed load does not throw.",
        "Keeps caching, retries, timeouts and size limits in configuration, not at the call.",
        "Has add-ons for Node, React, Zod and build-time fetching with a lock file.",
        "Only reads. There is no create, update or delete.",
      ]),
    ].join(""),
    docs: (h) => [
      h.head("Install"),
      h.code("npm install subzerodev-data-json", "Node 20.19 or later."),
      h.head("Load a File"),
      h.code(`import { createJsonLoader } from "subzerodev-data-json";
import { nodePorts } from "subzerodev-data-json/node";

const loader = createJsonLoader(
  {
    version: 1,
    sources: {
      projects: { at: "runtime", path: "data/projects.json", cache: "manual" },
    },
  },
  nodePorts(),
);

const result = await loader.loadById("projects");
if (result.ok) console.log(result.data);
else console.log(result.reason, result.message);`),
      h.head("Entry Points"),
      h.table([
        ["subzerodev-data-json", "The loader, sources, results, cache and digest."],
        ["…/node", "File sources, a source-map reader, YAML to JSON and a GET-only route."],
        ["…/react", "JsonProvider, useJson and JsonBoundary."],
        ["…/zod", "Use a Zod schema as the check."],
        ["…/build", "Fetch at build time and write a lock file. Stops server-only sources reaching the bundle."],
      ]),
    ].join(""),
  };
