const API_BASE = "https://dummyjson.com";

async function getJson(path) {
  const response = await fetch(`${API_BASE}${path}`);
  if (!response.ok)
    throw new Error(`Could not load demo data (${response.status}).`);
  return response.json();
}

export async function fetchDemoUsers() {
  const data = await getJson("/users?limit=12");
  return data.users || [];
}

export async function fetchDemoComments() {
  const data = await getJson("/comments?limit=12");
  return data.comments || [];
}

export async function fetchDemoCommunity() {
  const [users, comments] = await Promise.all([
    fetchDemoUsers(),
    fetchDemoComments(),
  ]);
  return {
    users,
    comments: comments.map((comment, index) => ({
      ...comment,
      author: users[index % Math.max(users.length, 1)],
    })),
  };
}
