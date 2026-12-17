const BASE_URL = 'https://learn.codeit.kr/api/watchit';

export async function getMovies(q) {
  const url = q
    ? `${BASE_URL}/movies?q=${encodeURIComponent(q)}`
    : `${BASE_URL}/movies`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error('영화 목록을 불러오지 못했습니다.');
  }
  const data = await res.json();
  return data.results;
}

export async function getMovie(id) {
  const res = await fetch(`${BASE_URL}/movies/${id}`);
  if (!res.ok) {
    throw new Error('영화 정보를 불러오지 못했습니다.');
  }
  return res.json();
}
