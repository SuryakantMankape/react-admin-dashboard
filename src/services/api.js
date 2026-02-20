export async function fetchTasks() {
  const res = await fetch(
    'https://jsonplaceholder.typicode.com/todos?_limit=10'
  );
  return res.json();
}
