
// basic fetch wrapper
export default async function useFetch(url, opts={}){
  return fetch(url,opts).then(r=>r.json());
}
