import fetch from "node-fetch";

export async function fetchUrl(url) {
  const res = await fetch(url);
  return res.text();
}
