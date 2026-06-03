import { Elysia } from "elysia";

const app = new Elysia()
    .get("/", () => "Hello Elysia")
    .get("/hi/:name", ({ params }) => "Hello " + params.name + "!")
    .get("/async", async () => {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return "Hello Elysia after 1 second";
    })
    .get("/redirect", ({redirect}) => redirect("https://google.com"))
    .post("/echo", ({body}) => body)
    .get("/cookie/:name", ({ cookie: { name }, params }) => {
        name.value = params.name;
        return "Cookie set to " + params.name;
    })
    .get("/cookie/clear", ({ cookie: { name } }) => {
        name.value = "";
        return "Cookie cleared";
    })
    .get("/cookie", ({ cookie: { name } }) => name.value || "No cookie set")
    .get("/headers", ({ headers }) => headers)
    .get("/query", ({ query }) => query)
    .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
