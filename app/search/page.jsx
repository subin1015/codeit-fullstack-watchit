import Link from 'next/link';
import { redirect } from 'next/navigation';
import SearchForm from '@/components/SearchForm';
import { getMovies } from '@/lib/api';

export default async function Search({ searchParams }) {
  const { q } = await searchParams;
  if (!q) redirect('/');

  const movies = await getMovies(q);

  return (
    <>
      <h1>watchit</h1>
      <SearchForm key={q} initialValue={q} />
      <h2>{q} 검색 결과</h2>
      <ul>
        {movies.map((movie) => (
          <li key={movie.id}>
            <Link href={`/movies/${movie.id}`}>{movie.title}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}
