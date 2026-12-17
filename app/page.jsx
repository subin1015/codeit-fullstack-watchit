import Link from 'next/link';
import SearchForm from '@/components/SearchForm';
import { getMovies } from '@/lib/api';

export default async function Home() {
  const movies = await getMovies();

  return (
    <>
      <h1>watchit</h1>
      <SearchForm />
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
