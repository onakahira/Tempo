const fetcher = async (body) =>
  fetch("http://localhost:3000/api/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  }).then((res) => res.json()).catch((err) => err);

  export default fetcher;   