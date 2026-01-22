const BASE_URL = "https://restaurant-api.dicoding.dev";

export async function getRestaurants() {
  const res = await fetch(`${BASE_URL}/list`);
  const data = await res.json();
  return data.restaurants;
}

export async function getRestaurantById(id) {
  const res = await fetch(`${BASE_URL}/detail/${id}`);
  const data = await res.json();
  return data.restaurant;
}
